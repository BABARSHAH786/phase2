# Deployment Guide: Todo App

This guide will help you deploy your todo app to **Vercel** (frontend) and **Hugging Face Spaces** (backend).

---

## Prerequisites

- GitHub account
- Vercel account (free at [vercel.com](https://vercel.com))
- Hugging Face account (free at [huggingface.co))
- PostgreSQL database (recommended: [Supabase](https://supabase.com) free tier or [Neon](https://neon.tech))

---

## Part 1: Deploy Backend to Hugging Face Spaces

### Step 1: Create PostgreSQL Database

1. Go to [Supabase](https://supabase.com) or [Neon](https://neon.tech)
2. Create a new project
3. Get your database connection string (it should look like: `postgresql://user:password@host:5432/dbname`)
4. Run migrations (from your local machine):
   ```bash
   cd backend
   alembic upgrade head
   ```

### Step 2: Create Hugging Face Space

1. Go to [huggingface.co/spaces](https://huggingface.co/spaces)
2. Click **Create new Space**
3. Fill in:
   - **Name**: `todo-api` (or your preferred name)
   - **SDK**: Docker
   - **Visibility**: Public or Private (your choice)
4. Click **Create Space**

### Step 3: Upload Backend Code

Choose one of these methods:

**Option A: Git Push (Recommended)**
```bash
# Initialize git in backend folder if not already
cd backend
git init
git add .
git commit -m "Initial deployment"

# Add Hugging Face remote
git remote add origin https://huggingface.co/spaces/YOUR_USERNAME/todo-api

# Push
git push -u origin main
```

**Option B: Upload via Web Interface**
1. Go to your Hugging Face Space
2. Click **Files** tab
3. Click **Upload files**
4. Upload these files from `backend/`:
   - `app/` folder (entire folder)
   - `alembic/` folder (entire folder)
   - `alembic.ini`
   - `Dockerfile`
   - `README.md`
   - `requirements.txt`
   - `pyproject.toml`

### Step 4: Set Environment Variables

1. Go to your Hugging Face Space
2. Click **Settings** tab
3. Scroll to **Repository secrets**
4. Add the following secrets:

| Name | Value | Description |
|------|-------|-------------|
| `DATABASE_URL` | `postgresql://user:password@host:5432/todo_db` | Your PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Generate a random 32+ character string | Secret key for JWT signing |
| `CORS_ORIGINS` | `https://your-vercel-app.vercel.app` | Your frontend URL (update after deploying frontend) |
| `FRONTEND_URL` | `https://your-vercel-app.vercel.app` | Your frontend URL (update after deploying frontend) |

**Generate BETTER_AUTH_SECRET:**
```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

### Step 5: Deploy

The space will automatically build and deploy. Wait for it to finish.

**Get your API URL:**
- Your backend URL will be: `https://YOUR_USERNAME-todo-api.hf.space`
- Test health endpoint: `https://YOUR_USERNAME-todo-api.hf.space/health`
- API documentation: `https://YOUR_USERNAME-todo-api.hf.space/docs`

---

## Part 2: Deploy Frontend to Vercel

### Step 1: Create Vercel Project

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Import** for your repository (or drag-and-drop)
3. Select the `frontend` folder as the root directory
4. Click **Continue**

### Step 2: Configure Project

1. **Framework Preset**: Next.js
2. **Root Directory**: `frontend`
3. **Build Command**: `npm run build` (default)
4. **Output Directory**: `.next` (default)

### Step 3: Set Environment Variables

1. Scroll to **Environment Variables**
2. Add:
   - `NEXT_PUBLIC_API_URL`: `https://YOUR_USERNAME-todo-api.hf.space`
   - (Replace with your Hugging Face URL from Part 1)
3. Click **Add** then **Deploy**

### Step 4: Deploy

Vercel will automatically build and deploy. Wait for it to finish.

**Get your frontend URL:**
- Vercel will provide a URL like: `https://todo-app-abc123.vercel.app`

### Step 5: Update Backend CORS

1. Go back to your Hugging Face Space
2. **Settings** → **Repository secrets**
3. Update `CORS_ORIGINS` and `FRONTEND_URL` with your Vercel URL
4. The space will rebuild automatically

---

## Part 3: Test Your Deployment

1. Visit your Vercel frontend URL
2. Try registering a new account
3. Create some tasks
4. Verify everything works

---

## Troubleshooting

### Backend Issues

**Build Failed:**
- Check Hugging Face Space logs (Logs tab)
- Ensure `requirements.txt` exists and is complete
- Verify Dockerfile syntax

**CORS Errors:**
- Ensure `CORS_ORIGINS` secret matches your exact frontend URL (no trailing slash)
- Wait for Hugging Face Space to rebuild after updating secrets

**Database Connection:**
- Verify `DATABASE_URL` is correct
- Ensure your PostgreSQL database is accessible from Hugging Face
- Check if SSL is required (add `?sslmode=require` to connection string if needed)

### Frontend Issues

**Build Failed:**
- Check Vercel deployment logs
- Ensure `NEXT_PUBLIC_API_URL` is set correctly
- Verify `npm install` and `npm run build` work locally

**API Connection Issues:**
- Open browser DevTools → Network tab
- Check if API requests are failing with CORS or 404 errors
- Verify `NEXT_PUBLIC_API_URL` is correct

---

## Maintenance

### Updating Your App

**Frontend:**
```bash
git push
# Vercel auto-deploys on push
```

**Backend:**
```bash
cd backend
git push origin main
# Hugging Face auto-rebuilds on push
```

### Database Migrations

1. Run migrations locally:
   ```bash
   cd backend
   alembic revision --autogenerate -m "description"
   alembic upgrade head
   ```

2. Deploy changes to backend (Hugging Face)

---

## Cost Summary

| Service | Cost | Notes |
|---------|------|-------|
| Vercel | $0/month | Free tier covers hobby projects |
| Hugging Face Spaces | $0/month | Public spaces are free |
| PostgreSQL (Supabase) | $0/month | 500MB storage free tier |

Total: **$0/month** for this deployment setup!

---

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Hugging Face Spaces Guide](https://huggingface.co/docs/hub/spaces)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)
