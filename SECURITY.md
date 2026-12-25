# Security

## How LabDeck is protected

LabDeck is a static website with versioned scripts, styles and local images, a service worker and a settings file. There is no server, no admin page, no database password and no API secret anywhere in the repository.

- **Firebase settings are public by design.** The `apiKey` in `labdeck-config.js` identifies the Firebase project; it isn’t a password. What protects your data is `firestore.rules`: signed-out visitors can’t read or write anything, and each signed-in person can only reach their own folder.
- **No secrets in the code.** The GitHub token used by the retired GitHub sync is deleted from each device after its final merge. It was never in the repository.
- **Content Security Policy.** The page may only load scripts from itself and Google’s Firebase servers, and may only connect to Firebase (plus GitHub, until every device has finished its last merge). This limits the damage any bug could do.
- **No `eval`.** LabDeck doesn’t run text as code.
- **Escaped content.** Deck text, card text, notes, labels, exam names and glossary entries are escaped before display. This is tested by planting script payloads in every field and opening every screen and study mode; none ran.

## Recommended Firebase settings (one time)

1. **Restrict the API key.** In Google Cloud console → APIs & Services → Credentials, open the key named “Browser key (auto created by Firebase)”. Under **API restrictions**, choose **Restrict key** and select only **Identity Toolkit API**, **Token Service API** and **Cloud Firestore API**. Save, then sign in to LabDeck to confirm it still works. If anything breaks, set it back to “Don’t restrict key”.
2. **Optional: website restriction.** Under **Application restrictions**, choose **Websites** and add `https://yourname.github.io/*`. If you use the iPhone widget, also fill in `siteUrl` in LabDeck-Widget.js, since it sends that address with each request.
3. **Optional: invite-only.** In `firestore.rules`, replace `return true;` in `allowed()` with a list of allowed emails, then publish the rules.
4. **Stay on the Spark plan.** On Spark, nobody can run up a bill. Reaching a limit pauses sync until the next day.
5. **Revoke the old GitHub token.** Once every device has merged, go to GitHub → Settings → Developer settings → Personal access tokens and delete the token you made for LabDeck. You can also delete the private LabDeck gists if you no longer want them as an extra backup.

## Reporting a problem

If you find a security issue, please don’t post details publicly. Contact the repository owner through GitHub instead.
