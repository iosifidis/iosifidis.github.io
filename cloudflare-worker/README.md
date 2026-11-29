# Cloudflare Worker + D1 — Μετρητής Επισκέψεων & Dashboard

Αυτός ο Worker τρέχει στο **δωρεάν πλάνο** του Cloudflare (Workers + D1 SQLite) με ατομικό `UPDATE` ανά επίσκεψη και rate-limit ανά IP (ώστε να μη φουσκώνουν τεχνητά οι μετρήσεις).

## Βήματα εγκατάστασης / αναβάθμισης σε D1

1. Συνδεθείτε στο [dash.cloudflare.com](https://dash.cloudflare.com).
2. Πηγαίνετε **Storage & databases → D1 SQL Database** και πατήστε **Create**:
   - Δώστε όνομα (π.χ. `iblog-views-db`) και πατήστε **Create**.
3. Ανοίξτε τη βάση → καρτέλα **Console**, επικολλήστε την παρακάτω εντολή SQL και πατήστε **Execute**:
   ```sql
   CREATE TABLE IF NOT EXISTS page_views (
     slug TEXT PRIMARY KEY,
     views INTEGER NOT NULL DEFAULT 0,
     updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
   );
   ```
4. Πηγαίνετε **Compute → Workers & Pages** → επιλέξτε τον Worker σας (`github-page`).
5. Πηγαίνετε **Settings → Bindings → Add binding**:
   - Επιλέξτε **D1 database** → **Add Binding**.
   - **Variable name:** **`DB`** (ακριβώς με κεφαλαία).
   - **D1 database:** επιλέξτε το `iblog-views-db` που φτιάξατε στο βήμα 2.
   - Πατήστε **Add Binding**.
6. Πατήστε **Edit code** (`</>`), αντικαταστήστε τον κώδικα με το νέο περιεχόμενο του [`worker.js`](worker.js) και πατήστε **Deploy**.

## Κρυφό Dashboard Στατιστικών
Μόλις συνδεθεί το D1, μπορείτε να βλέπετε τα στατιστικά σας στη σελίδα:
- `https://iosifidis.github.io/iblog/p/stats-dashboard.html` (δεν υπάρχει link πουθενά στο μενού, είναι `noindex`).
