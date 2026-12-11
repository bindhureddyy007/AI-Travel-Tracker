# ✈️ AI Travel Tracker

A smart travel planning web application developed to help users explore destinations, create personalized day-wise itineraries, and manage travel expenses efficiently through a clean, responsive, and interactive interface. This project integrates location-based place discovery, itinerary organization, Google Maps navigation, and budget tracking into a single platform.

---

## 📖 Overview

AI Travel Tracker is designed to simplify the travel planning process by providing users with an organized way to plan their trips. Users can enter a destination, select their travel interests, discover nearby places, and organize their visits according to the number of travel days.

The application uses the Geoapify API to retrieve location-based recommendations and provides features for managing saved trips and tracking expenses. It helps users plan their journeys while keeping their budget organized.

---

## ⭐ Key Features

- **Destination Search:** Search for travel destinations.
- **Interest-Based Place Discovery:** Find places based on selected travel interests.
- **Dynamic Recommendations:** Retrieve nearby places using the Geoapify API.
- **Day-Wise Itinerary:** Organize places according to the number of travel days.
- **Place Assignment:** Assign recommended places to specific days.
- **Smart Place Organization:** Display up to 3 main places per day and show additional places separately.
- **Google Maps Integration:** View locations and access directions.
- **Trip Management:** Save, edit, and delete travel plans.
- **Expense Tracker:** Add, edit, and delete travel expenses.
- **Budget Calculation:** Calculate total expenses and remaining budget.
- **Responsive UI:** Provides a user-friendly experience across different screen sizes.

---

## 🛠️ Tech Stack

The application is developed using the following technologies:

- **HTML5** – Structures the web application.
- **CSS3** – Provides styling and responsive layouts.
- **JavaScript** – Handles frontend functionality and user interactions.
- **Python** – Used for backend development.
- **Flask** – Handles backend API requests.
- **Geoapify API** – Provides location-based place information.
- **LocalStorage** – Stores saved trips and expenses in the browser.
- **Git & GitHub** – Used for version control and source code management.
- **Render** – Used for application deployment.

---

## 🏗️ Project Architecture

AI Travel Tracker follows a frontend-backend architecture in which the frontend communicates with the Flask backend to retrieve location-based information.

```text
AI-Travel-Tracker/
│
├── index.html
├── style.css
├── script.js
├── app.py
├── requirements.txt
└── .env
```

**Architecture Components:**

- **Frontend Layer:** Handles user inputs, displays recommended places, and manages itinerary and expense interactions.
- **Backend Layer:** Flask processes requests received from the frontend.
- **API Integration Layer:** Geoapify API provides nearby places based on the destination and selected interest.
- **Storage Layer:** Browser LocalStorage maintains saved trips and expense records.
- **Deployment Layer:** Render hosts the application.

---

## ⚙️ Installation and Setup Guide

Follow these steps to run the project locally.

### Prerequisites

- Python 3.x
- Git
- Geoapify API Key
- Web Browser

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

Create a `.env` file in the project directory and add:

```env
GEOAPIFY_API_KEY=your_api_key_here
```

Replace the placeholder with your Geoapify API key.

### 5. Run the Application

```bash
python app.py
```

Open the local address displayed in the terminal to access the application.

---

## 🔄 System Workflow

1. The user enters a destination, number of travel days, budget, and travel interest.
2. The frontend sends a request to the Flask backend.
3. Flask communicates with the Geoapify API.
4. Geoapify returns relevant location-based place information.
5. The backend sends the retrieved information to the frontend.
6. Recommended places are displayed to the user.
7. The user assigns places to different travel days.
8. The application organizes the selected places into a day-wise itinerary.
9. Users can view locations and directions through Google Maps.
10. Users can save, edit, or delete their travel plans.
11. The expense tracker helps users manage expenses and calculate their remaining budget.

---

## 🔐 Security and Validation

- **API Key Protection:** The Geoapify API key is stored using environment variables.
- **Environment Configuration:** Sensitive configuration values should not be uploaded to GitHub.
- **API Error Handling:** Handles API request failures and unsuccessful responses.
- **Input Validation:** Travel inputs should be checked before processing requests.
- **Expense Validation:** Expense and budget values should be validated before calculations.
- **Local Data Storage:** LocalStorage is used for trip and expense data. It is not intended for storing sensitive information.

---

## 🌐 Live Application

**Live Demo:** https://ai-travel-tracker.onrender.com

**GitHub Repository:** https://github.com/bindhureddyy007/AI-Travel-Tracker

---

## 🎯 Project Objective

The main objective of AI Travel Tracker is to simplify travel planning by combining destination discovery, personalized itinerary organization, map navigation, and expense tracking into one convenient web application.

---

## 👩‍💻 Developed By

**Bindhu Reddy Kandi**

GitHub: https://github.com/bindhureddyy007
