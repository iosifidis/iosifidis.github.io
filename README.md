# iBlog Efstathios Iosifidis (Hugo)

Το προσωπικό μου blog μεταφερμένο από Blogger σε **Hugo**, με custom responsive theme (`iblog`), τοπικές εικόνες (συμπεριλαμβανομένων των αρχείων από το `000webhost`), διατήρηση των παλιών permalinks και αυτόματο deploy στο **GitHub Pages**.

---

## Δομή Φακέλων

```text
.
├── .github/workflows/
│   └── deploy.yml          # Αυτόματο build & deploy στο GitHub Pages (branch main)
├── content/
│   ├── posts/              # Όλα τα άρθρα (.md) -> δημοσιεύονται ως /:year/:month/:slug.html
│   └── pages/              # Στατικές σελίδες (/p/communities.html, /p/videos.html, κ.λπ.)
├── static/
│   ├── favicon.ico
│   ├── files/              # Μη-εικόνες αρχεία (.rpm, .deb, .pdf, .zip, κ.λπ.)
│   └── images/
│       ├── opensuse/       # Εικόνες ανά θεματική κατηγορία
│       ├── nextcloud/
│       ├── fedora/
│       ├── ubuntu/
│       ├── onlyoffice/
│       ├── gnome/
│       ├── kde/
│       ├── raspberry-pi/
│       ├── gnu-health/
│       ├── arch/
│       ├── pclinuxos/
│       ├── events/
│       └── misc/           # Γενικές εικόνες / διάφορα
├── themes/
│   └── iblog/              # Custom responsive Hugo theme
│       ├── layouts/        # HTML templates & partials (hero, mega-menu, sidebar, spotlight search)
│       └── static/
│           ├── css/style.css
│           └── js/main.js
├── scripts/
│   └── migrate_blogger.py  # Το script που μετέτρεψε το Blogger Takeout σε Markdown
├── hugo.toml               # Κεντρική ρύθμιση Hugo (permalinks, μενού, social, παράμετροι)
└── README.md
```

---

## Τοπική Προεπισκόπηση

1. Εγκατάστησε το **Hugo (Extended)** (π.χ. σε Fedora: `sudo dnf install hugo`, σε Ubuntu/Debian: `sudo apt install hugo` ή από τα [Hugo Releases](https://github.com/gohugoio/hugo/releases)).
2. Τρέξε μέσα στον φάκελο του project:
   ```bash
   hugo server -D
   ```
3. Άνοιξε στον browser τη διεύθυνση `http://localhost:1313/`. (Το `-D` εμφανίζει και τα άρθρα με `draft: true`).

---

## Πώς γράφεις νέο άρθρο

### Τρόπος 1: Με εντολή Hugo
```bash
hugo new posts/2026-11-29-titlos-arthrou.md
```

### Τρόπος 2: Χειροκίνητα
Δημιούργησε ένα νέο αρχείο `.md` μέσα στον φάκελο `content/posts/`, π.χ.:
`content/posts/2026-11-29-neos-odigos.md`

Βάλε στην κορυφή το παρακάτω **YAML frontmatter**:

```yaml
---
title: "Ο τίτλος του άρθρου"
date: 2026-11-29T10:00:00+02:00
slug: "neos-odigos"
categories:
  - "openSUSE"
  - "tutorial"
featured_image: "/images/posts/eikona.png"
author: "Efstathios Iosifidis"
draft: false
---

Εισαγωγική παράγραφος που εμφανίζεται και ως περίληψη στις κάρτες.

<!--more-->

## Υποενότητα

Κυρίως κείμενο του άρθρου σε Markdown...

![Περιγραφή εικόνας](/images/posts/eikona.png)
```

### Σημαντικές σημειώσεις για τα άρθρα
- **Permalinks**: Με τη ρύθμιση `posts = "/:year/:month/:slug.html"` στο `hugo.toml`, το παραπάνω παράδειγμα θα δημοσιευτεί αυτόματα στο `/2026/11/neos-odigos.html`.
- **Εικόνες**: Αποθήκευσε τις νέες εικόνες στο `static/images/posts/` (ή σε υποφάκελο ανά έτος) και κάλεσέ τες στο Markdown με `/images/posts/onoma.png` (χωρίς το `static/`).
- **Περίληψη (`<!--more-->`)**: Ό,τι γράφεις πριν το `<!--more-->` χρησιμοποιείται ως περίληψη (excerpt) στις λίστες άρθρων.
- **Πρόχειρα (`draft: true`)**: Άρθρα με `draft: true` φαίνονται μόνο τοπικά με `hugo server -D` και **δεν** δημοσιεύονται στο GitHub Pages.

---

## Μενού, Mega-Menu & Αναζήτηση

- Τα μενού (`topbar`, `main`, `footer`) και τα social links ρυθμίζονται στο `hugo.toml`.
- Τα 5 πρώτα μενού (`Nextcloud`, `openSUSE`, `Fedora`, `Ubuntu`, `ONLYOFFICE`) έχουν `megaCategory` και εμφανίζουν αυτόματα τα 5 πιο πρόσφατα άρθρα της κατηγορίας τους.
- Η αναζήτηση λειτουργεί 100% client-side μέσω του `/index.json` που παράγει αυτόματα το Hugo σε κάθε build (full-screen Spotlight overlay).

---

## Αυτόματο Deploy στο GitHub Pages

1. Ανέβασε το repository στο GitHub (branch `main`).
2. Στο GitHub repository πήγαινε **Settings → Pages → Build and deployment → Source** και επίλεξε **GitHub Actions**.
3. Σε κάθε `git push` στον branch `main`, το workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) κάνει build με Hugo Extended και ανεβάζει το site αυτόματα.
