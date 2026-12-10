# Setting up accounts, cloud sync and the coach

LabDeck works without any of this. Follow this guide when you want people to sign in, sync their phone and computer, and use the AI coach. It takes about 30 minutes and costs nothing, as long as you follow the one rule below.

**The one rule:** keep your Firebase project on the free **Spark** plan. Never click Upgrade, never choose Blaze, and never link a billing account. On Spark, if anything runs out, it pauses until the next day instead of charging you.

**One project per app.** Free limits belong to a project, not to an app or a key. Give LabDeck its own Firebase project. If LabDeck and your other app shared one, they would share every limit below, including the coach's daily requests.

Throughout this guide, `yourname.github.io` means your own GitHub Pages address.

---

## Step 1: Create the Firebase project

1. Go to **console.firebase.google.com** and sign in with your Google account.
2. Choose **Create a project**. Name it `labdeck` (or similar).
3. When it asks about Google Analytics, turn it **off**. LabDeck doesn't use it.
4. Finish creating the project. Check the plan shown in the console (near the bottom left or under Usage and billing). It should say **Spark**.

## Step 2: Register LabDeck as a web app and copy its settings

1. In the project overview, choose the **Web** icon (`</>`) to add an app.
2. Nickname it `LabDeck`. Leave **Firebase Hosting unchecked**, because GitHub Pages hosts LabDeck.
3. Firebase shows a block of code containing `const firebaseConfig = { ... }`. Copy only the part from `{` to `}`.
4. On GitHub, switch to your **test** branch, open `labdeck-config.js`, and choose the pencil icon to edit it.
5. Replace `firebase: null,` with `firebase:` followed by what you copied, then a comma. It looks like this, with your own values:

   ```js
   firebase: {
     apiKey: "AIza…",
     authDomain: "labdeck-1234.firebaseapp.com",
     projectId: "labdeck-1234",
     storageBucket: "labdeck-1234.firebasestorage.app",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abc123"
   },
   ```

6. Choose **Commit changes** and commit to `test`.

These values are meant to be public. Firebase protects your data with the rules in step 4 and App Check in step 5, not by hiding this block.

## Step 3: Turn on sign-in

1. In the Firebase console, open **Build → Authentication** and choose **Get started**.
2. On **Sign-in method**, enable **Email/Password**. Leave "Email link" off.
3. Optional: enable **Google** too, and pick your email as the support email. Google sign-in works on a computer. On an iPhone Home Screen app, people should use email and password (LabDeck hides the Google button there).
4. Open the **Settings** tab, then **Authorized domains**. Choose **Add domain** and enter `yourname.github.io`, without `https://` and without the repository name.

## Step 4: Create the database and lock it down

1. Open **Build → Firestore Database** and choose **Create database**.
2. Choose the **Standard** edition if asked, and a location near you (for Virginia, a `us-east` location). You can't change the location later.
3. Choose **Start in production mode**.
4. Open the **Rules** tab. Delete everything there, paste the contents of `firestore.rules` from this repository, and choose **Publish**.

Now try it. Open LabDeck from the test branch, go to **Settings → Account**, and create an account. The Account card should switch to "Signed in as …" and, a few seconds later, "Synced at …". In the Firebase console, **Firestore Database → Data** should show a `users` folder.

## Step 5: Turn on the coach

The coach uses **Firebase AI Logic**, which calls Gemini for LabDeck without your key ever appearing in your code or on GitHub.

1. Open **AI Services → AI Logic** (it may appear as **Build with Gemini** or **AI Logic** in the left menu) and choose **Get started**.
2. When it asks for a Gemini API provider, choose the **Gemini Developer API**. This is the one with a free tier. Don't choose the other provider (formerly Vertex AI); it requires billing.
3. Let it enable the APIs it needs. It creates a Gemini key inside your Firebase project. **Leave it there.** Don't copy it into `labdeck-config.js` or anywhere else on GitHub.
4. The setup turns on **App Check** for AI Logic. App Check proves requests come from your copy of LabDeck, so strangers can't use up your free allowance. It needs a reCAPTCHA key:
   1. In the Google Cloud console (console.cloud.google.com), select the same project, then search for **reCAPTCHA** (it lives under **Fraud Defense**). Enable the API if asked.
   2. Create a **Web** key. Add the domain `yourname.github.io`. Leave the checkbox challenge **off**. Copy the key ID.
   3. Back in Firebase, open **Security → App Check → Apps**, choose your web app, choose **reCAPTCHA Enterprise**, and paste the key ID.
   4. While you're there, set the token time to live to **1 day**. Each refresh counts against App Check's free allowance (10,000 a month), so a longer time keeps you well inside it.
5. In `labdeck-config.js` on the test branch, paste the same key ID into `appCheckSiteKey: "",` between the quotes, and commit.

If any of these screens asks you to add a billing account, **stop there**. Don't add one; tell me what the screen says and we'll find another route. Meanwhile, you can still use the coach yourself: create a free key at **aistudio.google.com**, then paste it into **Settings → Coach → Use your own Gemini key on this device**. That key stays in your browser only, so add it separately on each device.

Test it: open a deck in LabDeck, start any study mode, and tap the ✨ button at the top.

## Step 6: Merge when you're happy

Open a pull request from `test` into `main` and merge it, then set **Settings → Pages** back to `main`. Your authorized domain, rules and App Check already cover the main site, because it lives at the same address.

---

## Free limits, and how LabDeck stays inside them

| Service | Free allowance | What LabDeck uses | If it runs out |
|---|---|---|---|
| Gemini, Flash-Lite (the coach) | About 500 requests a day, about 15 a minute, for the whole project | One request per coach question. Each person gets 20 a day (`aiDailyLimit`) | The coach says the allowance is used up. It resets at midnight Pacific time |
| Gemini, Flash | About 20 requests a day | Not used. That's why LabDeck defaults to Flash-Lite | — |
| Firestore | 50,000 reads, 20,000 writes a day; 1 GiB stored | A sync is 1–4 reads, and writes only when something changed. A heavy study day is roughly 20–60 writes per person | Sync pauses until tomorrow; nothing is lost on the device |
| Authentication | Email and Google sign-in are free | Sign-ins | — |
| App Check (reCAPTCHA) | 10,000 checks a month | About 1 per device per day with a 1-day TTL | The coach stops until next month; sign-in and sync keep working |
| GitHub Pages | 1 GB site, 100 GB a month bandwidth (soft) | About 2.4 MB per visit, mostly cached after the first | GitHub may slow the site or email you; there are no charges |

Google doesn't publish fixed free numbers for each Gemini model. The figures above are what free projects showed in late 2026. Check your own at **aistudio.google.com → your project → rate limits**.

**How many people can use the coach?** About 500 requests a day ÷ 20 per person ≈ 25 people using their full allowance every day. Most people won't. To share with more classmates, lower `aiDailyLimit` in `labdeck-config.js`.

**Privacy:** on the free tier, Google may use what's sent to Gemini to improve its products. LabDeck reminds people never to include patient or personal information.

## Changing the model

Google retires models over time, and the console usually warns you first. To switch, change `aiModel` in `labdeck-config.js`. Use a **Flash-Lite** model for the most free room. If the coach ever says "The AI model in labdeck-config.js isn't available," this is the fix.

## Troubleshooting

- **"This site isn't on Firebase's list of authorized domains"**: redo step 3.4.
- **"Firebase refused access. Check the Firestore rules"**: redo step 4.4 and choose Publish.
- **"The coach isn't fully set up yet (App Check)"**: check step 5.4. Also check that `appCheckSiteKey` in `labdeck-config.js` is the reCAPTCHA key ID, and that the reCAPTCHA key lists `yourname.github.io`.
- **"The coach isn't turned on in Firebase yet"**: finish step 5.1–5.3.
- **Account card stays on "Checking your account…"**: you're probably offline, or `labdeck-config.js` has a typo. A missing comma breaks it.
- **Starting over on a device:** sign out. Everything stays on that device until you sign back in.
