// LabDeck settings for accounts, cloud sync and the AI coach. See SETUP.md for every step.
// Everything in this file is safe to publish. Firebase web settings are designed to be public;
// your data is protected by your Firestore rules and App Check, not by hiding these values.
// NEVER put a Gemini API key in this file. Firebase AI Logic keeps that key on Google's side.
window.LABDECK_CONFIG = {
  // Step 2 of SETUP.md: paste the firebaseConfig object from the Firebase console here.
  // Leave it as null and LabDeck works exactly as before, with no accounts and no coach.
  firebase: {
  apiKey: "AIzaSyCeGBxfnOUUMBCh3prnfqkPUPZVJw-044g",
  authDomain: "labdeck-ac718.firebaseapp.com",
  projectId: "labdeck-ac718",
  storageBucket: "labdeck-ac718.firebasestorage.app",
  messagingSenderId: "739624661258",
  appId: "1:739624661258:web:10ee5608d6d3631f7b8af3"
};

  // Step 5 of SETUP.md: your reCAPTCHA Enterprise site key, which turns on App Check.
  // The coach needs this; sign-in and sync work without it.
  appCheckSiteKey: "",

  // The coach. Set ai to false to turn it off for everyone.
  ai: true,
  // Flash-Lite has the most free room (about 500 requests a day for the whole project).
  aiModel: "gemini-3.5-flash-lite",
  // Coach requests each person can make per day. 25 people x 20 a day stays under 500.
  aiDailyLimit: 20,

  // The Firebase web SDK version LabDeck loads. Only change it if SETUP.md tells you to.
  firebaseSdk: "13.2.0"
};
