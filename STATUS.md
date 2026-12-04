# STATUS

## What was built

A beginner manual for seniors recognizing phone, email, and AI voice scams, published by **Asdale Dynamics, LLC**. Plain English, warm tone, local-first, no personal data requested, no secrets or API keys.

Files:
- `idea.md` — idea validation with VERDICT: BUILD
- `LICENSE` — MIT, copyright `Copyright (c) 2026 Asdale Dynamics, LLC`
- `README.md` — Usage section with copy-paste commands, credits Asdale Dynamics, LLC
- `docs/phone-scams.md` — phone scams (grandparent/AI voice clone, tech support, IRS/government, charity)
- `docs/email-scams.md` — email scams (fake account alerts, invoices, delivery, gift cards)
- `docs/ai-voice-scams.md` — AI voice cloning scams and how to spot them
- `docs/verify-then-respond-checklist.md` — step-by-step verify-then-respond checklist
- `docs/printable-safety-sheet.md` — one-page printable safety sheet
- `site/` — static HTML version of the guide (index + 5 content pages + style.css)
- `package.json` — `"test": "node --test"`, `"type": "module"`
- `test/guide.test.js` — automated offline tests (7 tests)

Git: initialized, committed as `d75efa8` on `main`. Not pushed, no remote created.

## How to run it

Open the static site in any browser:

```bash
open site/index.html          # macOS
xdg-open site/index.html      # Linux
start site/index.html         # Windows PowerShell
```

Print the safety sheet from the browser (`site/printable-safety-sheet.html`, then Ctrl+P / Cmd+P).

Read the markdown docs directly or view them in any markdown reader.

Run the automated checks:

```bash
npm test
```

## Verification results

`npm test` — 7 tests, 7 pass, 0 fail:
1. README.md has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC — pass
2. LICENSE exists with exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC` — pass
3. docs/ has 5 markdown files totaling over 3000 words — pass
4. No stubs, TODOs, or placeholder content — pass
5. All local links between docs resolve — pass
6. site/ HTML files and style.css exist — pass
7. Printable safety sheet exists in docs/ and site/ — pass

No `.github/workflows` files were added. No secrets, API keys, or personal data in any file.

## Known gaps

- The HTML site is static (no build step, no JavaScript framework). It opens directly in a browser.
- Tests are offline Node tests; no network is required.
- This guide is for education only and is not legal, financial, or medical advice.
