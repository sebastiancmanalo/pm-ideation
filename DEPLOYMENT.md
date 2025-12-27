# Deployment Guide

This is a static web application that can be deployed to any static hosting service.

## Deployment Options

### Option 1: Netlify (Recommended - Free & Easy)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [Netlify](https://netlify.com) and sign up/login
3. Click "New site from Git"
4. Connect your repository
5. Configure build settings:
   - Build command: (leave empty or `echo 'No build step'`)
   - Publish directory: `/` (root)
6. Click "Deploy site"
7. Go to Site settings > Domain management to configure your custom subdomain

**For custom subdomain:**
- Go to Domain management > Add custom domain
- Enter your subdomain (e.g., `ideas.yourdomain.com`)
- Follow DNS instructions to point your subdomain to Netlify

### Option 2: Vercel (Free & Fast)

1. Install Vercel CLI: `npm i -g vercel`
2. In the project directory, run: `vercel`
3. Follow the prompts
4. For custom domain: `vercel domains add ideas.yourdomain.com`
5. Update your DNS records as instructed

Or use the web interface:
- Push to GitHub
- Import project at [vercel.com](https://vercel.com)
- Add custom domain in project settings

### Option 3: GitHub Pages

1. Push your code to a GitHub repository
2. Go to repository Settings > Pages
3. Select branch to deploy (usually `main` or `master`)
4. Save
5. Your site will be at `https://yourusername.github.io/repository-name`
6. For custom domain, add a `CNAME` file with your domain name

### Option 4: Traditional Web Hosting (cPanel/Shared Hosting)

1. Connect via FTP/SFTP or use cPanel File Manager
2. Upload all files to your subdomain directory (usually `public_html` or a subdomain folder)
3. Ensure `index.html` is in the root of the subdomain directory
4. The `.htaccess` file is included for Apache servers

**Files to upload:**
- index.html
- styles.css
- app.js
- components.js
- keyboard.js
- search.js
- storage.js
- .htaccess (optional, for Apache)

### Option 5: Cloudflare Pages (Free)

1. Push to Git repository
2. Go to Cloudflare Dashboard > Pages
3. Connect repository
4. Build settings:
   - Framework preset: None
   - Build command: (leave empty)
   - Build output directory: `/`
5. Add custom domain in Pages settings

## DNS Configuration for Custom Subdomain

To point `ideas.yourdomain.com` to your hosting:

**For Netlify/Vercel/Cloudflare Pages:**
- Add a CNAME record:
  - Name: `ideas`
  - Value: `your-deployment-url.netlify.app` (or vercel/cloudflare equivalent)

**For traditional hosting:**
- Usually handled automatically by your hosting provider's subdomain creation tool

## Post-Deployment Checklist

- [ ] Test the app loads correctly
- [ ] Verify localStorage works (create an idea)
- [ ] Test keyboard shortcuts
- [ ] Test export/import functionality
- [ ] Check that all assets load (CSS, JS files)
- [ ] Test on different browsers

## Notes

- This app uses browser localStorage, so data is stored per browser/device
- No server-side components are required
- HTTPS is recommended for all deployments
- All files are static and can be cached by CDNs

