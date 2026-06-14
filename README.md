# RouteIQ - Setup & Run Instructions

Follow these steps to get the RouteIQ MVP running on your local machine and mobile device.

## 1. Backend Setup
The backend serves as a proxy for Gemini AI and handles route optimization.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a `.env` file and add your credentials:
   ```env
   PORT=3000
   SUPABASE_URL=your_supabase_url
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_role_key
   GEMINI_API_KEY=your_google_gemini_api_key
   ```
3. Start the server:
   ```bash
   node src/index.js
   ```

## 2. Mobile Setup
The mobile app is built with Expo.

1. Navigate to the mobile directory:
   ```bash
   cd mobile
   ```
2. Create a `.env.local` file:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   EXPO_PUBLIC_API_URL=http://<your-computer-ip>:3000
   ```
   > [!IMPORTANT]
   > Use your computer's local IP address (e.g., `192.168.x.x`) instead of `localhost` so your phone can connect to the backend.

3. Start Expo:
   ```bash
   npx expo start
   ```

## 3. Viewing the App
- **On a Physical Device**: Download the **Expo Go** app (Android/iOS) and scan the QR code displayed in your terminal.
- **On an Emulator**: Press `a` for Android or `i` for iOS (requires Mac) in the terminal after starting Expo.

## 4. Database Setup (Supabase)
1. Go to your Supabase Dashboard and create a new project.
2. Run the SQL script found in `database/schema.sql` in the Supabase SQL Editor.
3. Enable Email/Password auth in Supabase.
