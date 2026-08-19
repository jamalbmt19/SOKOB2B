# SokoB2B — Deployment Guide
## Vercel (frontend) + Railway (backend + PostgreSQL)

Total time: ~20 minutes. Both platforms have free tiers.

---

## Step 1 — Push code to GitHub

Create a new GitHub repository and push the project:

```bash
cd sokob2b
git init
git add .
git commit -m "Initial SokoB2B platform"
git remote add origin https://github.com/YOUR_USERNAME/sokob2b.git
git push -u origin main
```

---

## Step 2 — Deploy backend to Railway

1. Go to [railway.app](https://railway.app) → **New Project**
2. Choose **Deploy from GitHub repo** → select `sokob2b`
3. When asked for the root directory, set it to **`backend`**
4. Railway detects Node.js automatically. Click **Deploy**.

### Add PostgreSQL database

5. In your Railway project, click **+ New** → **Database** → **PostgreSQL**
6. Railway auto-sets `DATABASE_URL` in your backend service. ✓

### Set environment variables

In Railway → your backend service → **Variables**, add:

| Key | Value |
|---|---|
| `JWT_SECRET` | Generate with: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `JWT_EXPIRES_IN` | `7d` |
| `NODE_ENV` | `production` |
| `FRONTEND_URL` | *(set after Vercel deploy — come back to this)* |
| `ADMIN_EMAIL` | `admin@sokob2b.com` |
| `ADMIN_PASSWORD` | Your chosen admin password |

### Run the database migration

After the backend is deployed, open Railway's terminal for your service and run:

```bash
node src/utils/migrate.js
```

This creates all tables and seeds the admin user.

### Get your backend URL

Railway gives you a URL like `https://sokob2b-backend-production.up.railway.app`.
Copy this — you need it for the frontend.

---

## Step 3 — Deploy frontend to Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repo → select `sokob2b`
3. Set **Root Directory** to `frontend`
4. Framework: **Vite** (auto-detected)

### Set environment variables in Vercel

In Vercel → your project → **Settings** → **Environment Variables**:

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://your-backend.up.railway.app/api` |

5. Click **Deploy**. Vercel builds and deploys the frontend.

### Copy your Vercel URL back to Railway

6. Once deployed, copy your Vercel URL (e.g. `https://sokob2b.vercel.app`)
7. Go back to Railway → backend Variables → set `FRONTEND_URL` to your Vercel URL
8. Railway redeploys automatically.

---

## Step 4 — Verify the deployment

Open your Vercel URL and check:

- [ ] Home page loads with supplier and product cards
- [ ] `/register` → create a buyer account → login works
- [ ] Create a seller account → onboarding flow completes
- [ ] Admin login at `/admin` works with your `ADMIN_EMAIL` / `ADMIN_PASSWORD`
- [ ] `https://your-backend.up.railway.app/health` returns `{"status":"ok"}`

---

## Step 5 — Custom domain (optional)

**Vercel:** Project → Domains → Add domain (e.g. `sokob2b.com`)

**Railway:** Service → Settings → Networking → Custom domain

Update `FRONTEND_URL` in Railway and `VITE_API_URL` in Vercel to your custom domains.

---

## Environment variable reference

### Backend (Railway)
```
DATABASE_URL         Auto-set by Railway PostgreSQL addon
JWT_SECRET           Long random string (48+ chars)
JWT_EXPIRES_IN       7d
NODE_ENV             production
PORT                 4000 (Railway overrides this automatically)
FRONTEND_URL         https://your-frontend.vercel.app
ADMIN_EMAIL          admin@sokob2b.com
ADMIN_PASSWORD       Your admin password (used once for seeding)
```

### Frontend (Vercel)
```
VITE_API_URL         https://your-backend.up.railway.app/api
```

---

## Local development

```bash
# Terminal 1 — Backend
cd backend
cp .env.example .env.local
# Fill in a local PostgreSQL DATABASE_URL and JWT_SECRET
npm install
npm run dev          # Runs on http://localhost:4000

# Terminal 2 — Frontend
cd frontend
cp .env.example .env.local
# Set VITE_API_URL=http://localhost:4000/api
npm install
npm run dev          # Runs on http://localhost:3000
```

---

## Troubleshooting

**CORS errors in production**
→ Make sure `FRONTEND_URL` in Railway exactly matches your Vercel URL (no trailing slash)

**Database connection errors**
→ Check `DATABASE_URL` is set. Railway sets this automatically when you link the PostgreSQL service.

**"User not found" on login**
→ Run the migration: `railway run node src/utils/migrate.js`

**Blank page on Vercel**
→ Check that `vercel.json` exists in the `frontend` folder with the SPA rewrite rule.

**Railway build fails**
→ Confirm the Railway root directory is set to `backend`, not the repo root.