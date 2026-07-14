# 🏷️ PriceLynk — Full Setup Guide

A three-in-one retail price management system:
- **Admin Panel** — Upload daily Excel/CSV price lists
- **Staff Printer** — Search products and print price tags
- **Customer Checker** — Mobile camera barcode scanner for customers

---

## 📁 Folder Structure

```
pricelynk/
│
├── admin/
│   ├── index.html          ← Admin upload panel
│   ├── qr-generator.html   ← Generate outlet QR codes
│   └── sample-upload.csv   ← Example Excel format
│
├── staff/
│   └── index.html          ← Staff price tag printer
│
├── customer/
│   └── index.html          ← Customer price checker
│
├── shared/
│   └── firebase-config.js  ← Shared config reference
│
├── firebase.json           ← Firebase Hosting config
├── .firebaserc             ← Firebase project targets
└── firestore.rules         ← Firestore security rules
```

---

## ⚙️ STEP 1 — Create Firebase Project

1. Go to **https://console.firebase.google.com**
2. Click **"Add project"** → name it (e.g. `pricelynk`)
3. Disable Google Analytics (optional) → Create project
4. In the left sidebar: **Build → Firestore Database**
   - Click **"Create database"**
   - Choose **"Start in production mode"**
   - Select your region (e.g. `australia-southeast1`)
5. In the left sidebar: **Build → Hosting**
   - Click **"Get started"** (don't install CLI yet)

---

## ⚙️ STEP 2 — Get Firebase Config

1. In Firebase console: click the **gear icon** → Project Settings
2. Scroll to **"Your apps"** → click **`</>`** (Web)
3. Register app name (e.g. `pricelynk-web`)
4. Copy the `firebaseConfig` object — it looks like:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "pricelynk.firebaseapp.com",
  projectId: "pricelynk",
  storageBucket: "pricelynk.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

---

## ⚙️ STEP 3 — Update Config in All Files

Replace `YOUR_API_KEY`, `YOUR_PROJECT.firebaseapp.com` etc. in **all three** HTML files:

| File | Location of config |
|------|--------------------|
| `admin/index.html` | Line ~290 in `<script>` |
| `staff/index.html` | Line ~360 in `<script>` |
| `customer/index.html` | Line ~215 in `<script>` |

Also update `shared/firebase-config.js` for reference.

---

## ⚙️ STEP 4 — Update Outlet Names (Optional)

In `staff/index.html` and `customer/index.html`, find the `OUTLETS` array and rename outlets to match your actual branch names:

```js
const OUTLETS = [
  { id: "outlet1", name: "KL Main Branch" },
  { id: "outlet2", name: "Petaling Jaya" },
  { id: "outlet3", name: "Shah Alam" },
  { id: "outlet4", name: "Subang" }
];
```

> ⚠️ The `name` must **exactly match** what you put in your Excel `Outlet Name` column.

---

## ⚙️ STEP 5 — Deploy to Firebase Hosting

### Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Login
```bash
firebase login
```

### Initialise (in the pricelynk folder)
```bash
cd pricelynk
firebase init
```

When prompted:
- Select **Hosting** and **Firestore**
- Select your project
- For public directory: skip (we use `firebase.json` targets)

### Create three hosting sites in Firebase Console
Go to **Hosting** → click **"Add another site"** → create:
1. `pricelynk-admin` (or any name)
2. `pricelynk-staff`
3. `pricelynk-customer`

### Update `.firebaserc`
Replace `YOUR-FIREBASE-PROJECT-ID` with your actual project ID,
and replace the site IDs with the ones you just created:

```json
{
  "projects": { "default": "pricelynk" },
  "targets": {
    "pricelynk": {
      "hosting": {
        "admin":    ["pricelynk-admin"],
        "staff":    ["pricelynk-staff"],
        "customer": ["pricelynk-customer"]
      }
    }
  }
}
```

### Deploy Firestore rules
```bash
firebase deploy --only firestore:rules
```

### Deploy all three sites
```bash
firebase deploy --only hosting
```

Your URLs will be:
- Admin: `https://pricelynk-admin.web.app`
- Staff: `https://pricelynk-staff.web.app`
- Customer: `https://pricelynk-customer.web.app`

---

## 📂 STEP 6 — Generate Outlet QR Codes

1. Open `admin/qr-generator.html` in your browser
2. Enter your customer app URL: `https://pricelynk-customer.web.app`
3. Four QR codes are generated automatically
4. Click **"Download PNG"** for each outlet
5. Print and place at each outlet entrance/shelf

Each QR code links to:
```
https://pricelynk-customer.web.app?outlet=outlet1
https://pricelynk-customer.web.app?outlet=outlet2
...
```

---

## 📊 STEP 7 — Daily Excel Upload

### Excel Format
Your spreadsheet must have these columns (any order, any name — you'll map them):

| Column | Required | Notes |
|--------|----------|-------|
| Product Name | ✅ | Full product name |
| Barcode | ✅ | EAN-13 or similar |
| SKU | ✅ | Can differ per outlet |
| Price | ✅ | Numeric, e.g. `6.99` |
| Outlet Name | ✅ | Must match outlet names exactly |

### Upload Process
1. Open `https://pricelynk-admin.web.app`
2. Drop your `.xlsx` or `.csv` file
3. Map columns if not auto-detected
4. Review preview (first 50 rows shown)
5. Click **"Confirm & Upload"**
6. Wait for upload to complete (progress shown)

> ✅ Upload completely replaces previous data. All outlets updated at once.

---

## 🖨️ STEP 8 — Printer Setup (Staff App)

### Recommended: Thermal Receipt Printer

The print CSS is optimised for **80mm thermal receipt printers** (Epson, Xprinter, etc.)

### Setup Steps
1. Connect thermal printer to computer via USB or network
2. Install printer driver if required
3. In Windows: Set as default printer
4. Open the staff app and test print

### Adjusting Tag Width
In `staff/index.html`, find the print CSS section and adjust `width`:
```css
.print-tag {
  width: 80mm;  /* Change to 58mm for smaller printers */
  ...
}
```

### Browser Print Settings
When the print dialog opens:
- Set **Paper size**: Receipt/Roll (or Custom 80mm)
- Set **Margins**: None / Minimal
- Enable **Background graphics**: Yes
- **Disable headers/footers** in print settings

### Each product prints on its own page
The CSS `page-break-after: always` ensures each tag is separate — thermal printers auto-cut after each page.

---

## 📱 STEP 9 — Customer App Usage

### How customers use it:
1. Customer scans QR code at outlet → opens price checker for that outlet
2. Taps **"Tap to Scan"** → camera opens
3. Points camera at product barcode
4. Price displays instantly with animation
5. App auto-resets after 15 seconds

### Works on:
- ✅ Android Chrome
- ✅ iPhone Safari (iOS 14.3+)
- ✅ Any modern mobile browser

### Camera Permission
The first time, customers are prompted to allow camera access. This is required for scanning.

---

## 🔧 Troubleshooting

### Products not loading in staff app
- Check Firebase config is correct in `staff/index.html`
- Check Firestore rules allow read access
- Check outlet name matches exactly (case-sensitive)

### Camera not opening on iPhone
- Must be opened in **Safari** (not Chrome) on iOS
- Must be on **HTTPS** (Firebase Hosting handles this)
- User must grant camera permission

### Barcode not scanning
- Ensure good lighting
- Hold barcode steady for 1-2 seconds
- Try CODE128 barcodes — supported by all products

### Upload fails
- Check file size < 10MB
- Check all 5 column mappings are set
- Check Firebase billing (free Spark plan supports ~50k writes/day)

---

## 🚀 Free Tier Limits (Firebase Spark Plan)

| Resource | Free Limit | Expected Usage |
|----------|------------|----------------|
| Firestore reads | 50,000/day | ~500 customer scans |
| Firestore writes | 20,000/day | ~1,000 products/upload |
| Hosting bandwidth | 10GB/month | More than enough |
| Storage | 1GB | More than enough |

For most small-medium retail operations, the free tier is sufficient.

---

## 🔒 Security (Production Hardening)

For production, update `firestore.rules` to require admin authentication for writes:

1. Enable **Firebase Authentication** in console
2. Add email/password auth
3. Update rules:

```
match /products/{docId} {
  allow read: if true;
  allow write: if request.auth != null;
}
```

4. Add login to admin panel (optional — admin panel is already separate from public apps)

---

## 📞 Support

If you run into issues:
1. Check browser console for errors (F12 → Console)
2. Verify Firebase config values are correct
3. Ensure Firestore database is created in correct region
4. Check Firestore data in Firebase console to verify upload worked

---

*PriceLynk — Built for Sri Murugan Trading*
