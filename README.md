# JobQuest - Job Application Tracker

## 🎯 Problem Statement
College students and job seekers apply to dozens of companies across different portals. Tracking which stage each application is in becomes chaotic. Spreadsheets are often messy, hard to maintain on mobile, and lack quick visual insights. **JobQuest** solves this by providing a clean, visual pipeline of job applications, allowing users to track their progress, remember follow-ups, and calculate their success metrics all in one place.

## ✨ Features
* **User Authentication:** Secure login and sign-up using Firebase Authentication.
* **Personalized Dashboard:** Each user sees only their own job data.
* **CRUD Functionality:** 
  * Add new job applications (Company, Role, Status, Notes).
  * Read and view all applications in an organized table.
  * Update the status of an application (Applied ➡️ Interview ➡️ Offer).
  * Delete applications when no longer needed.
* **Real-time Statistics:** Calculates total applications, interviews, and offers instantly.
* **Protected Routes:** Unauthorized users cannot access the dashboard.
* **Premium UI/UX:** Built with a custom "glassmorphism" design system, dark mode, and responsive layout.

## 💻 Tech Stack
* **Frontend:** React (Vite)
* **Routing:** React Router DOM
* **Backend / Database:** Firebase (Authentication + Firestore)
* **Styling:** Vanilla CSS (CSS Variables, Flexbox, CSS Grid)
* **Icons:** Lucide React

## 🚀 Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd jobquest
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Firebase:**
   * Go to [Firebase Console](https://console.firebase.google.com/) and create a project.
   * Enable **Authentication** (Email/Password).
   * Enable **Firestore Database** (Start in test mode or set up proper security rules).
   * Copy your Firebase config values and place them in the `.env` file at the root of the project:
     ```env
     VITE_FIREBASE_API_KEY="your-api-key"
     VITE_FIREBASE_AUTH_DOMAIN="your-auth-domain"
     VITE_FIREBASE_PROJECT_ID="your-project-id"
     VITE_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
     VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
     VITE_FIREBASE_APP_ID="your-app-id"
     ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` to view it in the browser.
