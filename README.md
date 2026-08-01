# Tally CFA, deployment in 12 minutes

Five files. Nothing here contains your study notes: the PDFs stay on your device.

## 1. Put it online (free, once)

1. Create a free GitHub account if you do not have one.
2. New repository, name it `tally`, set it **Public**, tick "Add a README".
3. Add file, Upload files. Drag in `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`. Commit.
4. Settings, Pages. Source: Deploy from a branch. Branch: `main`, folder `/ (root)`. Save.
5. Wait two minutes. Your URL is `https://YOURNAME.github.io/tally/`.

The repository is public but it holds only the app. Your IFT notes are never uploaded.

## 2. Install it on the iPhone

Open the URL in **Safari** (not Chrome, iOS only installs from Safari).
Share, then Add to Home Screen. Open it from the icon, not from Safari.

From then on it launches with no connection, keeps its own storage, and has its own icon.

## 3. Load your PDFs into it

In the app: Stats, Import PDFs. Select the files of one topic folder at a time from the Files app.
They go into a private vault inside the app on that device. They are never sent anywhere.
Once imported, every "open PDF" link opens the module directly, offline.

## 4. Sync between devices (optional)

GitHub, Settings, Developer settings, Personal access tokens, Fine-grained tokens.
Generate a token with **Gists: read and write** and nothing else. Copy it.
In the app: Stats, Cloud sync, paste, Connect.

Progress then pushes automatically after each set when you are online, and merges when you pull.
The merge is safe to repeat: nothing is ever counted twice.

If you skip this, use Save backup file and Load a backup file instead. Same result, by hand.

## Note on storage

An installed home screen app keeps its data far more reliably than a page opened from the Files app.
Install it properly and back up weekly anyway.
