import os
import requests

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Keep both API keys in your hosting provider's environment variables.
GEOAPIFY_API_KEY = os.environ.get("GEOAPIFY_API_KEY")
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")

# gemini-2.0-flash has been shut down; use a currently supported Flash model.
GEMINI_URL = (
    "https://generativelanguage.googleapis.com/v1beta/models/"
    "gemini-3.8-flash:generateContent"
)


@app.route("/")
def home():
    return send_from_directory(".", "index.html")


@app.route("/<path:filename>")
def static_files(filename):
    if filename in ["script.js", "style.css"]:
        return send_from_directory(".", filename)
    return jsonify({"error": "File not found"}), 404


@app.route("/api/places")
def get_places():
    destination = request.args.get("destination", "").strip()
    interest = request.args.get("interest", "tourism").strip().lower()

    if not destination:
        return jsonify({"error": "Please enter a destination"}), 400
    if not GEOAPIFY_API_KEY:
        return jsonify({"error": "Geoapify API key is not configured"}), 500

    try:
        geo_response = requests.get(
            "https://api.geoapify.com/v1/geocode/search",
            params={
                "text": destination,
                "format": "json",
                "limit": 1,
                "apiKey": GEOAPIFY_API_KEY
            },
            timeout=15
        )
        geo_response.raise_for_status()
        geo_data = geo_response.json()

        if not geo_data.get("results"):
            return jsonify({"error": "Destination not found"}), 404

        location = geo_data["results"][0]
        lat = location["lat"]
        lon = location["lon"]

        categories = {
            "shopping": "commercial.shopping_mall,commercial.marketplace,commercial.supermarket",
            "nature": "leisure.park,natural",
            "adventure": "sport",
            "history": "tourism.sights,entertainment",
            "beach": "natural.beach",
            "city": "tourism.attraction,commercial.shopping_mall,catering",
            "tourism": "tourism.attraction,tourism.sights"
        }
        selected_categories = categories.get(interest, categories["tourism"])

        places_response = requests.get(
            "https://api.geoapify.com/v2/places",
            params={
                "categories": selected_categories,
                "filter": f"circle:{lon},{lat},15000",
                "limit": 20,
                "lang": "en",
                "apiKey": GEOAPIFY_API_KEY
            },
            timeout=20
        )
        places_response.raise_for_status()
        places_data = places_response.json()

        places = []
        for feature in places_data.get("features", []):
            properties = feature.get("properties", {})
            name = properties.get("name")
            if not name:
                continue
            places.append({
                "name": name,
                "address": properties.get("formatted", ""),
                "category": properties.get("categories", []),
                "latitude": properties.get("lat"),
                "longitude": properties.get("lon")
            })

        return jsonify({
            "destination": destination,
            "interest": interest,
            "places": places
        })

    except requests.RequestException:
        app.logger.exception("Geoapify request failed")
        return jsonify({"error": "Unable to fetch places. Please try again."}), 502


@app.route("/api/ai-summary", methods=["POST"])
def ai_summary():
    data = request.get_json(silent=True) or {}

    destination = str(data.get("destination", "")).strip()[:120]
    interest = str(data.get("interest", "")).strip()[:80]
    try:
        days = int(data.get("days", 0))
        budget = float(data.get("budget", 0))
    except (TypeError, ValueError):
        return jsonify({"error": "Please enter valid trip days and budget."}), 400

    places = data.get("places", [])
    if not destination or days < 1 or days > 30 or budget <= 0:
        return jsonify({"error": "Enter a destination, 1–30 days and a valid budget."}), 400
    if not isinstance(places, list):
        places = []
    if not GEMINI_API_KEY:
        return jsonify({"error": "Gemini API key is not configured on the server."}), 500

    # Accept only a small, clean list of place details from the frontend.
    clean_places = []
    for item in places[:15]:
        if isinstance(item, str):
            clean_places.append({"name": item[:120]})
        elif isinstance(item, dict) and item.get("name"):
            clean_places.append({
                "name": str(item.get("name", ""))[:120],
                "address": str(item.get("address", ""))[:220],
                "category": str(item.get("category", ""))[:120]
            })

    prompt = f"""You are a helpful travel-planning assistant.
Create concise, practical advice for this trip:
Destination: {destination}
Trip duration: {days} days
Total budget supplied by the user: INR {budget:,.0f}
Travel interest: {interest or 'not specified'}
Places supplied by the places service: {clean_places or 'No verified places supplied'}

Respond in plain text with these headings:
TRIP SUMMARY
DAY-WISE IDEA
TRAVEL TIPS (give 3 tips)
SUGGESTED BUDGET SPLIT

Use the supplied places when suggesting visits. Do not invent places, addresses,
opening hours, ticket prices, travel times or live availability. If the supplied
place list is empty or insufficient, say so clearly. Treat the budget split as
an approximate planning suggestion, not verified prices. Keep the answer under
220 words. Do not claim that you checked live prices or opening hours."""

    try:
        ai_response = requests.post(
            GEMINI_URL,
            headers={"x-goog-api-key": GEMINI_API_KEY},
            json={
                "contents": [{"parts": [{"text": prompt}]}],
                "generationConfig": {"temperature": 0.7, "maxOutputTokens": 500}
            },
            timeout=35
        )
        if not ai_response.ok:
            app.logger.error("Gemini API returned %s: %s", ai_response.status_code, ai_response.text[:500])
            return jsonify({"error": "Gemini could not generate advice. Check the API key/model settings and try again."}), 502

        ai_data = ai_response.json()
        summary = ai_data["candidates"][0]["content"]["parts"][0]["text"]
        return jsonify({"summary": summary})

    except (requests.RequestException, KeyError, IndexError, TypeError, ValueError):
        app.logger.exception("Gemini AI request failed")
        return jsonify({"error": "AI service unavailable. Please try again."}), 502


if __name__ == "__main__":
    app.run(debug=True)
