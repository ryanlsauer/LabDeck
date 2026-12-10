# iPhone widget: study calendar

`LabDeck-Widget.js` shows this month’s study calendar on your Home Screen, colored just like LabDeck’s Progress page: **green** for days you met your daily review goal, **violet** for days you studied but fell short (darker means closer), **light blue** for a streak-freeze day, and an outline on today. The medium and large sizes also show your streak, today’s reviews and how many days you studied this month.

It reads your synced data from your LabDeck account, so you need LabDeck sign-in set up (SETUP.md), and an account that uses **email and password**. Google sign-in accounts can’t sign in to the widget.

## Set it up (about 5 minutes)

1. Install **Scriptable** from the App Store (free).
2. On GitHub, open `LabDeck-Widget.js` and copy all of it.
3. In Scriptable, tap **+**, paste, and rename the script **LabDeck-Widget** (tap the title at the top).
4. At the top of the script, fill in `apiKey` and `projectId` with the same values that are in your `labdeck-config.js`. Optionally, put your LabDeck address in `siteUrl` so tapping the widget opens LabDeck.
5. Tap ▶︎ to run it. Sign in with your LabDeck email and password. You’ll see a preview.
6. On your Home Screen, long-press an empty spot → **Edit** → **Add Widget** → **Scriptable**. Choose a size and add it.
7. Long-press the new widget → **Edit Widget** → **Script** → **LabDeck-Widget**.

## Good to know

- iOS decides when widgets refresh, usually every 15 to 60 minutes. The widget asks for a refresh every 30 minutes.
- Once set up, each refresh uses one Firestore read, or a few when your data has changed. That’s far inside the free limit.
- Your password isn’t saved. The widget keeps a sign-in token in the iOS Keychain. To sign out, run the script in Scriptable and choose **Sign out of the widget**.
- Tapping the widget opens LabDeck in Safari. iOS doesn’t let widgets open a Home Screen web app directly.
- If you studied on another device, the widget updates after that device syncs.
