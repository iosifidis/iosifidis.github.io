---
title: "Nextcloud hub με Docker & Caddy. Πλήρης οδηγός High Performance Self-Hosted Cloud με Backups"
date: 2026-02-23T15:40:00.004Z
lastmod: 2026-02-23T15:40:52.575Z
draft: true
slug: "nextcloud-docker-caddy"
categories:
  - "nextcloud"
  - "docker"
  - "High Performance"
  - "digital sovereignty"
  - "data privacy"
  - "Caddy"
  - "Kopia"
  - "self-hosted"
  - "προσωπικό cloud"
featured_image: "PLACEHOLDER_IMAGE_NEXTCLOUD_HERO"
author: "Efstathios Iosifidis"
---

Αποκτήστε πλήρη digital sovereignty και data privacy. Στήστε το δικό σας Nextcloud hub με Docker Compose, αυτόματο HTTPS μέσω Caddy και αξιόπιστα κρυπτογραφημένα backups με Kopia — βήμα προς βήμα.

⏱ ~30 λεπτά εγκατάστασης 🐳 Docker Compose 🔒 HTTPS αυτόματο 💾 Kopia Backups  ![Nextcloud Docker High Performance Installation Overview — self-hosted cloud με Docker και Caddy](PLACEHOLDER_IMAGE_NEXTCLOUD_HERO) Επισκόπηση της αρχιτεκτονικής: Nextcloud, Docker Compose, Caddy και Kopia σε ένα ενιαίο high performance stack.

## Γιατί να επιλέξετε Self-Hosted Nextcloud;

Οι εμπορικές υπηρεσίες cloud — Google Drive, Dropbox, OneDrive — προσφέρουν άνεση, αλλά έρχονται με ένα βαρύ τίμημα: τα δεδομένα σας αποθηκεύονται σε υποδομές τρίτων, υπόκεινται σε εταιρικές πολιτικές που αλλάζουν και ενδέχεται να αναλύονται για διαφημιστικούς σκοπούς. Αν εκτιμάτε την **data privacy** και θέλετε πλήρη **digital sovereignty** — δηλαδή ο μόνος που έχει πρόσβαση στα αρχεία σας να είστε εσείς — το **Nextcloud** είναι η απάντηση.

Το Nextcloud είναι μια ανοιχτού κώδικα πλατφόρμα που εκτελείται στον δικό σας server. Σε αυτόν τον οδηγό θα εγκαταστήσουμε ένα πλήρες, **high performance** Nextcloud stack χρησιμοποιώντας **Docker** Compose, θα το ασφαλίσουμε με αυτόματο HTTPS μέσω **Caddy** , θα βελτιστοποιήσουμε τις κλήσεις με το Nextcloud Talk High Performance Backend και τέλος θα προστατεύσουμε τα δεδομένα με αυτοματοποιημένα backups μέσω **Kopia**.

Ο οδηγός απευθύνεται σε χρήστες με βασική γνώση Linux και Docker. Αν γνωρίζετε πώς να ανοίξετε ένα τερματικό και να εκτελείτε εντολές, μπορείτε να ακολουθήσετε κάθε βήμα.

## Η Αρχιτεκτονική του Stack: Τι θα Εγκαταστήσουμε

Πριν ξεκινήσουμε, ας κατανοήσουμε τα εξαρτήματα που θα αποτελέσουν το ολοκληρωμένο μας σύστημα. Κάθε υπηρεσία εκτελείται σε ξεχωριστό Docker container, εξασφαλίζοντας απομόνωση, ευκολία ενημερώσεων και αξιοπιστία:

![Διάγραμμα αρχιτεκτονικής Docker Compose Nextcloud — Caddy, PostgreSQL, Redis, Kopia](PLACEHOLDER_IMAGE_ARCHITECTURE_DIAGRAM) Διάγραμμα: Τα Docker containers και ο τρόπος αλληλεπίδρασής τους. Υπηρεσία | Ρόλος  
---|---  
Nextcloud FPM | Ο πυρήνας της εφαρμογής, βελτιστοποιημένος για high performance.  
PostgreSQL 16 | Αξιόπιστη σχεσιακή βάση δεδομένων για μεταδεδομένα και ρυθμίσεις.  
Redis 7 | Caching και file locking — βελτιώνει δραματικά την ταχύτητα απόκρισης.  
Caddy | Web server και reverse proxy με αυτόματο HTTPS μέσω Let's Encrypt.  
Talk HPB | High Performance Backend για βιντεοκλήσεις και συνομιλίες Nextcloud Talk.  
Kopia | Κρυπτογραφημένα, αυτοματοποιημένα backups τοπικά και σε απομακρυσμένο server.  
  
Όλα τα δεδομένα αποθηκεύονται στον κατάλογο `/data` του server σας, ώστε να έχετε πλήρη εποπτεία και να διευκολύνετε τα backups.

## Βήμα 1: Εγκατάσταση του Βασικού Nextcloud Stack

Ξεκινάμε δημιουργώντας τη δομή καταλόγων και ορίζοντας τις υπηρεσίες μέσω Docker Compose.

### 1.1 Προετοιμασία Καταλόγων

Δημιουργήστε την παρακάτω δομή φακέλων. Προτείνουμε το `/data` ως βασικό σημείο προσάρτησης, καθώς διευκολύνει τη διαχείριση backup και την οργάνωση δεδομένων:
    
    
    /data/
    ├── nextcloud/
    │   ├── app/           ← Κώδικας εφαρμογής Nextcloud
    │   ├── nc_data/       ← Αρχεία χρηστών
    │   ├── db/            ← Δεδομένα PostgreSQL
    │   └── docker-compose.yml

### 1.2 Αρχείο Docker Compose για το Nextcloud

Δημιουργήστε το αρχείο [`/data/nextcloud/docker-compose.yml`](<URL_NEXTCLOUD_DOCKER_COMPOSE>). Αντικαταστήστε το `your_db_password` με έναν ισχυρό κωδικό που θα δημιουργήσετε, και το `cloud.example.gr` με το δικό σας domain. Το αρχείο ορίζει τέσσερις υπηρεσίες: **Nextcloud FPM** , **PostgreSQL** , **Redis** και ένα **nginx** sidecar που εξυπηρετεί τα στατικά αρχεία στον Caddy.

Επίσης, βεβαιωθείτε ότι αναφέρεστε σε ένα external Docker network με όνομα `web`, το οποίο θα δημιουργήσουμε αμέσως παρακάτω.

### 1.3 Δημιουργία Κοινού Docker Network

Για να επικοινωνούν τα containers μεταξύ τους (π.χ. Caddy με Nextcloud), χρειάζεστε ένα κοινό εξωτερικό δίκτυο. Εκτελέστε:
    
    
```bash
docker network create web
```

### 1.4 Εκκίνηση και Ρύθμιση Δικαιωμάτων

Πλοηγηθείτε στον φάκελο `/data/nextcloud` και εκκινήστε το stack:
    
    
    cd /data/nextcloud

```bash
docker compose up -d
```

Στη συνέχεια, ρυθμίστε τα απαραίτητα δικαιώματα στους φακέλους — το Nextcloud FPM εκτελείται ως χρήστης `82` και το PostgreSQL ως χρήστης `70`:
    
    
```bash
sudo chown -R 82:82 /data/nextcloud/app /data/nextcloud/nc_data
sudo chown -R 70:70 /data/nextcloud/db
sudo chmod 700 /data/nextcloud/db
```

**⚠ Σημαντικό:** Κατά την πρώτη εγκατάσταση μέσω browser, στο πεδίο «Φάκελος δεδομένων», εισάγετε `/var/www/data` (η διαδρομή εντός του container, όχι του host). 

[→ Πλήρης Οδηγός Nextcloud](<URL_NEXTCLOUD_FULL_GUIDE>)

## Βήμα 2: Ασφαλής Πρόσβαση με Caddy Reverse Proxy & Αυτόματο HTTPS

Ο **Caddy** είναι ένας σύγχρονος web server που διακρίνεται για την ικανότητά του να αποκτά και να ανανεώνει αυτόματα SSL/TLS πιστοποιητικά από το **Let's Encrypt** — χωρίς καμία χειροκίνητη ρύθμιση. Αυτό σημαίνει ότι το Nextcloud σας θα είναι πάντα προσβάσιμο μέσω κρυπτογραφημένης σύνδεσης HTTPS, ενισχύοντας την **data privacy** σας.

![Caddy reverse proxy αυτόματο HTTPS Let's Encrypt για Nextcloud Docker](PLACEHOLDER_IMAGE_CADDY_HTTPS) Ο Caddy διαχειρίζεται αυτόματα τα SSL πιστοποιητικά μέσω Let's Encrypt.

### 2.1 Προετοιμασία Φακέλου και Docker Compose

Δημιουργήστε τον φάκελο `/data/caddy` και μέσα σε αυτόν το αρχείο [`docker-compose.yml`](<URL_CADDY_DOCKER_COMPOSE>). Το container του Caddy πρέπει να συνδέεται στο external network `web` ώστε να «βλέπει» τα άλλα services.

### 2.2 Ρύθμιση του Caddyfile

Δημιουργήστε το αρχείο [`/data/caddy/Caddyfile`](<URL_CADDYFILE>). Αντικαταστήστε το `cloud.example.gr` με το δικό σας domain. Το Caddyfile λειτουργεί ως ο «χάρτης» του traffic: κάθε αίτημα που φτάνει στο domain σας προωθείται στο κατάλληλο Docker container. Ο Caddy χειρίζεται επίσης τις απαραίτητες κεφαλίδες HTTP που χρειάζεται το Nextcloud (π.χ. `Strict-Transport-Security`).

### 2.3 Εκκίνηση του Caddy
    
    
    cd /data/caddy

```bash
docker compose up -d
```

Μετά από λίγα δευτερόλεπτα, το Nextcloud σας θα είναι προσβάσιμο στο `https://cloud.example.gr` με έγκυρο πιστοποιητικό SSL.

[→ Πλήρης Οδηγός Caddy](<URL_CADDY_FULL_GUIDE>)

## Βήμα 3: High Performance Βιντεοκλήσεις με Nextcloud Talk HPB

Το ενσωματωμένο Nextcloud Talk λειτουργεί εντός ορίων για μικρές ομάδες, αλλά για σταθερές και ποιοτικές βιντεοκλήσεις σε μεγαλύτερο αριθμό συμμετεχόντων χρειάζεστε το **High Performance Backend (HPB)**. Αυτό είναι ένα ξεχωριστό component που αναλαμβάνει τη διαχείριση του signaling και του TURN traffic.

### 3.1 Δημιουργία Ισχυρών Secrets

Το HPB χρειάζεται τρεις μοναδικούς ισχυρούς κωδικούς (secrets). Δημιουργήστε τους εκτελώντας την παρακάτω εντολή τρεις φορές και κρατώντας τις εξόδους:
    
    
    openssl rand -hex 32

### 3.2 Docker Compose για το Talk HPB

Προσθέστε την υπηρεσία HPB στο αρχείο [`/data/nextcloud-talk/docker-compose.yml`](<URL_TALK_HPB_DOCKER_COMPOSE>). Εισάγετε τα τρία secrets που δημιουργήσατε στα αντίστοιχα πεδία και ορίστε το domain σας.

### 3.3 Firewall και Ρύθμιση Nextcloud UI

Βεβαιωθείτε ότι η πόρτα **3478 (TCP και UDP)** είναι ανοιχτή στο firewall του server σας — αυτή χρησιμοποιείται για το TURN/STUN traffic. Στη συνέχεια, ως διαχειριστής Nextcloud, μεταβείτε στις `Ρυθμίσεις → Talk` και συμπληρώστε:

  * **STUN server:** `cloud.example.gr:3478`
  * **TURN server:** `turn:cloud.example.gr:3478` με το αντίστοιχο secret
  * **Signaling server:** `https://cloud.example.gr/standalone-signaling/` με το signaling secret

[→ Πλήρης Οδηγός Nextcloud Talk HPB](<URL_TALK_HPB_FULL_GUIDE>)

## Βήμα 4: Αυτόματα Κρυπτογραφημένα Backups με Kopia

Ένα self-hosted cloud χωρίς αξιόπιστα backups είναι ένας μόνιμος κίνδυνος. Το **Kopia** είναι μια σύγχρονη λύση backup που υποστηρίζει κρυπτογράφηση, deduplication (αποφυγή αποθήκευσης πανομοιότυπων δεδομένων), και αυτοματοποιημένα schedules. Θα ρυθμίσουμε backups τόσο τοπικά όσο και σε απομακρυσμένο SFTP server, εγγυώμενοι την **digital sovereignty** και την ασφάλεια των δεδομένων σας.

![Kopia UI dashboard — κρυπτογραφημένα backups για Nextcloud Docker self-hosted](PLACEHOLDER_IMAGE_KOPIA_DASHBOARD) Το γραφικό περιβάλλον του Kopia παρέχει εποπτεία όλων των snapshots και schedules.

### 4.1 Δομή Φακέλων και Δικαιώματα

Δημιουργήστε τους φακέλους του Kopia και ρυθμίστε τα δικαιώματα πρόσβασης ώστε το container να μπορεί να διαβάζει τα δεδομένα του Nextcloud:
    
    
```bash
sudo chmod -R o+rx /data/nextcloud/nc_data
sudo chmod -R o+rx /data/nextcloud/app/config
sudo chmod -R o+rx /data/backups/databases
sudo chmod o+r /data/backups/databases/nextcloud_db.sql
```

### 4.2 Αυτόματο Dump Βάσης Δεδομένων (Cron Job)

Προσθέστε το παρακάτω cron job στο host σας (εκτελέστε `crontab -e`) για καθημερινή εξαγωγή της βάσης δεδομένων λίγο πριν ξεκινήσει το backup:
    
    
    50 2 * * * docker exec nextcloud_db pg_dumpall -U nextcloud > /data/backups/databases/nextcloud_db.sql

### 4.3 Docker Compose για το Kopia

Ανατρέξτε στο αρχείο [`/data/kopia/docker-compose.yml`](<URL_KOPIA_DOCKER_COMPOSE>) και συμπληρώστε τους δικούς σας κωδικούς και διαδρομές. Το Kopia container προσαρτά τους φακέλους δεδομένων ως read-only και εκθέτει το γραφικό του περιβάλλον μέσω web browser (προσβάσιμο μέσω Caddy).

### 4.4 Ρύθμιση μέσω Kopia UI: Τοπικό και Απομακρυσμένο Repository

Μετά την εκκίνηση, επισκεφθείτε το Kopia UI (π.χ. `https://kopia.cloud.example.gr`) και ακολουθήστε τα βήματα:

  1. Συνδεθείτε με το **τοπικό repository** (`/repository`) χρησιμοποιώντας τον master password σας.
  2. Δημιουργήστε **Snapshot Sources** για τους φακέλους: αρχεία χρηστών, config Nextcloud, και database dumps.
  3. Ρυθμίστε **Retention Policy** τύπου GFS (Grandfather-Father-Son) για διατήρηση ιστορικού backups.
  4. Ορίστε **Scheduling** στις 03:00 για καθημερινό τοπικό backup.
  5. Για το **απομακρυσμένο backup μέσω SFTP** , εκτελέστε από το τερματικό του container: 
         
```bash
docker exec -it kopia /bin/sh
```

         kopia repository connect sftp \
           --host=sftp.example.com \
           --port=22 \
           --username=sftpuser \
           --path=/srv/backups/cloud \
           --key-file=/app/.ssh/id_ed25519 \
           --known-hosts-file=/app/.ssh/known_hosts \
           --password=your_remote_master_password

  6. Δημιουργήστε τα ίδια Snapshot Sources για το απομακρυσμένο repository, με scheduling στις 04:00.

**✔ Βέλτιστη Πρακτική (3-2-1 Rule):** Διατηρείτε τουλάχιστον 3 αντίγραφα, σε 2 διαφορετικά μέσα, εκ των οποίων 1 εκτός τοποθεσίας. Η παραπάνω ρύθμιση υλοποιεί ακριβώς αυτόν τον κανόνα. 

[→ Πλήρης Οδηγός Kopia Backups](<URL_KOPIA_FULL_GUIDE>)

## Συμπέρασμα: Η Ψηφιακή σας Κυριαρχία Είναι Πλέον Πραγματικότητα

![Nextcloud dashboard μετά επιτυχή εγκατάσταση Docker Caddy Kopia — digital sovereignty](PLACEHOLDER_IMAGE_NEXTCLOUD_DASHBOARD) Το Nextcloud dashboard σας είναι πλέον έτοιμο — ένα ολοκληρωμένο, ιδιωτικό cloud υπό τον πλήρη έλεγχό σας.

Συγχαρητήρια! Έχετε στήσει ένα πλήρως λειτουργικό **high performance Nextcloud** stack με:

  * Απόδοση και αξιοπιστία μέσω **Docker Compose** , PostgreSQL και Redis
  * Αυτόματη κρυπτογράφηση μεταφοράς με **Caddy** και Let's Encrypt
  * Ποιοτικές βιντεοκλήσεις με το **Nextcloud Talk High Performance Backend**
  * Πλήρη προστασία δεδομένων με κρυπτογραφημένα backups τοπικά και απομακρυσμένα μέσω **Kopia**

Έχετε αποκτήσει πλήρη **digital sovereignty** : τα email σας, τα αρχεία σας, τα ημερολόγια και οι επαφές σας — όλα αποθηκεύονται σε υποδομή που ελέγχετε μόνο εσείς. Η **data privacy** δεν είναι πλέον υπόσχεση μιας εταιρείας, αλλά τεχνική πραγματικότητα.

### Οι Αναλυτικοί Οδηγοί του Stack

[📦 Nextcloud](<URL_NEXTCLOUD_FULL_GUIDE>) [🔒 Caddy](<URL_CADDY_FULL_GUIDE>) [🎥 Talk HPB](<URL_TALK_HPB_FULL_GUIDE>) [💾 Kopia Backups](<URL_KOPIA_FULL_GUIDE>)
