# Cloudflare Worker — Μετρητής Επισκέψεων & Δημοφιλείς Αναρτήσεις

Αυτός ο Worker τρέχει στο **δωρεάν πλάνο** του Cloudflare (100.000 requests/ημέρα) και αποθηκεύει τις επισκέψεις ανά άρθρο σε Cloudflare KV.

## Βήματα εγκατάστασης (μέσα από το Cloudflare Dashboard)

1. Συνδεθείτε στο [dash.cloudflare.com](https://dash.cloudflare.com).
2. Πηγαίνετε **Storage & Databases → KV** και πατήστε **Create a namespace** (π.χ. όνομα `iblog-views`).
3. Πηγαίνετε **Workers & Pages → Create → Create Worker**, δώστε του όνομα (π.χ. `iblog-views`) και πατήστε **Deploy**.
4. Πατήστε **Edit code**, διαγράψτε τον προεπιλεγμένο κώδικα, επικολλήστε το περιεχόμενο του [`worker.js`](worker.js) και πατήστε **Deploy**.
5. Πηγαίνετε στο **Settings → Variables and Secrets (Bindings)** του Worker:
   - Πατήστε **Add → KV namespace**
   - Variable name: **`VIEWS`** (ακριβώς με κεφαλαία)
   - KV namespace: επιλέξτε το `iblog-views` που φτιάξατε στο βήμα 2.
   - Αποθηκεύστε.
6. Αντιγράψτε το URL του Worker (π.χ. `https://iblog-views.<το-subdomain-σας>.workers.dev`) και βάλτε το στο `hugo.toml`:
   ```toml
   [params]
     viewsEndpoint = "https://iblog-views.<το-subdomain-σας>.workers.dev"
   ```

## Αλλαγή ονόματος repository σε `iosifidis.github.io`
**Δεν χρειάζεται καμία αλλαγή στον Worker!**
- Το CORS επιτρέπει ήδη το origin `https://iosifidis.github.io` (που καλύπτει τόσο το `/iblog/` όσο και τη ρίζα `/`) καθώς και το `https://iosifidis.gr`.
- Τα slugs αποθηκεύονται χωρίς το `/iblog/` (π.χ. `/2026/11/example.html/`), οπότε οι μετρήσεις διατηρούνται ακριβώς όπως είναι.
