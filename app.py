
import os
import requests

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
app = Flask(__name__)
CORS(app)
# API key will be stored in hosting environment variables
GEOAPIFY_API_KEY = os.environ.get("GEOAPIFY_API_KEY")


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
    interest = request.args.get("interest", "tourism")

    if not destination:
        return jsonify({"error": "Please enter a destination"}), 400

    if not GEOAPIFY_API_KEY:
        return jsonify({"error": "API key is not configured"}), 500

    try:
        # Convert destination into coordinates
        geo_url = "https://api.geoapify.com/v1/geocode/search"

        geo_response = requests.get(
            geo_url,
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

        # Select places based on travel interest
        categories = {
            "shopping": "commercial.shopping_mall,commercial.marketplace,commercial.supermarket",
            "nature": "leisure.park,natural",
            "adventure": "sport",
            "history": "tourism.sights,entertainment",
            "beach": "natural.beach",
            "city": "tourism.attraction,commercial.shopping_mall,catering",
            "tourism": "tourism.attraction,tourism.sights"
        }

        selected_categories = categories.get(
            interest.lower(), categories["tourism"]
        )

        # Search nearby places
        places_url = "https://api.geoapify.com/v2/places"

        places_response = requests.get(
            places_url,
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
        return jsonify({"error": "Unable to fetch places. Please try again."}), 502


if __name__ == "__main__":
    app.run(debug=True)
