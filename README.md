# Welcome to your Expo app 👋

Investor-ready MVP: Cicero — Public Speech Coaching App

Branding
- Primary: #0096FF
- Secondary: #FF7C26
- Background: #F8F9FB
- Text: #1C1C1C / #6C757D
- Font: Poppins

Features
- Email login and lightweight OAuth endpoint
- Daily challenge with XP and leveling
- Speech Pal: basic breakout rooms (WebSocket chat)
- Gamification: XP, level, streak, badges
- Profile screen

Run locally
1) Backend
   - Copy server/.env.example to server/.env and set JWT_SECRET
   - Install deps and seed
   - Start server

2) App
   - Set API URL (optional): EXPO_PUBLIC_API_URL=http://localhost:4000
   - Install deps and start

Notes
- Demo credentials: demo@cicero.app / demo1234
- WebSocket path: /ws

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
