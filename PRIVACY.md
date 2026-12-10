# Privacy

LabDeck is a free study app. It has no ads, no analytics, no tracking and no cookies, and it never sells or shares your data.

## What stays on your device

Your decks, cards, pictures, review history, settings and progress are saved in your browser’s own storage (IndexedDB and localStorage) on each device. They don’t leave the device unless you sign in.

## If you create an account

Signing in is optional. If you do:

- **Your email address** is stored by Google Firebase Authentication so you can sign in. If you choose Google sign-in, Firebase receives your Google name and email.
- **A copy of your study data** is stored in Google Cloud Firestore, in a folder only your account can open. The database rules block everyone else, including other LabDeck users.
- **Google** processes this data on LabDeck’s behalf under Firebase’s terms. See firebase.google.com/support/privacy.

## What any website receives

When your device loads LabDeck, GitHub Pages (which hosts it) receives your IP address and basic browser details, like any website. When you’re signed in, Google’s servers receive the same when you sync. LabDeck itself doesn’t log or store IP addresses.

## The widget

The optional iPhone widget (LabDeck-Widget.js in the Scriptable app) signs in to your own account and reads your study history to draw the calendar. It keeps a sign-in token in the iOS Keychain and a small copy of your history on the phone. Your password isn’t stored.

## Your choices

- **Download everything:** Settings → Backup file → Download backup.
- **Delete your account:** Settings → Account → Delete account. This removes your sign-in and your cloud copy. Data on your devices stays until you clear it.
- **Delete local data:** clear the website’s data in your browser settings, or delete the Home Screen app.

## Children

LabDeck is meant for adult students in a professional training program. It isn’t directed at children under 13.

## Changes and contact

Changes to this notice appear in this file’s history on GitHub. For questions, open an issue in this repository.
