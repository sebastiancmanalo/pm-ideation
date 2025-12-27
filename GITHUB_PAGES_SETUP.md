# GitHub Pages Setup Guide

Follow these steps to deploy your PM Ideation Board to GitHub Pages:

## Step 1: Initialize Git Repository

If not already done, run these commands in your project directory:

```bash
git init
git add .
git commit -m "Initial commit: PM Ideation Board"
```

## Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right, then "New repository"
3. Name it (e.g., `pm-ideation` or `ideas-board`)
4. Choose Public or Private (both work with GitHub Pages)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

## Step 3: Push Your Code

GitHub will show you commands - use these (replace `YOUR_USERNAME` and `REPO_NAME`):

```bash
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

## Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top right)
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select:
   - Branch: `main` (or `master`)
   - Folder: `/ (root)`
5. Click **Save**
6. Wait 1-2 minutes for deployment

## Step 5: Access Your Site

Your site will be live at:
- `https://YOUR_USERNAME.github.io/REPO_NAME/`

Example: `https://johndoe.github.io/pm-ideation/`

## Step 6: Set Up Custom Subdomain (Optional)

To use `ideas.yourdomain.com`:

1. Create a file named `CNAME` (no extension) in your repo root with:
   ```
   ideas.yourdomain.com
   ```

2. Commit and push:
   ```bash
   git add CNAME
   git commit -m "Add custom domain"
   git push
   ```

3. In your DNS provider (where you manage yourdomain.com), add a CNAME record:
   - Name: `ideas`
   - Value: `YOUR_USERNAME.github.io`
   - TTL: 3600 (or default)

4. Wait 5-60 minutes for DNS propagation

5. In GitHub Pages settings, the custom domain should appear. You can enable "Enforce HTTPS" once it's active.

## Updating Your Site

Whenever you make changes:

```bash
git add .
git commit -m "Your commit message"
git push
```

GitHub Pages will automatically rebuild and deploy (usually within 1-2 minutes).

## Troubleshooting

- **Site not loading?** Check the Actions tab in your GitHub repo for deployment status
- **Custom domain not working?** Verify DNS settings and wait longer for propagation
- **Changes not showing?** Clear your browser cache or wait a few minutes

