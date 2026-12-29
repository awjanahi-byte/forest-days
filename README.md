# Forest Days

A forest planner: to-dos, a priority table, a habit calendar, goals and presents. It installs on iPad, iPhone and Android from the browser and works offline.

## Put it online

1. Create a public repository on GitHub, for example `forest-days`.
2. Upload everything in this folder, keeping the `fonts` and `icons` folders.
3. Open Settings, then Pages. Under "Branch", choose `main` and `/ (root)`, then Save.
4. After a minute or two it is at `https://YOUR-NAME.github.io/forest-days/`.

## Install it

- **iPad or iPhone:** open the address in Safari, tap Share, then Add to Home Screen.
- **Samsung or other Android:** open it in Chrome, open the menu, then tap Install app or Add to Home screen.

## Same list on every device

This needs a free Firebase project, which holds the sign-ins and the lists.

1. Go to https://console.firebase.google.com, sign in with a Google account and create a project. Google Analytics is not needed.
2. In the project, add a **Web** app (the `</>` icon). Copy the settings it shows: `apiKey`, `authDomain`, `projectId` and `appId`.
3. Open **Authentication**, then **Sign-in method**, and turn on **Email/Password**.
4. Open **Firestore Database** and create a database in production mode. Its location cannot be changed later.
5. In Firestore, open **Rules**, replace everything with the contents of `firestore.rules`, and publish. These rules let each person reach only their own list.
6. Paste the settings into `config.js` and upload it.
7. On each device, open the app and use the same email and password. Create the account on the first device, then choose Sign in on the others.

The settings in `config.js` identify the project and are meant to be visible in a web page. The rules in step 5 are what protect the lists, so don't skip them. Never put a service account key in this folder.

## Your data

Without the setup above, lists stay on each device. With it, they are also stored in your Firebase project. They are never in this repository. "Copy or back up" on the Summary page saves a list as a file.

The font is Baloo Bhaijaan 2 (`fonts/LICENSE.txt`). Sign-in and sync use the Firebase JavaScript SDK 13.5.1 (`vendor/LICENSE.txt`).
