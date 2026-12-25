# Setting up accounts and cloud sync

LabDeck saves everything on each device without any of this. Set it up to sign in and keep your phone and computer in sync. It’s also what lets classmates use LabDeck with their own synced progress, and what the iPhone widget reads. It takes about 15 minutes and costs nothing, as long as you follow the one rule.

**The one rule:** keep your Firebase project on the free **Spark** plan. Never click Upgrade, never choose Blaze, and never link a billing account. On Spark, if a limit is reached, sync pauses until the next day instead of charging you.

**One project per app.** Free limits belong to a project, so give LabDeck its own Firebase project, separate from your other app.

Throughout this guide, `yourname.github.io` means your own GitHub Pages address.

---

## Step 1: Create the Firebase project

1. Go to **console.firebase.google.com** and sign in with your Google account.
2. Choose **Create a project** and name it `labdeck` (or similar).
3. Turn Google Analytics **off**; LabDeck doesn’t use it.
4. Check that the plan shown in the console says **Spark**.

## Step 2: Register LabDeck as a web app and copy its settings

1. In the project overview, choose the **Web** icon (`</>`). Nickname it `LabDeck` and leave **Firebase Hosting unchecked**.
2. Copy the `firebaseConfig` block, the part from `{` to `}`.
3. On GitHub, on your **test** branch, open `labdeck-config.js`, choose the pencil icon, and paste the block in place of `null` after `firebase:`. Commit to `test`.

These values are meant to be public. Your data is protected by the rules in step 4.

A complete `labdeck-config.js` looks like this:

```js
window.LABDECK_CONFIG = {
  firebase: {
    apiKey: "AIza…",
    authDomain: "labdeck-1234.firebaseapp.com",
    projectId: "labdeck-1234",
    storageBucket: "labdeck-1234.firebasestorage.app",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abc123"
  },
  firebaseSdk: "13.2.0"
};
```

## Step 3: Turn on sign-in

1. Open **Build → Authentication → Get started**.
2. Under **Sign-in method**, enable **Email/Password**. Leave “Email link” off.
3. Optional: enable **Google**. It works on a computer. On the iPhone Home Screen app, LabDeck shows email sign-in only.
4. Open **Settings → Authorized domains → Add domain** and enter `yourname.github.io`, without `https://` and without the repository name.

## Step 4: Create the database and lock it down

1. Open **Build → Firestore Database → Create database**.
2. Choose the **Standard** edition if asked, and a location near you (for Virginia, a `us-east` location). The location can’t be changed later.
3. Choose **Start in production mode**.
4. Open the **Rules** tab, replace everything with the contents of `firestore.rules`, and choose **Publish**.

## Step 5: Recommended hardening

See SECURITY.md for three optional, one-time steps: restrict your API key, limit it to your site, and make sign-up invite-only.

## Moving from GitHub sync

GitHub sync is retired in this version, and nothing is lost:

1. Before uploading, download a backup on each device (Settings → Backup file).
2. After the update, open LabDeck on each device while online. It merges your GitHub copy into that device one last time, then turns GitHub sync off. A small “GitHub sync” card stays in Settings until that finishes; choose **Merge now** if it doesn’t finish on its own.
3. Sign in to your account on each device. Everything on each device merges into your account.
4. When the GitHub sync card is gone on every device, revoke the old token (SECURITY.md, step 5).

## Try it

Open LabDeck from the test branch and go to **Settings → Sync and data → Account → Create account**. The card should change to “Signed in as …” and then “Synced at …”. In Firebase, **Firestore Database → Data** should now show a `users` folder. Sign in on your other device with the same email and your decks appear there too.

When you’re happy, merge `test` into `main` and set **Settings → Pages** back to `main`. Nothing else changes, because the site keeps the same address.

---

## Free limits, and how LabDeck stays inside them

| Service | Free allowance | What LabDeck uses | If it runs out |
|---|---|---|---|
| Firestore | 50,000 reads and 20,000 writes a day; 1 GiB stored | Each sync reads 1–4 documents and writes only when something changed. A heavy study day is roughly 20–60 writes per person | Sync pauses until tomorrow; nothing is lost on the device |
| Authentication | Email and Google sign-in are free | Sign-ins | — |
| GitHub Pages | 1 GB site, 100 GB a month bandwidth (soft) | About 5.6 MB before compression, including offline images | GitHub may slow the site or email you; there are no charges |

## Troubleshooting

- **“This site isn’t on Firebase’s list of authorized domains”**: redo step 3.4.
- **“Firebase refused access. Check the Firestore rules”**: redo step 4.4 and choose Publish. Also open **Security → App Check → APIs** and make sure **Cloud Firestore** says **Unenforced**. LabDeck doesn’t use App Check, and enforcing it blocks sync.
- **The Account card says “Offline” or stays on “Checking…”**: you’re offline, or `labdeck-config.js` has a typo. A missing comma or quote breaks it.
- **Starting over on a device:** sign out. Everything stays on that device until you sign back in.
