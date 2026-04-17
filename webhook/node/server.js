// webhook/node/server.js
const express = require('express');
const crypto = require('crypto');
const bodyParser = require('body-parser');
const fs = require('fs');
const { createAppAuth } = require('@octokit/auth-app');
const { request } = require('@octokit/request');

const app = express();
app.use(bodyParser.raw({type: '*/*'}));

const WEBHOOK_SECRET = process.env.GITHUB_APP_WEBHOOK_SECRET;
const APP_ID = process.env.GITHUB_APP_ID;
const PRIVATE_KEY = process.env.GITHUB_APP_PRIVATE_KEY; // PEM contents

function verifySignature(secret, payload, signatureHeader) {
  if (!signatureHeader) return false;
  const hmac = crypto.createHmac('sha256', secret);
  hmac.update(payload);
  const digest = `sha256=${hmac.digest('hex')}`;
  try {
    return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signatureHeader));
  } catch (e) {
    return false;
  }
}

app.post('/webhooks/github', async (req, res) => {
  const sig = req.headers['x-hub-signature-256'];
  if (!verifySignature(WEBHOOK_SECRET, req.body, sig)) {
    return res.status(401).send('Invalid signature');
  }

  const event = req.headers['x-github-event'];
  const payload = JSON.parse(req.body.toString());

  // Example: on installation event, exchange for installation token and do something
  try {
    // obtain installation id from payload or from env
    const installationId = payload.installation ? payload.installation.id : process.env.GITHUB_APP_INSTALLATION_ID;

    // create JWT + exchange for installation token using octokit auth-app
    const auth = createAppAuth({
      appId: APP_ID,
      privateKey: PRIVATE_KEY,
    });

    // get an installation access token
    const installationAuthentication = await auth({
      type: 'installation',
      installationId,
    });

    const installationToken = installationAuthentication.token;

    // Example: call GitHub API on behalf of the app installation
    const r = await request('GET /installation/repositories', {
      headers: {
        authorization: `token ${installationToken}`,
        accept: 'application/vnd.github+json'
      }
    });

    // forward to Windsurfer or your agent system as needed
    // await forwardToWindsurfer(payload);

    res.status(200).json({ok: true});
  } catch (err) {
    console.error('webhook handling error', err);
    res.status(500).send('internal error');
  }
});

const port = process.env.WEBHOOK_PORT || 3000;
app.listen(port, () => {
  console.log(`Webhook server listening on port ${port}`);
});
