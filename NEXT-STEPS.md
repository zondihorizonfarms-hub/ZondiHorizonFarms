# Zondi Horizon Flock Tracker — app 3.9.6 + farm sheet add-on 3.9.2 (4 December 2026)

## Do both
1. **App:** upload the 8 top-level files from this zip to GitHub together (same as always).
2. **Farm sheet:** Extensions → Apps Script → open **ZH_Upgrade** → select all → delete → paste the new
   `backend/ZH_Upgrade.gs` → Save → **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**.
   Do not touch Code.gs.

## New in 3.9.6 — Team tidy-up (CEO)
- A removed person now shows **Let back in** (same PIN) and **Delete account**.
- **Delete account** deletes the account for good. Their records stay, under their name. They then sign
  up again with the same number and a **new PIN** — give them an invite code so they go straight in.
  This is the way to reset a forgotten PIN.
- Every unused invite code has **✕ Delete**. A used code cannot be deleted.

## Bringing Warren back (CEO)
Team → Warren → **Delete account** → make an **Operations** invite code → send it to Warren →
he opens the app → Create account with the same number, a new PIN and the code.
Before the add-on is updated, the same can be done by hand: in the farm Google Sheet, **Users** tab,
delete Warren's row (+447311320483), then make the invite code in the app.

---

# Zondi Horizon Flock Tracker — app 3.9.5 (4 December 2026)

## Upload — the app only (the farm sheet stays as it is)
GitHub → your repo → **Add file → Upload files** → choose these **8 files** together → **Commit changes**:
`index.html`, `kb.js`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`,
`apple-touch-icon.png`, `maskable-512.png`. Wait 1–2 minutes for Netlify to say **Published**.

## Which number is which
- **App version** (avatar menu, under your name): should say **app 3.9.5** after the upload.
- **Farm sheet add-on** (Setup → My account): says **3.9.1**. That is correct — it did not change.

## If a phone still shows the old app
Close the app fully (swipe it away), open it, wait 5 seconds, close and open once more.
From 3.9.5 on: avatar menu → **⟳ Check for update** forces the newest version. Records on the phone are kept.
Last resort (iPhone): delete the home-screen icon, open zondihorizonfarms.netlify.app in Safari,
Share → Add to Home Screen, sign in again.

## Fixed in 3.9.5
- **Signed out by accident.** The app used to sign a person out whenever the farm sheet could not be reached
  on opening (weak signal, slow Google). Now it only signs out if the farm sheet says the account was removed.
- **Slow to open.** The app opens from what is saved on the phone straight away and syncs behind;
  it never waits more than 2.5 seconds for the website.
- **Updates arrive by themselves.** Each time the app is opened it checks the live version and updates itself.

---

# Zondi Horizon Flock Tracker — app 3.9.4 + farm sheet add-on 3.9.1 (4 December 2026)

## Do both
1. **App:** upload the 8 top-level files from this zip to GitHub together.
2. **Farm sheet:** Extensions → Apps Script → open **ZH_Upgrade** → select all → delete → paste the new
   `backend/ZH_Upgrade.gs` → Save → run **zhSetup** once → **Deploy → Manage deployments → ✏️ → New version**.
   The farm address should then say `3.9.1 (add-on on Code.gs 3.4 …)`.

## Fixed
- **Sync kept failing after the batch dates were changed.** The old Code.gs refuses a sync that carries a
  Setup value it does not know (the farm clock, VAT, the capital estimate are newer than it). Now:
  the app sends only the Setup values that changed; if the farm sheet still refuses, everything else syncs
  and the bar says which value was refused. The add-on gives Code.gs only the values it knows and keeps
  the newer ones itself, so they reach every phone.
- **"Sync failed" now says why.**
- **Reconcile counts eggs the way a store does:** on hand at the start of the month + collected − sold −
  broken = on hand at the end. Selling last month's eggs no longer shows as an error; a month that truly
  does not balance says so, and lists its days with no egg record.
- "Sales banked" was wrong wording — it is **sales recorded** (cash and EFT); banking is in Banking.
- Reconcile flags running costs that look like capital, and any single running cost over R5,000 to check.

---

# Earlier: app 3.9.3 (4 December 2026)

## New in 3.9.3
- **Look back on Home.** A bar above the target card: ‹ › steps back a week or a month at a time,
  and Week / Month switches between them. The target, Sales and Lay rate follow the chosen period, and
  the egg chart shows the 30 days up to its end. Unsold stock and Birds always show today.
- **The flock is now edited in one form** (Setup → The flock → ✎ Edit or ＋ Add a batch): name, birds
  received, the date they arrived (a date picker) and age on arrival, then a "Is this right?" check that
  shows the week and Hy-Line standard it gives. **Save** sends it to the farm sheet and checks it came
  back the same: green "Saved on the farm sheet", or a red notice if the sheet did not keep it.
  Before, every keystroke rebuilt the form and a sync could overwrite a date half-way through editing.
- The breed standard on Home and in the chart now takes deaths into account.

---

# Earlier: app 3.9.2 (4 December 2026)

## Upload — every file sits at the top level now (no folders)
GitHub → your repo → **Add file → Upload files** → choose these **8 files** together → **Commit changes**:
`index.html`, `kb.js`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`,
`apple-touch-icon.png`, `maskable-512.png`.
On a phone: tap "choose your files", then pick the files from the Files app (unzip first). Pictures
cannot be copied and pasted into GitHub as text — they must be uploaded as files.
If an earlier attempt left an `icons` folder or pasted files with broken content, delete them.

## Fixed in 3.9.2
- **Offline mode was switched off** in versions 3.6.1–3.9.1 (a setting from the demo build slipped
  into the real app). It is back on: the app opens and records with no signal again.
- **Offline mode no longer depends on the icons.** Before, one missing picture stopped it installing.
- Icons moved to the top level, so no folder has to be uploaded.

## The farm sheet
On 4 December the farm address answered **3.9 (add-on on Code.gs 3.4)** — the ZH_Upgrade.gs add-on
is live. Deposits, receipts, cash counts, photos, notes, prices and "who's online" are stored.
The add-on and its steps are in the `backend` folder of this zip for safe keeping.

---

# Earlier: app 3.9.1 (4 December 2026)

## New in 3.9.1 — the cash box
Egg money that is spent before it is banked is now part of the full picture.
- **Books → Banking → Cash box** shows what should be in hand: the last cash count (or R0)
  **+ cash sales − cash banked − cash spent**. EFT sales and EFT deposits are left out of the cash.
- **Post a receipt** now asks **Paid with**: cash from egg sales, the company account, a partner's own
  money, or the loan. Ledger lines already had this. Only "cash from egg sales" comes out of the box.
- **🧮 Count the cash** records what is really in hand. Any shortfall or extra is shown and noted, and the
  box carries on from the count.
- In the books, **every sale is income whether it was banked or spent**, and what the cash bought is a
  **cost** once it is in the ledger. A receipt counts in the cash box until it is in the ledger; then the
  ledger line counts instead, so nothing is counted twice. Profit & loss warns while receipts are still
  waiting to go into the ledger.

---

# Earlier: app 3.9 (3 December 2026)

## ⚠️ Still to do: update the farm sheet (Code.gs) — once
On 3 December the farm sheet still answered **Code.gs 3.4 (30 Sep)**. Deposits, receipts, photos,
research notes and shop prices need **Code.gs 3.6**. Until then the app keeps them on the phone
(with a red notice) and sends them after the update.

1. In the **3.6 zip** (zondi-horizon-app.zip, sent with version 3.6) open **backend/Code.gs**.
2. Farm Google Sheet → **Extensions → Apps Script** → select all of Code.gs → delete → paste → **Save**.
3. **Deploy → Manage deployments → ✏️ → Version: New version → Deploy** (never "New deployment").
4. Choose **setup** in the function list → **Run** once → allow access.
5. Check: Setup → My account → *Farm sheet (Code.gs)* says **up to date**.

## Upload 3.9 (GitHub)
Upload `index.html`, `kb.js`, `sw.js`, `manifest.webmanifest` **and the whole `icons` folder**
(the live site still has no icons — drag the folder itself into GitHub).

## New in 3.9
- **Calendar** (Records → Calendar, also in the ＋ menu). Every day since the birds arrived:
  green = eggs recorded, red = no egg record, gold = today (not missed yet). Dots show sales,
  money, feed/water, health, weigh-ins and ticked jobs. Tap a day to see everything on it and
  fill a gap — the form opens already set to that date. Home warns when this month has missing days.
- **The farm's clock.** "Today", the checklists, deposit days and when an entry belongs now follow
  the farm's time zone (Setup → Farm clock, South Africa by default), not the phone's. A record typed
  in London at 23:30 lands on the right farm day. Home shows the farm time when a phone is in another
  time zone.
- **Report for checking** (Setup → Data). Copy a one-page report (versions, both clocks, what is
  waiting on the phone, record counts and date ranges, missing days, key figures, dates check, setup,
  and any faults the app noticed) — or save the full report file with every record on the phone.
- The app now keeps a log of any fault it hits, for that report.

## What to send when something looks wrong
1. A **screenshot** of the screen, and what you expected to see.
2. **Setup → Data → Report for checking → Copy**, pasted into the message.
3. For anything about numbers: **Save the full report** and send the file.
4. From the farm Google Sheet: **File → Download → Microsoft Excel (.xlsx)** — every tab, exactly as
   stored. This is the single most useful file for checking the books.
5. Once: **backend/Code.gs** (from the 3.6 zip, or copied out of Apps Script) so the one-time
   general-purpose farm sheet can be written.
