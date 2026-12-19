# Οδηγός Παραμετροποίησης Θεμάτων & Περιεχομένου (`iblog`)

Αυτό το αρχείο εξηγεί πώς να ρυθμίζετε και να αλλάζετε κάθε τμήμα του blog μέσω του αρχείου [`hugo.toml`](hugo.toml).

---

## 1. Επάνω Μπλε Μπάρα (Topbar)

Η μπλε μπάρα στην κορυφή του site χωρίζεται σε δύο μέρη:
- **Αριστερά:** Σύνδεσμοι προς εσωτερικές σελίδες του site.
- **Δεξιά:** Εικονίδια κοινωνικών δικτύων (Social Links).

### 1.1 Προσθήκη / Αλλαγή / Αφαίρεση συνδέσμων αριστερά

Οι σύνδεσμοι ορίζονται στο `hugo.toml` κάτω από την ενότητα `[menu]` ως `[[menu.topbar]]`:

```toml
[menu]
  [[menu.topbar]]
    name = "Home"
    url = "/"
    weight = 1
  [[menu.topbar]]
    name = "Communities"
    url = "/p/communities.html"
    weight = 2
```

- **Για να προσθέσετε νέο σύνδεσμο προς σελίδα εντός του site:**
  1. Δημιουργήστε ένα αρχείο Markdown στον φάκελο `content/pages/` (π.χ. `content/pages/about.md`) με frontmatter:
     ```yaml
     ---
     title: "Σχετικά"
     url: "/p/about.html"
     ---
     Κείμενο σελίδας...
     ```
  2. Προσθέστε στο `hugo.toml` ένα νέο block `[[menu.topbar]]`:
     ```toml
     [[menu.topbar]]
       name = "Σχετικά"
       url = "/p/about.html"
       weight = 5
     ```
  3. Το `weight` καθορίζει τη σειρά εμφάνισης (μικρότερος αριθμός = πιο αριστερά).
  4. Σημείωση: Χρησιμοποιείτε σχετική διαδρομή που ξεκινά με `/` (π.χ. `/p/about.html`). Το θέμα προσθέτει αυτόματα το σωστό prefix (π.χ. `/iblog/` στο GitHub Pages ή `/` στο `iosifidis.gr`).

- **Για να διαγράψετε έναν σύνδεσμο:** Σβήστε το αντίστοιχο `[[menu.topbar]]` block (μαζί με τα πεδία του) από το `hugo.toml`.

---

### 1.2 Προσθήκη / Αλλαγή / Διαγραφή Social Links δεξιά

Τα εικονίδια κοινωνικών δικτύων ορίζονται στο `hugo.toml` κάτω από την ενότητα `[params]` ως `[[params.social]]`:

```toml
  [[params.social]]
    name = "LinkedIn"
    icon = "linkedin"
    url = "https://www.linkedin.com/in/eiosifidis"
```

- **Για να διαγράψετε ένα social:** Σβήστε το αντίστοιχο `[[params.social]]` block (`name`, `icon`, `url`).
- **Για να αλλάξετε σύνδεσμο ή σειρά:** Αλλάξτε το `url` ή μετακινήστε το block πιο πάνω/κάτω.
- **Για να προσθέσετε νέο social:** Προσθέστε ένα νέο `[[params.social]]` block με ένα από τα υποστηριζόμενα ονόματα στο πεδίο `icon`:
  - `linkedin`
  - `github`
  - `instagram`
  - `facebook`
  - `x`
  - `mastodon`
  - `youtube`
  - `flickr`
  - `gitlab`
  - `reddit`
  - `pinterest`
  - `rss` (π.χ. `url = "/index.xml"`)

*(Αν θέλετε κάποιο νέο εικονίδιο που δεν υπάρχει στη λίστα, προστίθεται το SVG του στο `themes/iblog/layouts/partials/social-icon.html`.)*

---

## 2. Εικονίδιο / Λογότυπο στη Μαύρη Μπάρα Μενού

Στη μαύρη μπάρα πλοήγησης εμφανίζεται μόνο το μικρό εικονίδιο του site (χωρίς τίτλο/κείμενο):
- **Σε desktop:** αριστερά πριν από το μενού.
- **Σε κινητό:** κεντραρισμένο στη μέση, ανάμεσα στο εικονίδιο μενού (`☰`) αριστερά και την αναζήτηση (`🔍`) δεξιά.

### Πώς αλλάζω το εικονίδιο / φωτογραφία:
1. Τοποθετήστε τη νέα εικόνα (PNG, SVG, WebP, JPG) μέσα στον φάκελο `static/images/` (π.χ. `static/images/misc/my-logo.png`).
2. Στο `hugo.toml`, στην ενότητα `[params]`, αλλάξτε τη γραμμή `logo`:
   ```toml
   [params]
     logo = "/images/misc/my-logo.png"
   ```
3. **Σταθερό μικρό μέγεθος:** Ανεξάρτητα από τις πραγματικές διαστάσεις της εικόνας που θα βάλετε (π.χ. `200×200`, `1024×1024`, ορθογώνια ή τετράγωνη), το CSS (`.site-logo img` στο `themes/iblog/static/css/style.css`) την περιορίζει πάντα σε **`32×32 px`** με `object-fit: contain`, ώστε να μη μεγαλώνει η μπάρα και να διατηρούνται οι αναλογίες της.

---

## 3. Μαύρη Μπάρα Μενού (`[[menu.main]]`)

Η μαύρη μπάρα περιέχει 5 Mega Menus κατηγοριών (αριστερά) και 4 αναπτυσσόμενα μενού συνδέσμων (δεξιά, πριν την αναζήτηση). Όλα ρυθμίζονται στο `hugo.toml` κάτω από `[[menu.main]]`.

### 3.1 Τα 5 Mega Menus κατηγοριών

Κάθε mega menu δείχνει αυτόματα τα 5 τελευταία άρθρα της αντίστοιχης κατηγορίας:

```toml
  [[menu.main]]
    identifier = "nextcloud"
    name = "Nextcloud"
    url = "/categories/nextcloud/"
    weight = 1
    [menu.main.params]
      megaCategory = "nextcloud"
```

- Για να αλλάξετε κατηγορία ή να προσθέσετε νέο mega menu, βάλτε το slug της κατηγορίας (με μικρά γράμματα) στο `megaCategory` και το αντίστοιχο `/categories/<slug>/` στο `url`.
- Για να αφαιρέσετε ένα mega menu, διαγράψτε το `[[menu.main]]` block μαζί με το `[menu.main.params]` του.

### 3.2 Τα 4 αναπτυσσόμενα μενού συνδέσμων (`Μετάφραση`, `My Projects`, `MyBlogs`, `MyWiki`)

Κάθε αναπτυσσόμενο μενού αποτελείται από:
1. **Το γονικό στοιχείο** (με μοναδικό `identifier` και `weight`):
   - `identifier = "translate"` (`Μετάφραση`)
   - `identifier = "projects"` (`My Projects`)
   - `identifier = "myblogs"` (`MyBlogs`)
   - `identifier = "mywiki"` (`MyWiki`)
2. **Τους υπο-συνδέσμους**, που συνδέονται με το γονικό μέσω `parent = "<identifier>"`:

```toml
  [[menu.main]]
    parent = "projects"
    name = "GitHub"
    url = "https://github.com/iosifidis"
    weight = 1
```

- **Προσθήκη νέου συνδέσμου:** Προσθέστε ένα νέο `[[menu.main]]` block με το `parent` του μενού που θέλετε (π.χ. `parent = "translate"`, `parent = "projects"`, `parent = "myblogs"` ή `parent = "mywiki"`), δώστε `name`, `url` και `weight` (τη σειρά εμφάνισης).
- **Αλλαγή συνδέσμου ή τίτλου:** Αλλάξτε το `name` ή το `url` στο αντίστοιχο block.
- **Διαγραφή συνδέσμου:** Σβήστε ολόκληρο το `[[menu.main]]` block του συγκεκριμένου υπο-συνδέσμου.
- **Άνοιγμα σε νέα καρτέλα:** Όλοι οι εξωτερικοί σύνδεσμοι που ξεκινούν με `http://` ή `https://` ανοίγουν **αυτόματα σε νέα καρτέλα** (`target="_blank" rel="noopener noreferrer"`). Εσωτερικοί σύνδεσμοι (που ξεκινούν με `/`) ανοίγουν στην ίδια καρτέλα.
- **Προσθήκη ολόκληρου νέου dropdown μενού:**
  ```toml
  [[menu.main]]
    identifier = "mynewmenu"
    name = "Νέο Μενού"
    url = "#"
    weight = 10

  [[menu.main]]
    parent = "mynewmenu"
    name = "Πρώτος σύνδεσμος"
    url = "https://example.com"
    weight = 1
  ```

---

## 4. Χρώματα (Επάνω Μπλε Μπάρα & Μπάρες Κατηγοριών)

Όλα τα βασικά χρώματα του θέματος ορίζονται στην κορυφή του αρχείου `themes/iblog/static/css/style.css` μέσα στο `:root`:

```css
:root {
  --color-topbar: #004b87;      /* Η επάνω-επάνω μπλε μπάρα */
  --color-nav: #1c1c1c;         /* Η μαύρη μπάρα μενού */
  --color-section-bar: #1c1c1c; /* Η μαύρη μπάρα τίτλου κάθε κατηγορίας */
  --color-accent: #0073aa;      /* Το μπλε στα badges και στο κουμπί «ΕΜΦΑΝΙΣΗ ΠΕΡΙΣΣΟΤΕΡΩΝ» */
  --color-accent-hover: #005b87;/* Το χρώμα του μπλε κουμπιού/link όταν περνάει το ποντίκι */
}
```

- **Αλλαγή της επάνω μπλε μπάρας:** Αλλάξτε το `--color-topbar` σε οποιοδήποτε hex χρώμα θέλετε (π.χ. `#1877f2` για Facebook blue).
- **Αλλαγή της μπάρας κατηγοριών:** Αλλάξτε το `--color-section-bar` (π.χ. `#1c1c1c` για μαύρο, `#334155` για σκούρο γκρι κ.λπ.).
- **Αλλαγή του μπλε χρώματος σε badges και κουμπί «ΕΜΦΑΝΙΣΗ ΠΕΡΙΣΣΟΤΕΡΩΝ»:** Αλλάξτε τα `--color-accent` και `--color-accent-hover`.

---

## 5. Αλλαγή Κατηγοριών στην Αρχική Σελίδα (Εκτός Πρόσφατων, Mega Menu & Carousel)

Οι ενότητες κατηγοριών της αρχικής σελίδας (`Nextcloud`, `openSUSE`, `Ubuntu`, `Fedora`, `ONLYOFFICE`, `Community`, `Conference`, `Tutorials`) ορίζονται πλέον καθαρά στο αρχείο δεδομένων [`data/homepage.yaml`](data/homepage.yaml):

```yaml
  - type: "category"
    slug: "opensuse"
    title: "OPENSUSE"
    layout: "grid3"
    limit: 3
```

- **`slug`**: Το slug της κατηγορίας/tag **με πεζά γράμματα και παύλες** αντί για κενά (π.χ. `"arch-linux"`, `"raspberry-pi"`, `"kde"`, `"gnu-health"`).
- **`title`**: Ο τίτλος που εμφανίζεται στο μπλε πλαίσιο αριστερά της μπάρας (π.χ. `"ARCH LINUX"`).
- **`limit`**: Πόσα άρθρα θα εμφανίζει η ενότητα.
- **`layout`**: Η διάταξη της ενότητας (`"featured-plus-list"`, `"grid3"`, `"grid2"`, `"stacked"`, `"horizontal-list"`).

**Παράδειγμα:** Για να αλλάξετε την ενότητα `FEDORA` σε `ARCH LINUX`, αλλάζετε το `slug: "fedora"` / `title: "FEDORA"` σε `slug: "arch-linux"` / `title: "ARCH LINUX"` στο `data/homepage.yaml`.

---

## 6. Δημοφιλείς Αναρτήσεις & Μετρητής Επισκέψεων (Cloudflare Worker)

Η 3η στήλη του Footer (**«Δημοφιλείς αναρτήσεις»**) λειτουργεί με δύο τρόπους:
1. **Χωρίς εξωτερικό server (fallback):** Εμφανίζει τα άρθρα που έχουν `popular: true` στο frontmatter τους.
2. **Με live μετρητή επισκέψεων (Cloudflare Worker + KV):**
   - Ακολουθήστε τις οδηγίες στο [`cloudflare-worker/README.md`](cloudflare-worker/README.md) για να ανεβάσετε το [`cloudflare-worker/worker.js`](cloudflare-worker/worker.js) στο δωρεάν πλάνο του Cloudflare.
   - Βάλτε το URL του Worker στο `hugo.toml`:
     ```toml
     [params]
       viewsEndpoint = "https://iblog-views.<το-subdomain-σας>.workers.dev"
     ```
   - Όταν αλλάξετε το repository σε `iosifidis.github.io`, **δεν χρειάζεται καμία αλλαγή** στον Cloudflare Worker.

---

## 7. Κάτω Μαύρη Μπάρα Footer (`[[menu.footer]]`)

Οι σύνδεσμοι τέρμα κάτω δεξιά στο footer (`Αρχική`, `My videos`, `Privacy policy`) ορίζονται στο `hugo.toml` κάτω από `[[menu.footer]]`:

```toml
  [[menu.footer]]
    name = "Αρχική"
    url = "/"
    weight = 1
  [[menu.footer]]
    name = "My videos"
    url = "/p/videos.html"
    weight = 2
  [[menu.footer]]
    name = "Privacy policy"
    url = "/p/privacypolicy.html"
    weight = 3
```

- **Προσθήκη νέου συνδέσμου:** Προσθέστε ένα νέο `[[menu.footer]]` block με `name`, `url` (π.χ. `/p/about.html` για σελίδα εντός του site ή `https://...` για εξωτερική σελίδα) και `weight` (τη σειρά εμφάνισης).
- **Αλλαγή συνδέσμου/ονόματος:** Αλλάξτε το `name` ή το `url` στο αντίστοιχο block.
- **Διαγραφή συνδέσμου:** Σβήστε ολόκληρο το `[[menu.footer]]` block που δεν θέλετε.

---

## 8. Σελίδα Communities (`/p/communities.html`)

Η σελίδα **Communities** εμφανίζει κάρτες σε πλέγμα 3 στηλών. Όλες οι κοινότητες και οι σύνδεσμοί τους βρίσκονται στο αρχείο [`content/pages/communities.md`](content/pages/communities.md) μέσα στο frontmatter (`communities:`):

```yaml
communities:
  - name: "GNOME"
    icon: "gnome"
    color: "#4a86cf"
    links:
      - label: "Αρχική Σελίδα"
        url: "https://www.gnome.org/"
        kind: "home"
```

- **Προσθήκη νέας κοινότητας:** Προσθέστε ένα νέο block `- name: "..."` με:
  - `icon`: ένα από τα `gnome`, `opensuse`, `fedora`, `ubuntu`, `nextcloud`, `gnuhealth`, `onlyoffice`, `raspberrypi`, `gdg` (ή `link` για γενικό εικονίδιο).
  - `color`: το χρώμα (hex) της επάνω γραμμής της κάρτας και του εικονιδίου.
  - `links`: λίστα με `label`, `url` και προαιρετικά `kind` (`home`, `forum`, `community`, `badge`, `translate`, `code`, `docs`, `event`, `travel`, `link`).
- **Αλλαγή ή διαγραφή συνδέσμου:** Επεξεργαστείτε ή σβήστε το αντίστοιχο `- label` / `url` / `kind` κάτω από την κοινότητα. Όλοι οι σύνδεσμοι ανοίγουν αυτόματα σε νέα καρτέλα.

---

## 9. Δεξιά Μπάρα (Sidebar Boxes / Widgets)

Τα πλαίσια («διαφημίσεις» / badges / widgets) στη δεξιά στήλη ορίζονται πλέον στο αρχείο δεδομένων [`data/sidebar.yaml`](data/sidebar.yaml) (χωρίς να αγγίζετε κώδικα του θέματος).

### Πώς προσθέτω νέο box:
Ανοίξτε το `data/sidebar.yaml` και προσθέστε ένα νέο block στη θέση που θέλετε:
- **Με εικόνα + σύνδεσμο:**
  ```yaml
  - type: "image"
    title: "ΤΙΤΛΟΣ ΤΟΥ BOX"
    url: "https://example.com"
    image: "/images/events/banner.png"
    alt: "Περιγραφή"
  ```
- **Με ελεύθερο HTML / embed κώδικα:**
  ```yaml
  - type: "html"
    title: "ΤΙΤΛΟΣ ΤΟΥ BOX"
    html: '<p>Οποιοσδήποτε HTML κώδικας</p>'
  ```

### Πώς αφαιρώ ή αλλάζω σειρά σε ένα box:
- **Αφαίρεση:** Διαγράψτε το αντίστοιχο `- type: ...` block από το `data/sidebar.yaml`.
- **Αλλαγή σειράς:** Μετακινήστε το block πιο πάνω ή πιο κάτω μέσα στο `data/sidebar.yaml`.

---

## 10. Κατηγορίες στο Sidebar (`ΚΑΤΗΓΟΡΙΕΣ`)

Το πλαίσιο **ΚΑΤΗΓΟΡΙΕΣ** στη δεξιά στήλη ρυθμίζεται στο `hugo.toml` κάτω από το `[params]`:

```toml
  sidebarCategoriesLimit = 15
  sidebarCategories = [
    "opensuse",
    "gnome",
    "ubuntu",
    "arch-linux",
    "nextcloud",
    "raspberry-pi",
    "owncloud",
    "fedora",
    "kde",
    "pclinuxos",
    "tutorial",
    "onlyoffice",
    "gnu-health",
    "linux-mint",
    "banana-pi"
  ]
```

- **Αλλαγή πλήθους εμφανιζόμενων κατηγοριών:** Αλλάξτε το `sidebarCategoriesLimit` (π.χ. από `15` σε `10` ή `20`).
- **Καρφωτές κατηγορίες (μόνο όσες θέλετε):** Βάλτε τα slugs τους (με πεζά γράμματα και παύλες, π.χ. `"arch-linux"`, `"gnu-health"`) μέσα στη λίστα `sidebarCategories`. Εμφανίζονται με τη σειρά που τα γράφετε, μαζί με τον ακριβή αριθμό άρθρων τους.
- **Αυτόματη εμφάνιση των δημοφιλέστερων:** Αν αφήσετε τη λίστα κενή (`sidebarCategories = []`), εμφανίζονται αυτόματα οι `sidebarCategoriesLimit` κατηγορίες με τα περισσότερα άρθρα.

---

## 11. My Projects στο Sidebar (`[[params.projects]]`)

Τα projects στη δεξιά στήλη εμφανίζονται ως κουμπιά-καρτέλες και ορίζονται στο `hugo.toml` κάτω από `[[params.projects]]`:

```toml
  [[params.projects]]
    name = "LibreHub"
    url = "https://librehub.gr"
    icon = "community"
```

- **Προσθήκη νέου project:** Προσθέστε ένα νέο `[[params.projects]]` block με `name`, `url` και προαιρετικά `icon` (`community`, `badge`, `code`, `docs`, `opensuse`, `onlyoffice`, `gnome`, `fedora`, `ubuntu`, `nextcloud`, `gnuhealth`, `raspberrypi`, `gdg`, `link`).
- **Αλλαγή ονόματος ή συνδέσμου:** Επεξεργαστείτε το `name` ή το `url` στο αντίστοιχο block.
- **Διαγραφή project:** Σβήστε ολόκληρο το `[[params.projects]]` block.
- **Αλλαγή σειράς:** Μετακινήστε το block πιο πάνω ή πιο κάτω μέσα στο `hugo.toml`.

---

## 12. Οδηγός Συγγραφής Άρθρων & Ειδικές Περιπτώσεις

### 12.1 Δημιουργία νέου άρθρου
Δημιουργήστε ένα αρχείο Markdown στον φάκελο `content/posts/` με όνομα `YYYY-MM-DD-titlos-arthrou.md` (π.χ. `2026-11-29-odigos-opensuse.md`):

```yaml
---
title: "Τίτλος του άρθρου"
date: 2026-11-29T12:00:00+02:00
slug: "odigos-opensuse"
categories:
  - "openSUSE"
  - "tutorial"
featured_image: "/images/opensuse/banner.webp"
author: "Efstathios Iosifidis"
---

Κείμενο του άρθρου εδώ...
```

- Αν θέλετε να ετοιμάσετε ένα άρθρο χωρίς να δημοσιευτεί ακόμα, προσθέστε `draft: true` στο frontmatter (ή αποθηκεύστε το στον φάκελο `drafts/`). Όταν είστε έτοιμοι να το δημοσιεύσετε, σβήστε το `draft: true` και μετακινήστε το από τον φάκελο `drafts/` στο `content/posts/`.
- Αποθηκεύετε τις εικόνες στον αντίστοιχο υποφάκελο του `static/images/` (π.χ. `static/images/opensuse/`) και τις καλείτε με `/images/...`.

### 12.2 Κώδικας & εντολές τερματικού σε μαύρο box
Για ολόκληρο block κώδικα ή εντολές τερματικού, βάλτε τρία backticks (` ``` `) πριν και μετά (προαιρετικά με τη γλώσσα, π.χ. `bash`, `yaml`, `python`):

````markdown
```bash
sudo zypper refresh
sudo zypper dup
```
````

Το θέμα το εμφανίζει αυτόματα σε μαύρο πλαίσιο με κουμπί **Copy** κάτω δεξιά.
Για μικρή εντολή μέσα σε πρόταση (inline), βάλτε μονά backticks: `` `sudo zypper dup` ``.

### 12.3 Σύνδεσμοι (Links) σε νέα καρτέλα
- **Εξωτερικοί σύνδεσμοι (`http://` ή `https://`):** Γράψτε κανονικό Markdown σύνδεσμο:
  ```markdown
  [Επίσημη σελίδα openSUSE](https://www.opensuse.org/)
  ```
  Ανοίγουν **αυτόματα σε νέα καρτέλα** (`target="_blank" rel="noopener noreferrer"`).
- **Εσωτερικοί σύνδεσμοι (σε άλλο άρθρο ή σελίδα του site):** Γράψτε σχετική διαδρομή (π.χ. `[Communities](/p/communities.html)`), η οποία ανοίγει στην ίδια καρτέλα και παίρνει αυτόματα το σωστό prefix.
- Αν θέλετε εξαιρετικά ένα εσωτερικό link να ανοίξει σε νέα καρτέλα, χρησιμοποιήστε HTML:
  ```html
  <a href="/iblog/p/communities.html" target="_blank" rel="noopener noreferrer">Communities</a>
  ```

### 12.4 Εισαγωγή εικόνας & αλλαγή μεγέθους (π.χ. `width=50%`)
1. **Φάκελος αποθήκευσης:** Βάλτε την εικόνα στον αντίστοιχο υποφάκελο μέσα στο `static/images/` (π.χ. `static/images/opensuse/`, `static/images/nextcloud/`, `static/images/fedora/`, `static/images/misc/`).
2. **Δήλωση στο `.md` αρχείο:**
   - Κανονικό μέγεθος:
     ```markdown
     ![Περιγραφή εικόνας](/images/opensuse/screenshot.png)
     ```
   - Μικρότερο μέγεθος (π.χ. `50%` ή `400px`) με shortcode:
     ```markdown
     {{</* img src="/images/opensuse/screenshot.png" alt="Περιγραφή εικόνας" width="50%" */>}}
     ```
     *(Υποστηρίζεται επίσης και το `![Περιγραφή](/images/opensuse/screenshot.png "width=50%")`.)*

### 12.5 Εισαγωγή βίντεο YouTube & Embedded κώδικα
Επειδή το `unsafe = true` είναι ενεργό στο `hugo.toml`, μπορείτε να επικολλάτε **απευθείας** οποιονδήποτε embed κώδικα HTML (`<iframe>`, `<script>`, φόρμες, CodePen, PeerTube κ.λπ.) μέσα στο `.md` αρχείο (αφήνοντας μια κενή γραμμή πριν και μετά):

- **Παράδειγμα YouTube** (από YouTube: *Κοινοποίηση / Share → Ενσωμάτωση / Embed*):
  ```html
  <iframe width="560" height="315" src="https://www.youtube.com/embed/VIDEO_ID" title="YouTube video player" frameborder="0" allowfullscreen></iframe>
  ```
- Οποιοσδήποτε άλλος embedded κώδικας μπαίνει με τον ίδιο ακριβώς τρόπο αυτούσιος μέσα στο κείμενο του `.md`.

### 12.6 Άλλα χρήσιμα για τη συγγραφή
- **Παραθέσεις / Σημειώσεις:** Ξεκινήστε τη γραμμή με `> Σημείωση...` για να εμφανιστεί με μπλε κάθετη γραμμή αριστερά.
- **Κατηγορίες:** Χρησιμοποιείτε τα σταθερά ονόματα (π.χ. `openSUSE`, `Arch Linux`, `Raspberry Pi`, `Nextcloud`, `Fedora`, `Ubuntu`, `ONLYOFFICE`, `GNU Health`) ώστε τα άρθρα να ομαδοποιούνται σωστά στις ενότητες και στο Sidebar.

---

## 13. Δημιουργία Νέας Σελίδας (`content/pages/`)

Οι στατικές σελίδες (όπως `Communities`, `Τα Βίντεό Μου`, `Privacy Policy`) δεν εμφανίζονται στη ροή των άρθρων, αλλά έχουν δικό τους σύνδεσμο.

1. Δημιουργήστε ένα αρχείο Markdown στον φάκελο `content/pages/` (π.χ. `content/pages/about.md`):
   ```yaml
   ---
   title: "Σχετικά με εμένα"
   date: 2026-11-29T12:00:00+02:00
   url: "/p/about.html"
   ---

   Γράψτε εδώ το περιεχόμενο της σελίδας (ισχύουν οι ίδιοι κανόνες Markdown, εικόνες, κώδικας, embeds όπως και στα άρθρα).
   ```
2. Για να εμφανιστεί η σελίδα στο μενού, προσθέστε το link `url = "/p/about.html"` σε όποια μπάρα θέλετε στο `hugo.toml`:
   - Στην **επάνω μπλε μπάρα** (`[[menu.topbar]]` — βλ. Ενότητα 1.1)
   - Στη **μαύρη μπάρα μενού** (`[[menu.main]]` — βλ. Ενότητα 3.2)
   - Στην **κάτω μαύρη μπάρα footer** (`[[menu.footer]]` — βλ. Ενότητα 7)

---

## 14. Analytics (Cloudflare Web Analytics + GA4 με GDPR) & Search Console

### 14.1 Cloudflare Web Analytics (χωρίς cookies, πάντα ενεργό)
1. Στο Cloudflare Dashboard → **Analytics & Logs → Web Analytics**, προσθέστε το site σας και αντιγράψτε το **Site Token**.
2. Βάλτε το στο `hugo.toml`:
   ```toml
   [params]
     cloudflareAnalyticsToken = "ΤΟ_TOKEN_ΣΑΣ"
   ```

### 14.2 Google Analytics 4 (GA4 — με banner συγκατάθεσης GDPR)
1. Στο [Google Analytics](https://analytics.google.com/), πηγαίνετε **Διαχειριστής (Admin) → Ρυθμίσεις ιδιοκτησίας → Συλλογή και τροποποίηση δεδομένων → Ροές δεδομένων (Data streams)**.
2. Πατήστε πάνω στη ροή **Ιστός (Web)** του site σας (ή πατήστε **Προσθήκη ροής → Ιστός** για να φτιάξετε νέα) και αντιγράψτε πάνω δεξιά το **Αναγνωριστικό μέτρησης (Measurement ID)** (`G-XXXXXXXXXX`).
3. Βάλτε το στο `hugo.toml` κάτω από `[params]`:
   ```toml
   [params]
     googleAnalyticsId = "G-ZQCHRLB4MJ"
   ```
4. Όταν συμπληρωθεί, εμφανίζεται διακριτικό banner συγκατάθεσης στο κάτω μέρος της σελίδας. Το GA4 φορτώνεται **μόνο** αν ο επισκέπτης πατήσει «Αποδοχή» (ενώ το Cloudflare Web Analytics της ενότητας 14.1 δουλεύει πάντα χωρίς cookies).

### 14.3 Google Search Console
1. Στο [Google Search Console](https://search.google.com/search-console), πατήστε **Add property → URL prefix** (π.χ. `https://iosifidis.github.io/` ή `https://iosifidis.gr/`).
2. Για την επιβεβαίωση ιδιοκτησίας έχετε δύο τρόπους:
   - **Τρόπος Α (HTML file — προτεινόμενος αν έχετε ήδη το αρχείο):** Κατεβάστε το αρχείο `googleXXXXXXXX.html` από το Search Console και βάλτε το στον φάκελο `static/` (π.χ. [`static/google6c43159f28ddb358.html`](static/google6c43159f28ddb358.html)). Θα σερβίρεται αυτόματα στη ρίζα του site.
   - **Τρόπος Β (HTML tag):** Επιλέξτε **HTML tag** (`<meta name="google-site-verification" content="ΚΩΔΙΚΟΣ" />`), αντιγράψτε **μόνο** τον κωδικό μέσα στο `content="..."` και βάλτε τον στο `hugo.toml`:
     ```toml
     [params]
       googleSiteVerification = "ΚΩΔΙΚΟΣ"
     ```
3. Αφού γίνει deploy, πατήστε **Verify** στο Search Console.
4. **Υποβολή Sitemap:** Στο μενού **Sitemaps** του Search Console, προσθέστε **`sitemap.xml`** (το Google Search Console δέχεται μόνο XML sitemap, όχι `.html`). Το Hugo παράγει αυτόματα το `sitemap.xml` (χωρίς `noindex` σελίδες), το [`robots.txt`](themes/iblog/layouts/robots.txt) το δηλώνει αυτόματα, ενώ υπάρχει και ανθρώπινα αναγνώσιμος χάρτης στο `/sitemap.html`.
5. *(Όταν μετονομάσετε το repo σε `iosifidis.github.io`, απλώς προσθέστε το νέο URL property `https://iosifidis.github.io/` στο Search Console και υποβάλετε ξανά `sitemap.xml`.)*












