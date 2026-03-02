# Deploy MJS Electrics to Vercel

## 1. Initialize Git & First Commit

Run these in your terminal from the project folder:

```bash
cd "/Users/darcysmacbookpro/Desktop/mjs electrics"

# Remove partial .git if it exists
rm -rf .git

# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit - MJS Electrics website"
```

## 2. Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Name it something like `mjs-electrics` or `mjselectrics`
3. **Don't** add a README, .gitignore, or license (you already have these)
4. Click **Create repository**

## 3. Push to GitHub

GitHub will show you commands. Use these (replace `YOUR_USERNAME` with your GitHub username):

```bash
git remote add origin https://github.com/YOUR_USERNAME/mjs-electrics.git
git branch -M main
git push -u origin main
```

## 4. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (use GitHub)
2. Click **Add New** → **Project**
3. Import your `mjs-electrics` repo
4. Vercel will auto-detect Next.js – click **Deploy**
5. **Important:** Add your environment variable:
   - Go to **Project Settings** → **Environment Variables**
   - Add `RESEND_API_KEY` with your Resend API key
   - Add `RESEND_FROM_EMAIL` (optional, e.g. `MJS Electrics <noreply@mjselectrics.com.au>`)
6. Redeploy if you added env vars after the first deploy

## 5. Custom Domain (Optional)

In Vercel: **Project Settings** → **Domains** → add `mjselectrics.com.au` and follow the DNS instructions.

---

**Note:** `.env.local` is already in `.gitignore`, so your API keys won't be pushed to GitHub. Only add them in Vercel's dashboard.
