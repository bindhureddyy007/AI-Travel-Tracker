# AI Travel Tracker ✈️

An AI-powered travel planning web application that helps users discover destinations, explore nearby attractions, generate personalized travel itineraries, navigate through Google Maps, and manage travel expenses in one place.

## 🌍 Live Demo

[Visit AI Travel Tracker](https://ai-travel-tracker.onrender.com)

## 📌 Project Overview

AI Travel Tracker simplifies travel planning by combining Artificial Intelligence with location-based services.

Users can enter their travel preferences, destination, number of days, and budget to receive AI-generated travel advice and personalized day-wise itineraries. The application also provides nearby place recommendations, Google Maps navigation, trip management, and expense tracking.

## ✨ Key Features

- **AI Itinerary Generation:** Uses Google Gemini API to generate personalized day-wise travel itineraries, travel tips, and budget suggestions.
- **Destination Recommendations:** Suggests destinations based on travel interests and budget.
- **Nearby Places Discovery:** Retrieves real-world places and attractions using Geoapify API.
- **Day-wise Travel Planning:** Allows users to assign places to different travel days.
- **Google Maps Integration:** Displays destination maps and provides directions and individual place links.
- **Trip Management:** Save, edit, and delete travel plans.
- **Expense Tracker:** Add, edit, delete, and categorize travel expenses.
- **Budget Management:** Calculates total expenses and remaining budget.
- **Responsive Design:** Provides a user-friendly interface across different screen sizes.

## 🛠️ Tech Stack

| Technology        | Purpose                         |
| ----------------- | ------------------------------- |
| HTML5             | Web page structure              |
| CSS3              | Styling and responsive design   |
| JavaScript        | Frontend functionality          |
| Python            | Backend development             |
| Flask             | Backend framework               |
| Google Gemini API | AI-powered itinerary generation |
| Geoapify API      | Location-based place discovery  |
| Google Maps       | Maps and navigation             |
| LocalStorage      | Saving trips and expenses       |
| Render            | Application deployment          |
| Git & GitHub      | Version control                 |

## ⚙️ Application Workflow

1. Enter the starting location and destination.
2. Select travel days, budget, and interests.
3. Discover recommended destinations or explore places near the selected destination.
4. Generate a personalized itinerary using Gemini AI.
5. View recommended places and Google Maps links.
6. Save and manage travel plans.
7. Track travel expenses and monitor the remaining budget.

## 📂 Project Structure

```text
AI-Travel-Tracker/
│
├── app.py
├── index.html
├── style.css
├── script.js
├── requirements.txt
└── README.md
```

## 🚀 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/bindhureddyy007/AI-Travel-Tracker.git
```

### 2. Navigate to the Project Folder

```bash
cd AI-Travel-Tracker
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project directory and add your API keys:

```env
GEOAPIFY_API_KEY=your_geoapify_api_key
GEMINI_API_KEY=your_gemini_api_key
```

**Note:** Never upload API keys or the `.env` file to GitHub.

### 5. Run the Flask Application

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

## 🔐 API Integrations

- **Google Gemini API:** Generates AI-based travel itineraries and travel suggestions.
- **Geoapify API:** Fetches nearby attractions and location-based recommendations.
- **Google Maps:** Provides destination maps and navigation links.

## 🔮 Future Enhancements

- Weather forecast integration.
- Hotel and transportation recommendations.
- User authentication and cloud-based trip storage.
- More personalized AI travel recommendations.

## 👩‍💻 Developer

**Hima Bindu Kandi**

GitHub: [@bindhureddyy007](https://github.com/bindhureddyy007)

---

⭐ If you find this project useful, consider giving it a star!

**AI Travel Tracker – Plan Smarter, Travel Better.**
