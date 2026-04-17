# Setup Guide

Overview
This guide explains how to:
- Create a GitHub Fine-Grained Personal Access Token (PAT)
- Create and configure a GitHub App
- Build and deploy a webhook server (Node or Python)
- Configure Cascade Windsurfer IDE to integrate with GitHub

## Prerequisites
- GitHub account with appropriate permissions
- Cascade Windsurfer IDE installed
- Public HTTPS endpoint for webhook server (or use ngrok for testing)

## Step 1: Create Fine-Grained Personal Access Token

1. Go to GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens
2. Click "Generate new token"
3. Set permissions:
   - `read:user`
   - `repo` (full control of private repositories)
   - `workflow` (if you need GitHub Actions)
   - `admin:repo_hook` (for webhooks)
4. Set expiration and repository access
5. Save the token securely - add to repo secret: `GITHUB_PAT`

## Step 2: Create GitHub App

1. Go to GitHub Settings → Developer settings → GitHub Apps
2. Click "New GitHub App"
3. Configure:
   - App name: "Cascade Windsurfer App"
   - Homepage URL: Your Windsurfer instance URL
   - Webhook URL: Your webhook endpoint (e.g., https://your-domain.com/webhooks/github)
   - Permissions:
     - Repository: contents (read/write), pull_requests (read/write)
     - Organization: members (read) if needed
4. Generate a private key for the app
5. Install the app on your repositories
6. Add to repo secrets:
   - `GITHUB_APP_ID` (from app settings)
   - `GITHUB_APP_INSTALLATION_ID` (from installation)
   - `GITHUB_APP_WEBHOOK_SECRET` (from webhook settings)
   - `GITHUB_APP_PRIVATE_KEY` (PEM content)

## Step 3: Deploy Webhook Server

Choose Node.js or Python implementation:

### Node.js
```bash
cd webhook/node
npm install
npm start
```

### Python
```bash
cd webhook/python
pip install -r requirements.txt
python app.py
```

Deploy to your public HTTPS endpoint and update the GitHub App webhook URL.

## Step 4: Configure Windsurfer IDE

1. Open Windsurfer IDE settings
2. Navigate to GitHub integration
3. Choose authentication method:
   - Personal Token: Use `GITHUB_PAT`
   - GitHub App: Use app credentials
4. Set webhook URL and secret
5. Test the connection

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
# Edit .env with your actual values
```

## Troubleshooting

- Webhook signature verification fails: Check `GITHUB_APP_WEBHOOK_SECRET` matches
- Installation token exchange fails: Verify private key format (PEM)
- Windsurfer connection fails: Check token permissions and webhook URL
