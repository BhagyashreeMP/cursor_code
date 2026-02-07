# Push to GitHub

Your code is committed locally. To push to a **new** GitHub repository:

## 1. Create the repository on GitHub

1. Open **https://github.com/new**
2. Set **Repository name** (e.g. `antique-jewels` or `cursor-ecommerce`)
3. Choose **Public**
4. **Do not** check "Add a README" (you already have one)
5. Click **Create repository**

## 2. Add remote and push

Replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and the repo name you chose, then run:

```bash
cd "c:\Users\User\OneDrive\Documents\Projects\GenAi\cursor"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Example if your username is `johndoe` and repo name is `antique-jewels`:

```bash
git remote add origin https://github.com/johndoe/antique-jewels.git
git push -u origin main
```

If GitHub asks for credentials, use a **Personal Access Token** as the password (Settings → Developer settings → Personal access tokens).

---

**Optional:** Set your global git identity so future commits use your name/email:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

You can then amend the last commit author: `git commit --amend --reset-author --no-edit`
