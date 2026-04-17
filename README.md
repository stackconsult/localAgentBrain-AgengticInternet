# Local Agent Brain — Agengtic Internet Fabric

Self-hosted integration toolkit to connect Cascade Windsurfer IDE, GitHub.com (full dev account), GitHub Apps, and local/remote agent systems. This repository contains step-by-step documentation, environment variable examples, webhook server samples (Node.js and Python), GitHub Actions pipeline templates (Python variants), and configuration examples so human engineers and AI assistants can quickly deploy and operate a sovereign Local Agent Brain for instant collaboration between founders, agent teams, and workspace apps.

## Key features

- Step-by-step automated setup guide for: GitHub Fine-Grained Personal Access Tokens, GitHub App creation, webhook server, and Windsurfer Cascade IDE integration.
- Example webhook server code (Node.js and Python) with signature validation and GitHub App installation token exchange.
- GitHub Actions CI/CD workflow templates focused on Python build/test/deploy flows for agent workloads.
- Example windsorfer-cascade configuration for connecting IDE to GitHub and webhook endpoints.
- Environment variable examples and secure secrets guidance for AI assistants and automation.

## License

Dual-license MIT OR Apache-2.0. See /LICENSES directory.

## Quick Start

1. Copy `.env.example` to `.env` and fill in your credentials
2. Choose Node.js or Python webhook implementation:
   - Node.js: `cd webhook/node && npm install && npm start`
   - Python: `cd webhook/python && pip install -r requirements.txt && python app.py`
3. Deploy webhook server to public HTTPS endpoint
4. Configure GitHub App webhook URL to point to your server
5. Configure Windsurfer IDE using `windsorfer-cascade-config.yaml`

## Documentation

- [Setup Guide](docs/guide.md) - Complete setup instructions
- [Initial Tasks](docs/INITIAL_TASKS.md) - Checklist for getting started
