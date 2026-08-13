# GrievEase India

Civic grievance platform for Indian citizens. Next.js 14 + Firebase + Vercel.

## 1. Firebase (required for Google account picker)

1. Open [Firebase Console](https://console.firebase.google.com/) and create a project.
2. Enable **Authentication** → Email/Password and **Google**.
3. Create a **Web app** and copy the config.
4. Enable **Cloud Firestore** and **Storage**.
5. Paste `firestore.rules` and `storage.rules` in the console.
6. Under Authentication → Settings → Authorized domains, add:
   - `localhost`
   - your Vercel domain (`*.vercel.app`)
7. Copy `.env.example` to `.env.local` and fill the keys:

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

Google sign-in opens the real Google account chooser (`prompt=select_account`). Profiles and complaints are stored in Firestore. Photos go to Storage.

## 2. Run locally

```bash
npm install
npm run dev
```

## 3. GitHub

```bash
git init
git add .
git commit -m "GrievEase India"
gh repo create griev-ease-india --public --source=. --remote=origin --push
```

## 4. Vercel

1. Import the GitHub repo at [vercel.com/new](https://vercel.com/new).
2. Add the same `NEXT_PUBLIC_FIREBASE_*` variables in Project → Settings → Environment Variables.
3. Deploy. Add the Vercel URL to Firebase authorized domains.
