# GitHub setup

The project is prepared for a **private** GitHub repository. The GitHub connection available in this workspace can work with existing repositories but does not expose a create-repository action, so the empty private repository must be created in GitHub first.

## Create the empty repository

1. Open https://github.com/new while signed in to your personal GitHub account.
2. Repository name: `Luck-Engine`.
3. Visibility: **Private**.
4. Do not initialize it with another README, license, or `.gitignore` because this project already contains those starter files where needed.
5. Create the repository.

## Upload this project

Extract the ZIP, open a terminal in the extracted `luck-engine` folder, and run:

```bash
git init -b main
git add .
git commit -m "Initial Luck Engine prototype"
git remote add origin https://github.com/Jona-Buck/Luck-Engine.git
git push -u origin main
```

Alternatively, use GitHub Desktop: **File → Add Local Repository**, select the extracted folder, then **Publish repository** and keep **Private** enabled.

Do not put passwords, access tokens, private keys, or other secrets in the repository.
