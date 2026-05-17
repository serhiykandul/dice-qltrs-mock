# GitHub setup — step by step

Project folder on your PC:

`C:\Users\Serhiy\Downloads\dice-qualtrics-mock`

Contains only: `index.html` (game), `local-test.html`, `qualtrics-redirect.js`, `README.md`.

---

## Phase 1 — Test locally (5 min)

1. Open **PowerShell**.
2. Run **only** these two lines:

```powershell
cd C:\Users\Serhiy\Downloads\dice-qualtrics-mock
python -m http.server 8080
```

3. In the **browser** (not PowerShell), open:

   http://localhost:8080/local-test.html

4. Choose `condition_1` or `condition_2` → **Launch game** → complete 6 rounds → **Finish game**.
5. You should see a table with `scale1_r1` … `scale1_r6`. Optional: **Download CSV**.

Stop the server with **Ctrl+C** when done.

---

## Phase 2 — Create GitHub repository (10 min)

### Step 1 — New repo on GitHub

1. Go to https://github.com/new
2. **Repository name:** e.g. `dice-qualtrics-mock`
3. **Public**
4. Do **not** add README, .gitignore, or license (folder already has them)
5. Click **Create repository**

### Step 2 — Install Git (if needed)

If `git` is not recognized, install: https://git-scm.com/download/win

### Step 3 — Upload from your PC

In PowerShell:

```powershell
cd C:\Users\Serhiy\Downloads\dice-qualtrics-mock
git init
git add index.html local-test.html qualtrics-redirect.js README.md GITHUB_SETUP.md .gitignore
git commit -m "Initial mock: 6 rounds, scale1, Qualtrics return URL"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dice-qualtrics-mock.git
git push -u origin main
```

Replace `YOUR_USERNAME` and repo name with yours. GitHub may ask you to sign in (browser or token).

**Alternative:** GitHub web → **uploading an existing file** → drag all files from `dice-qualtrics-mock` → Commit.

---

## Phase 3 — Enable GitHub Pages (5 min)

1. Repo on GitHub → **Settings** → **Pages**
2. **Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main** → folder **/ (root)** → **Save**
3. Wait 1–3 minutes. Your game URL:

```text
https://YOUR_USERNAME.github.io/dice-qualtrics-mock/index.html
```

4. Test in browser: open that URL. You should see the mock game (banner + “unspecified” condition is OK when opened directly).

---

## Phase 4 — Connect Qualtrics (10 min)

You already added embedded data. Now wire the two URLs.

### A) `return_url` (Survey Flow → Embedded data)

**Value = your Qualtrics survey link** (same survey participants return to):

```text
https://YOURBRAND.qualtrics.com/jfe/form/SV_xxxxxxxx
```

Copy from **Distributions** → anonymous link. This is where **data are stored** (not GitHub).

### B) Randomizer — 2 conditions only

Survey Flow → **Randomizer** → **2** branches:

| Branch | Set embedded data `condition` |
|--------|-------------------------------|
| 1 | `condition_1` |
| 2 | `condition_2` |

(Remove extra branches if you had four.)

### C) JavaScript redirect to GitHub (Pre-game question)

Edit launch question → **JavaScript** → inside `addOnLoad`:

```javascript
Qualtrics.SurveyEngine.addOnLoad(function () {
  var gameBase = "https://YOUR_USERNAME.github.io/dice-qualtrics-mock/index.html";
  var url =
    gameBase +
    "?participant_id=" + encodeURIComponent("${e://Field/ResponseID}") +
    "&condition=" + encodeURIComponent("${e://Field/condition}") +
    "&return_address=" + encodeURIComponent("${e://Field/return_url}");
  window.location.href = url;
});
```

Replace `YOUR_USERNAME` and repo name with your real GitHub Pages URL.

### D) Branch (if not done)

If `game_finished` equals `yes` → **Post-game** block, else **Pre-game**.

---

## Phase 5 — Online end-to-end test

1. Qualtrics → **Preview** survey.
2. Consent → browser goes to **GitHub** (`participant_id`, `condition`, `return_address` in address bar).
3. Play **6 rounds**, pick scale1 each time.
4. **Finish game & return to Qualtrics**.
5. You should see **Post-game**, not consent again.
6. **Data & Analysis** → your test response → embedded data: `scale1_r1` … `scale1_r6`, `condition` = `condition_1` or `condition_2`.
7. **Export CSV** to confirm columns.

---

## URL cheat sheet

| Purpose | URL |
|---------|-----|
| Game (Qualtrics → participant) | `https://USER.github.io/REPO/index.html?participant_id=…&condition=…&return_address=…` |
| Storage (game → Qualtrics) | `https://BRAND.qualtrics.com/jfe/form/SV_xxx?game_finished=yes&scale1_r1=5&…` |

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| 404 on GitHub URL | Wait for Pages; check repo is public and `index.html` is at repo root |
| Game does not redirect back | `return_url` not set in Survey Flow |
| Empty embedded data after return | Import from URL not enabled; field names must match exactly |
| Wrong condition | Randomizer sets `condition_1` / `condition_2` before Pre-game block |
