# Deployment Instructions for Vercel

## 1. Prerequisites

- A GitHub, GitLab, or Bitbucket account.
- A Vercel account (free tier is fine).

## 2. Push Code to Repository

1. Initialize a git repository if not already done:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Valentine App"
   ```
2. Create a new repository on GitHub (or your preferred provider).
3. Link and push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/valentine-app.git
   git branch -M main
   git push -u origin main
   ```

## 3. Deploy on Vercel

1. Log in to [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **"Add New..."** -> **"Project"**.
3. Select your `valentine-app` repository (you may need to install the Vercel app on GitHub first).
4. **Configure Project**:
   - Framework Preset: **Next.js** (should be auto-detected).
   - Root Directory: `./` (default).
   - Build Command: `npm run build` (default).
   - Output Directory: `.next` (default).
5. Click **Deploy**.

## 4. Post-Deployment Customization

- **Custom Domain**: Go to Settings -> Domains to add `your-valentine-name.com` or similar.
- **OG Images**: Vercel automatically generates OG images if you use `@vercel/og`, but we have a custom `opengraph-image.tsx` (optional future step). for now, standard meta tags are set.

## 5. Share!

Copy the Vercel URL (e.g., `valentine-app.vercel.app`) and send it to your Valentine!

## Troubleshooting

- If build fails, check the "Build Logs" tab in Vercel.
- Ensure all dependencies are in `package.json` (running `npm install` locally before push usually verifies this).
