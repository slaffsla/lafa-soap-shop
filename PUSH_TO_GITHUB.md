# Push to GitHub

The project is committed on branch `main`. To push to GitHub:

1. **Create a new repository on GitHub**
   - Go to https://github.com/new
   - Set **Repository name** to: `lafa-soap-shop`
   - Leave it empty (no README, .gitignore, or license).
   - Click **Create repository**.

2. **Add the remote and push** (replace `YOUR_GITHUB_USERNAME` with your GitHub username):

   ```bash
   cd /Users/sla/lafa-soap-shop
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/lafa-soap-shop.git
   git push -u origin main
   ```

   If you use SSH:

   ```bash
   git remote add origin git@github.com:YOUR_GITHUB_USERNAME/lafa-soap-shop.git
   git push -u origin main
   ```

Done. You can delete this file after pushing if you like.
