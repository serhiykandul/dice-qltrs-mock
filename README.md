# dice-qualtrics-mock

Minimal pipeline test: **Qualtrics → GitHub game (6 rounds) → Qualtrics**.

- **6 rounds**, one **scale1** (1–7) per round → `scale1_r1` … `scale1_r6`
- **2 conditions** for testing: `condition_1`, `condition_2`
- No server; data return via URL → Qualtrics embedded data

## Files

| File | Purpose |
|------|---------|
| `index.html` | Game (host on GitHub Pages) |
| `local-test.html` | Test without Qualtrics |
| `qualtrics-redirect.js` | Copy into Qualtrics JavaScript question |
| `GITHUB_SETUP.md` | Step-by-step upload + Pages + Qualtrics URLs |

## Local test

```powershell
cd C:\Users\Serhiy\Downloads\dice-qualtrics-mock
python -m http.server 8080
```

Open: http://localhost:8080/local-test.html

## After GitHub Pages

Game URL: `https://YOUR_USERNAME.github.io/YOUR_REPO/index.html`

Use that in Qualtrics JavaScript (`qualtrics-redirect.js`).
