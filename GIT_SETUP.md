# Git setup and push to GitHub

Run these commands in order. Use **Git Bash** (if you have Git for Windows) or any terminal where `git` is available.

## 1. Initialize and commit

```bash
cd "d:\Kodnest\GreetingApp"

git init
git add .
git commit -m "Initial commit: Greeting app with classic theme and animations"
```

## 2. Add remote and push

```bash
git remote add origin https://github.com/Ak-4201/greeting-app.git
git branch -M main
git push -u origin main
```

If the repo already has content (e.g. a README), use:

```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

**If Git is not installed:**  
Install from https://git-scm.com/download/win then restart the terminal and run the commands above.

**If push asks for login:**  
- Use a **Personal Access Token** (Settings → Developer settings → Personal access tokens) as the password, or  
- Use **GitHub CLI**: `winget install GitHub.cli` then `gh auth login`.
