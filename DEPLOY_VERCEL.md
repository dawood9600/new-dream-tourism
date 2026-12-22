# Deploying New Dream Tourism LLC to Vercel (`dunedesertsafari.com`)

## 1. Prerequisites
1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication → Sign-in method → Email/Password**.
   - Create your admin user manually under **Authentication → Users → Add user**.
   - Do **not** enable public signup.
3. Create a **Cloud Firestore** database and deploy `firestore.rules`.
4. Enable **Firebase Storage** and deploy `storage.rules`.
5. Optional: Seed starter data locally:
   - Download your service account JSON to `./serviceAccountKey.json` (excluded via `.gitignore`).
   - Run `npm run seed` (`npx tsx scripts/seed.ts`).

## 2. Required Vercel Environment Variables
In **Vercel → Project → Settings → Environment Variables**, add the following keys for Production, Preview, and Development:

| Variable | Value Source |
| :--- | :--- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Console → Project Settings → Web App |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | `your-project-id.firebaseapp.com` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | `your-project-id` |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | `your-project-id.firebasestorage.app` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase Console → Project Settings → Web App |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase Console → Project Settings → Web App |
| `NEXT_PUBLIC_SITE_URL` | `https://dunedesertsafari.com` |

> Never upload `serviceAccountKey.json` or `.env.local` to Git or Vercel.

## 3. Connect Custom Domain (`dunedesertsafari.com`)
1. Go to **Vercel → Project → Settings → Domains**.
2. Add `dunedesertsafari.com` and `www.dunedesertsafari.com`.
3. Update DNS records at your registrar with the `A` / `CNAME` records shown by Vercel.
4. Confirm SSL is active and set `dunedesertsafari.com` as the primary domain.

## 4. Authorize Domain in Firebase Authentication
1. Open **Firebase Console → Authentication → Settings → Authorized domains**.
2. Click **Add domain** and enter:
   - `dunedesertsafari.com`
   - `www.dunedesertsafari.com`
   (Do **not** include `https://` or trailing slashes.)

## 5. Deploy Rules & Launch Check
```bash
firebase deploy --only firestore:rules,storage
```
Verify:
- Visit `/admin/login` and sign in with your Email/Password admin account.
- Update your real phone & WhatsApp number inside **Admin CMS → Site Settings**.
- Submit a test booking on `/tours/evening-red-dunes-safari` and verify it appears live in `/admin/inquiries`.
