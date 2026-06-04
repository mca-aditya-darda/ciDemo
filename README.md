# GitHub Secrets Demonstration Project

This is a bare-minimum repository designed to illustrate how to securely store and use sensitive keys or credentials using **GitHub Secrets** in a **GitHub Actions** workflow.

GitHub Secrets are encrypted environment variables that you create in a repository. They are only exposed to GitHub Actions runner environments during execution, and GitHub automatically masks them in build logs to prevent accidental exposure.

---

## Project Structure

- **`index.js`**: A Node.js script that checks for the secret in the environment variables, validates it, and prints information about it (such as length and a masked preview) without exposing the secret itself.
- **`.github/workflows/demo.yml`**: A GitHub Actions workflow that triggers on code pushes or manual runs. It passes the secret from GitHub Secrets into the runtime environment.
- **`.gitignore`**: Prevents temporary, dependency, or local environment files (like `.env`) from being pushed to Git.
- **`.env.example`**: A template for configuring environment variables locally.

---

## Step-by-Step Setup Guide

### 1. Add the Secret to GitHub
To make the secret available to your GitHub Actions workflow:
1. Push this code to your GitHub repository.
2. Open your repository in a web browser.
3. Click on the **Settings** tab in the top navigation bar of the repository page.
4. In the left sidebar under the **Security** section, click on **Secrets and variables**, then select **Actions**.
5. Click the green **New repository secret** button.
6. Configure the secret:
   - **Name**: `MY_SECRET_TOKEN` *(Note: This must match the name in the workflow file exactly)*
   - **Secret**: Enter any value (e.g., `SuperSecretValue123!`)
7. Click **Add secret** to save.

### 2. Trigger the Workflow
The workflow is configured to run automatically on any code push to `main`/`master`, or it can be run manually:
1. Click on the **Actions** tab at the top of your GitHub repository.
2. In the left sidebar, select **Verify GitHub Secret**.
3. You will see a banner stating "This workflow has a `workflow_dispatch` trigger." Click the **Run workflow** dropdown button on the right.
4. Click the green **Run workflow** button.
5. Wait a few seconds for the run to complete. Click on the active workflow run.
6. Click the **run-verification** job on the left panel.
7. Click on the **Run Secret Verification Script** step to expand it. You will see the script running successfully, verifying that the secret was injected and showing its masked format.

---

## Local Development and Testing

If you want to run and test this verification script locally without GitHub Actions:

### Option A: Command Line (One-off execution)

#### On Windows (PowerShell)
```powershell
$env:MY_SECRET_TOKEN="LocalTestingSecretTokenExample"; node index.js
```

#### On macOS / Linux / Git Bash
```bash
MY_SECRET_TOKEN="LocalTestingSecretTokenExample" node index.js
```

### Option B: Local Environment File
1. Copy `.env.example` to a new file named `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in `MY_SECRET_TOKEN` with your secret value.
3. Run the script after loading your environment (using tools like `dotenv` or loading them into your terminal session).
