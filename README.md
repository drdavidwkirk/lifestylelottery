# Life Style Lottery

> Your dream. Your numbers. Your destiny.

## What this is
A lottery ticket generator that turns your personal dreams into unique, repeatable lottery numbers using SHA-256 hashing and a mathematical Primitives filter.

The algorithm lives entirely server-side — nobody can see how it works.

---

## Deploying to Vercel (takes about 1 hour)

### Step 1 — Create accounts (10 mins)
- Sign up at https://github.com
- Sign up at https://vercel.com (use your GitHub account to sign in)

### Step 2 — Create a GitHub repository (5 mins)
1. Go to github.com and click **New repository**
2. Name it `lifestyle-lottery`
3. Set it to **Public**
4. Click **Create repository**

### Step 3 — Upload these files (10 mins)
Upload the following files maintaining this exact structure:
```
lifestyle-lottery/
├── vercel.json
├── api/
│   └── generate.js
└── public/
    └── index.html
```

To upload via GitHub website:
1. Click **Add file → Upload files**
2. Drag all files in
3. Click **Commit changes**

### Step 4 — Connect to Vercel (10 mins)
1. Go to vercel.com
2. Click **Add New Project**
3. Select your `lifestyle-lottery` repository
4. Click **Deploy** — no settings to change

### Step 5 — Get your URL (instant)
Vercel gives you a URL like:
`https://lifestyle-lottery.vercel.app`

That's it. Live. Protected. Free.

---

## What is protected
- The SHA-256 hashing algorithm ✅
- The Primitives filter logic ✅
- All lottery configurations ✅
- Bonus ball generation ✅

## What the browser sees
- The conversation flow only
- A single API call to `/api/generate`
- The returned numbers — nothing else

---

## Lotteries supported
| Flag | Name | Pool | Pick | Price |
|------|------|------|------|-------|
| 🇬🇧 | UK Lotto | 1–59 | 6 | £2.00 |
| 🇪🇺 | EuroMillions | 1–50 | 5 | £2.50 |
| 🇺🇸 | US Powerball | 1–69 | 5 | $2.00 |
| 🇮🇪 | Irish Lotto | 1–47 | 6 | €2.00 |
| 🇮🇹 | SuperEnalotto | 1–90 | 6 | €1.00 |
| 🇪🇸 | La Primitiva | 1–49 | 6 | €1.00 |
| 🇫🇷 | Loto France | 1–49 | 5 | €2.20 |
| 🇩🇪 | Lotto 6aus49 | 1–49 | 6 | €1.20 |
| 🇪🇸 | El Gordo | 1–54 | 5 | €1.50 |

---

## Cost
**Free** on Vercel's hobby plan for demo purposes.
100,000 API calls/month included.
