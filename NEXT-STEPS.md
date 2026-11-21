# Zondi Horizon Flock Tracker — app 3.8.1 (21 November 2026)

## ⚠️ Do this first: update the farm sheet (Code.gs) — once
On 21 November the live farm sheet was still running **Code.gs 3.4**. Deposits, receipts, photos,
research notes and shop prices only arrived in **Code.gs 3.6**, so the 3.4 sheet quietly ignored
them. That is why a deposit showed for a moment and then disappeared.

1. Find **`backend/Code.gs`** inside the **3.6 zip** (zondi-horizon-app.zip, sent with version 3.6).
2. Open the farm Google Sheet → **Extensions → Apps Script** → select **everything** in Code.gs → delete → paste the 3.6 Code.gs → **Save**.
3. **Deploy → Manage deployments → ✏️ → Version: New version → Deploy.** (Never "New deployment".)
4. In the Apps Script editor pick **setup** in the function list and **Run** it once, then allow access. This creates the Banking, Research and Prices tabs and the private photo folder.
5. Check: open the farm address in a browser — it should say version **3.6**. In the app, Setup → My account → **Farm sheet** should say *up to date*.

## App 3.8.1 (GitHub only)
- **Nothing that the farm sheet cannot store is thrown away any more.** Deposits, receipts, notes and prices the sheet does not accept now stay on the phone, on screen, with a red notice, and are sent automatically after the update. Photos stay on the phone too until the sheet can take them.
- **Setup → My account** shows which Code.gs the farm sheet runs. The CEO and managers get a notice on Home while it is too old.
- Deposits typed in **before this version** were lost by the old sheet and need typing in again after the update.

---

# Earlier: app 3.8 (18 November 2026)

**GitHub only — do not touch Code.gs.** Upload `index.html`, `kb.js`, `sw.js` and the whole `icons`
folder. Netlify updates every phone by itself; Setup → My account should then say app 3.8.

## New look
The app now works like the phone apps the team already uses every day:
- **Light top bar.** Each screen opens with a big title that tucks into the bar as you scroll. Next to it are the sync button (its dot shows the sync status) and your initials, which open the menu.
- **Today rings** at the top of Home: Eggs, Sales, Jobs, Feed, Overdue, Weigh and Bank. An orange ring means it needs doing and a red ring means it's late. Tap a ring to act on it.
- **Farm feed** at the bottom of Home. Everything anyone records shows up as a post: who did it, when, and the details. It keeps loading as you scroll, all the way back to day one.
  - Tap 🙌 **Well done** to cheer someone on.
  - "Open the day" jumps to that day in the record book.
- **＋ in the middle of the tab bar.** Pick what to record, and the form slides up from the bottom. Saving shows a tick and a small buzz on Android.
- **Pull down** on any screen to sync.

## Accuracy fixes
- **Lay rate** now uses the last 7 calendar days, measured against the birds alive on each of those days. It used to take the 7 most recent records, however old.
- **Feed on hand.** Days with no feed figure are estimated from the birds that were actually on the farm that day. Before, they used today's 190 birds for every day back to July, which made feed look like it was running out.
- **Expected eggs** now take deaths into account.
- **Recording a sale bigger than the unsold eggs on record** asks first. Home also warns when the egg records are short.
- **No feed recorded yet** now says so plainly, instead of "0 days left".
- The egg form says clearly that the count includes broken eggs.

---

# Earlier: app 3.7 (17 November 2026)

**Only GitHub this time — do not touch Code.gs.** Upload `index.html`, `kb.js`, `sw.js` and the
whole `icons` folder (the live site still has no icons). Netlify updates the phones by itself.

## New in 3.7
- **Clear all records and start again** (Setup, CEO only, type START AGAIN). Removes every egg
  record, sale, weight, health, feed, water, money-out, visitor and price line, plus deposits and
  receipts. **Nobody is removed**: the team, PINs, batches, Setup, buying list, suppliers and
  checklists stay. Each line is copied into Books → Audit before it goes. The day-one summary is
  not loaded again, and the opening balances go to zero, so the totals are built only from what
  you type. Month sign-offs and queries in Reconcile stay; the accountant re-does them.
- **History from day one.** Record → Today and Record → Sales have "Show all … since day one". The
  record book's Month list starts with **All months — since day one**.
- **✎ Edit instead of ✎ Fix**, and a grey **🕘 edited** tag that opens what changed, who and why.
- **Dates check** in Setup (CEO/manager): send a screenshot if any line says "a day early".
- Customer totals are worked out from the sales on file, so they are right after a clear.
- A Setup change made while a sync was running was sometimes lost. Fixed.
- **Nothing counts twice.**
  - Capital is no longer typed in Setup. It is the total of the capital lines in Books → Ledger (Setup shows it read-only).
  - After a clear, the old paper opening totals (eggs, sales, feed) stop counting, because those days are typed in again.
  - Saving a sale, ledger line, feed delivery or water log that matches one already on file asks first.
  - A receipt that matches a ledger line is linked to it instead of being added again.
  - Ticking "bought" on the buying list doesn't add a second ledger line.
- **Capital captured properly** (Books → Ledger):
  - Type = Capital has its own categories: the stand (land), building & structure, cages & equipment, birds, water & electrical install, and setup & other.
  - Every line, capital or running cost, records **who paid**: the company bank account, cash from egg sales, a partner's own money (with their name), or a loan.
  - The new **Capital invested** card totals every capital line, split by what it bought and by whose money paid for it.
  - Set the partners' estimate (for example R120,000) and the card shows how much is still to enter. The estimate is never added to any total.
- **VAT question** in Setup (default: not registered). If not registered, VAT is counted as part of every cost.
- **Who's online** is built into the app but stays hidden until the backend is updated once.

---

# Earlier: app 3.6.1 (22 October 2026)

| File in this zip | What it is | Changed in 3.6.1? |
|---|---|---|
| `index.html` | The app (farm address already inside) | Yes |
| `kb.js` | Knowledge library, help, symptom checker | Yes |
| `sw.js` | Offline + auto-update (cache `zondi-v3-6-1`) | Yes |
| `manifest.webmanifest` | Home-screen install details | No |
| `icons/` | App icons | **Yes — the live site has none** |

**Backend (Code.gs): use the 3.6 Code.gs from the previous zip.** 3.6.1 does not change it.
If the 3.6 Code.gs is not in Apps Script yet, paste it now (Deploy → Manage deployments → ✏️ →
Version: New version → Deploy, never "New deployment"), then run `setup` once so receipts can be
saved to Drive. Do not run `setAssistantKey` — the assistant is not part of this app.

## Upload

1. In GitHub, upload `index.html`, `kb.js`, `sw.js`, `manifest.webmanifest` and the whole
   `icons` folder (drag the folder in). Commit.
2. Netlify rebuilds in about 30 seconds. Phones update the next time the app is opened.
3. Check: Setup → bottom of the page should say **app 3.6.1**.

The live site was still on 3.4 on 22 October and its `icons` folder was missing (the icon
addresses returned "not found"), which also stops the offline mode from installing. Uploading the
folder fixes both.

## What changed

**Weights**
- Every weighing day is now one report: average against the Hy-Line band for the birds' age
  *on the day they were weighed*, evenness (% within 10% of the average), the spread as a chart,
  the change since the last weigh-in, and the birds to watch.
- All birds show. The old list stopped at 30, so 20 of the 50 birds weighed on 21 Oct were hidden.
- Kinder, more accurate labels: On target · A little light (up to 5% under) · Underweight
  (more than 5% under) · A little heavy · Heavy. Before, 1.85 kg against a 1.87 kg band read
  "UNDER" in red.
- Fixed: a corrected weight showed "b1" instead of "Batch 1", and its standard was not re-checked.
- New "📅 wrong date?" moves a whole weigh-in to the day the birds were really weighed, with
  each change in the audit trail.
- While weighing: a running count, average and evenness; Enter jumps from tag to weight to save;
  a warning if the same tag is weighed twice that day.
- Home: the batch weight line and alerts use the latest weigh-in, and say when birds are catching up.

**Dates**
- Fixed a time-zone bug: the app worked out "today" and "date + N days" in UTC. In South Africa that
  made due dates, "back on the list" dates and withdrawal dates land a day early, and entries
  typed between midnight and 2 am got yesterday's date.

**Home**
- A row of small wins: record streak, best egg day this month, weight gained, evenness.

**Research**
- The AI assistant code is removed. Search gives our library plus one-tap web searches.
