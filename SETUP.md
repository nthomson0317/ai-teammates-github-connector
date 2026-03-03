# Setup Instructions

## Step 1 — Create a GitHub repo
Go to github.com → New repository → name it `acme-platform` → Create (no README).

## Step 2 — Push the main branch
Open this folder in GitHub Desktop:
- File → Add Local Repository → select this folder
- It will ask to initialize — click "Initialize Repository"
- Commit all files with message: `chore: initial platform API scaffold`
- Publish repository to GitHub

## Step 3 — Create the feature branch with the bug
In GitHub Desktop:
- Branch → New Branch → name it `security/harden-token-expiry`
- Open `src/config/auth.js` and **replace its contents** with the contents of `src/config/auth.FEATURE-BRANCH.js`
- Save the file
- Commit with message: `security: reduce access token expiry per SEC-204 compliance review`
- Push branch to GitHub

## Step 4 — Open the Pull Request
On github.com, you'll see a banner to open a PR from `security/harden-token-expiry` → `main`.

Use this PR description:
---
**Summary**

Reduces access token expiry window as required by the SEC-204 internal compliance audit.
Short-lived tokens limit the blast radius of a stolen credential.

**Changes**
- `accessToken.expiresIn`: `'24h'` → `60`
- `session.ttl`: `86400` → `60` (align Redis TTL with token lifetime)

**Testing**
- [ ] Login flow tested locally
- [ ] Token refresh tested locally
- [ ] No existing tests broken
---

## What the bug does
In the `jsonwebtoken` library, passing a **number** to `expiresIn` means **seconds**.
So `expiresIn: 60` = tokens expire in **60 seconds**, not 60 minutes.
Every user would be silently logged out every minute once this hit production.
