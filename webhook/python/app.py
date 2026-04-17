# webhook/python/app.py
from flask import Flask, request, abort, jsonify
import hmac, hashlib, os, json
from time import time
import jwt   # PyJWT
import requests

app = Flask(__name__)

GITHUB_APP_ID = os.environ.get('GITHUB_APP_ID')
GITHUB_APP_PRIVATE_KEY = os.environ.get('GITHUB_APP_PRIVATE_KEY')  # PEM content
GITHUB_APP_INSTALLATION_ID = os.environ.get('GITHUB_APP_INSTALLATION_ID')
GITHUB_APP_WEBHOOK_SECRET = os.environ.get('GITHUB_APP_WEBHOOK_SECRET')

def verify_signature(payload, signature_header):
    if signature_header is None:
        return False
    mac = hmac.new(GITHUB_APP_WEBHOOK_SECRET.encode(), msg=payload, digestmod=hashlib.sha256)
    expected = 'sha256=' + mac.hexdigest()
    return hmac.compare_digest(expected, signature_header)

def get_installation_token(installation_id):
    now = int(time())
    payload = {
        "iat": now - 60,
        "exp": now + (10 * 60),
        "iss": GITHUB_APP_ID
    }
    jwt_token = jwt.encode(payload, GITHUB_APP_PRIVATE_KEY, algorithm="RS256")
    headers = {
        "Authorization": f"Bearer {jwt_token}",
        "Accept": "application/vnd.github+json"
    }
    resp = requests.post(
        f"https://api.github.com/app/installations/{installation_id}/access_tokens",
        headers=headers
    )
    resp.raise_for_status()
    return resp.json()['token']

@app.route("/webhooks/github", methods=["POST"])
def github_webhook():
    payload = request.data
    signature = request.headers.get('X-Hub-Signature-256')
    if not verify_signature(payload, signature):
        abort(401)
    event = request.headers.get('X-GitHub-Event')
    data = request.get_json()
    # Example usage: get installation token
    installation_id = data.get('installation', {}).get('id') or GITHUB_APP_INSTALLATION_ID
    try:
        token = get_installation_token(installation_id)
        # Use token to call GitHub API on behalf of the installation
        # forward event to Windsurfer/agents as needed
        return jsonify({"ok": True}), 200
    except Exception as e:
        print('err', e)
        abort(500)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("WEBHOOK_PORT", 3000)))
