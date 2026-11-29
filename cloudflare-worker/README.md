# Cloudflare Worker — Μετρητής Επισκέψεων & Δημοφιλείς Αναρτήσεις

Αυτός ο Worker τρέχει στο **δωρεάν πλάνο** του Cloudflare (100.000 requests/ημέρα) και αποθηκεύει τις επισκέψεις ανά άρθρο σε Cloudflare KV.

## Βήματα εγκατάστασης (μέσα από το Cloudflare Dashboard)

1. Συνδεθείτε στο [dash.cloudflare.com](https://dash.cloudflare.com).
2. Πηγαίνετε **Storage & databases → Workers KV** και δημιουργήστε ένα KV namespace (π.χ. `github-page`).
3. Πηγαίνετε **Compute → Workers & Pages → Create application → Start with Hello World!**, δώστε όνομα στον Worker (π.χ. `github-page`) και πατήστε **Deploy**.
4. Πατήστε **Edit code** (εικονίδιο `</>` πάνω δεξιά), διαγράψτε τον προεπιλεγμένο κώδικα, επικολλήστε το περιεχόμενο του [`worker.js`](worker.js) και πατήστε **Deploy**.
5. Πηγαίνετε στο **Settings → Bindings → Add binding**:
   - Επιλέξτε **KV namespace** και πατήστε **Add Binding**.
   - **Variable name:** **`VIEWS`** (ακριβώς με κεφαλαία).
   - **KV namespace:** επιλέξτε το namespace που φτιάξατε στο βήμα 2 (π.χ. `github-page`).
   - Πατήστε **Add Binding** (και **Deploy** αν ζητηθεί).
6. Βάλτε το URL του Worker στο `hugo.toml`:
   ```toml
   [params]
     viewsEndpoint = "https://github-page.eiosifidis.workers.dev"
   ```

## Αλλαγή ονόματος repository σε `iosifidis.github.io`
**Δεν χρειάζεται καμία αλλαγή στον Worker!**
- Το CORS επιτρέπει ήδη το origin `https://iosifidis.github.io` (που καλύπτει τόσο το `/iblog/` όσο και τη ρίζα `/`) καθώς και το `https://iosifidis.gr`.
- Τα slugs αποθηκεύονται χωρίς το `/iblog/` (π.χ. `/2026/11/example.html/`), οπότε οι μετρήσεις διατηρούνται ακριβώς όπως είναι.
