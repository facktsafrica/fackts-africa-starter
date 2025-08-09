
FACKTS AFRICA — Starter React (Vite) Prototype
=============================================

What's included
- Vite + React starter (App.jsx is the branded homepage shell)
- Two logos in /public/assets/
- Sample videos, events, and leaderboard data (hardcoded in src/App.jsx)
- Simple styles.css (no Tailwind install required for this starter)
- README with step-by-step Netlify deploy instructions

Quick setup (recommended)
1. Create a new GitHub repository and push this project.
   - git init
   - git add .
   - git commit -m "Fackts Africa starter"
   - git branch -M main
   - git remote add origin <your-repo-url>
   - git push -u origin main

2. Create a free Netlify account (netlify.com) and choose 'New site from Git' -> GitHub.
   Connect the repository and use the default build settings:
   - Build command: npm run build
   - Publish directory: dist

3. Netlify will build and deploy. Your site will be live at something like:
   https://<your-site>.netlify.app

Netlify CMS (optional manual setup)
- If you want a lightweight CMS for editing content without code, follow these steps:
  1. Create a GitHub repo (as above).
  2. Configure Netlify Identity + Netlify CMS. Netlify has docs: https://www.netlify.com/docs/continuous-deployment/
  3. You'll need to add an 'admin' folder and config.yml and enable Identity in Netlify settings.
  (If you'd like, I can add Netlify CMS scaffolding to this repo in the next update.)

Notes & Next steps
- To make the events, leaderboards, and videos editable without code, I recommend connecting Airtable or Netlify CMS.
- For e-commerce integration later, use WooCommerce (WordPress) or link to Ecwid/Gumroad/Shopify buy links.
- If you want, I can push this repository to GitHub for you and walk through the Netlify connection step-by-step with screenshots.
