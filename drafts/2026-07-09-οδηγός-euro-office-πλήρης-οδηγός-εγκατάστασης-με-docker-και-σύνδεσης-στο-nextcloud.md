---
title: "Οδηγός Euro-Office: Πλήρης οδηγός εγκατάστασης με Docker και σύνδεσης στο Nextcloud"
date: 2026-07-09T12:17:42.569Z
lastmod: 2026-09-13T08:09:50.709Z
draft: true
slug: "οδηγός-euro-office-πλήρης-οδηγός-εγκατάστασης-με-docker-και-σύνδεσης-στο-nextcloud"
categories:
  - "euro-office"
  - "nextcloud"
  - "office"
  - "docker"
author: "Efstathios Iosifidis"
---

Αναζητάτε μια κυρίαρχη, ανοιχτού κώδικα (FOSS) εναλλακτική λύση για την online επεξεργασία των εγγράφων σας; Ο πλήρης αυτός οδηγός τεκμηρίωσης σας καθοδηγεί βήμα-βήμα στην εγκατάσταση του ολοκαίνουριου **Euro-Office Document Server** μέσω Docker και στην απρόσκοπτη ενσωμάτωσή του στο **Nextcloud Hub 26 Spring**. 

### Πίνακας Περιεχομένων

  * 1\. Τι είναι το Euro-Office; (Για τελικούς χρήστες)
  * 2\. Αρχιτεκτονική και Προαπαιτούμενα Συστήματος
  * 3\. Εγκατάσταση του Euro-Office Document Server μέσω Docker
  * 4\. Ρύθμιση Reverse Proxy και HTTPS
  * 5\. Σύνδεση και Παραμετροποίηση στο Nextcloud
  * 6\. Οδηγός Χρήσης και Βέλτιστες Πρακτικές Συνεργασίας
  * 7\. Αναλυτικό Troubleshooting (JWT, Reachability, Πιστοποιητικά)

* * *

## 1\. Τι είναι το Euro-Office;

Το Euro-Office αποτελεί μια νέα, ισχυρή σουίτα γραφείου βασισμένη στο web, η οποία δημιουργήθηκε από μια ευρωπαϊκή κοινοπραξία εταιρειών με γνώμονα την **ψηφιακή κυριαρχία** και την προστασία των δεδομένων. Σε αντίθεση με τις παραδοσιακές εφαρμογές (όπως το LibreOffice ή το Microsoft Office), το Euro-Office δεν είναι ένα απλό αυτόνομο πρόγραμμα που εγκαθίσταται στον υπολογιστή σας. Είναι ένας **document server** που εκτελείται στο παρασκήνιο και «κουμπώνει» απευθείας στην πλατφόρμα αποθήκευσης της επιλογής σας, όπως το Nextcloud. 

Για τον τελικό χρήστη, η εμπειρία είναι εξαιρετικά απλή και οικεία. Δεν χρειάζεται να ανοίξετε ξεχωριστή εφαρμογή. Μέσα από το περιβάλλον του Nextcloud, κάνετε απλώς κλικ σε ένα αρχείο Word (.docx), Excel (.xlsx) ή PowerPoint (.pptx) και αυτό ανοίγει αμέσως σε μια νέα καρτέλα του προγράμματος περιήγησής σας, επιτρέποντάς σας να το επεξεργαστείτε μόνοι σας ή σε πραγματικό χρόνο με τους συνεργάτες σας. 

> **Σημείωση:** Το Euro-Office προσφέρει κορυφαία συμβατότητα με τα αρχεία μορφής Microsoft Office, παρέχοντας high-fidelity rendering, ενώ η συμβατότητά του με αρχεία ODF (.odt, .ods) είναι προς το παρόν περιορισμένη σε σχέση με λύσεις όπως το Collabora Online. 

* * *

## 2\. Αρχιτεκτονική και Προαπαιτούμενα συστήματος

Για τους διαχειριστές συστημάτων, το Euro-Office είναι ένα κατανεμημένο σύστημα που αποτελείται από ανεξάρτητα microservices, τα οποία περιλαμβάνουν υπηρεσίες μετατροπής εγγράφων (ds-converter), διαχείρισης συνεδριών (ds-docservice) και συλλογής μετρικών. 

**Ελάχιστες απαιτήσεις για τον Document Server:**

  * **Αρχιτεκτονική:** amd64 ή arm64.
  * **Μνήμη RAM:** 4 GB κατώτατο όριο (8 GB προτείνεται για παραγωγικά περιβάλλοντα πολλών χρηστών).
  * **Αποθηκευτικός χώρος:** Τουλάχιστον 5 GB ελεύθερος χώρος για το Docker image (10 GB για package-based εγκαταστάσεις).
  * **Έκδοση Docker:** Docker Engine έκδοση 20.10 ή μεταγενέστερη.
  * **Έκδοση Nextcloud:** Nextcloud Hub 26 Spring (Nextcloud έκδοση 34 ή νεότερη).

* * *

## 3\. Εγκατάσταση του Euro-Office Document Server μέσω Docker

Ο ταχύτερος και ασφαλέστερος τρόπος για να αναπτύξετε τον διακομιστή είναι η χρήση του επίσημου Docker image που φιλοξενείται στο GitHub Container Registry (GHCR). 

### Βήμα 3.1: Παραγωγή κλειδιού ασφαλείας JWT

Το Euro-Office απαιτεί **υποχρεωτικά** ένα κλειδί JWT 32 χαρακτήρων για την ασφαλή ταυτοποίηση των αιτημάτων μεταξύ Nextcloud και Document Server. Αν δεν οριστεί σωστά, ο διακομιστής θα αποτύχει να εκκινήσει. Παράγετε το κλειδί εκτελώντας στο τερματικό του host: 
    
    
    openssl rand -hex 32

_Κρατήστε αυτό το κλειδί, καθώς θα το χρειαστούμε τόσο στην εκκίνηση του container όσο και στις ρυθμίσεις του Nextcloud._

### Βήμα 3.2: Εκκίνηση του Production Container

Για ένα περιβάλλον παραγωγής, είναι απαραίτητο να χρησιμοποιήσουμε **persistent volumes** ώστε οι ρυθμίσεις και τα logs να επιβιώνουν από τυχόν αναβαθμίσεις του container, καθώς και να περιορίσουμε το binding στην τοπική διεύθυνση (127.0.0.1) για λόγους ασφαλείας. 

Εκτελέστε την ακόλουθη εντολή, αντικαθιστώντας το `your-generated-secret-here` με το κλειδί που παράξατε στο Βήμα 3.1:
    
    
```bash
docker run -d \
```

      --name euro-office \
      --restart=unless-stopped \
      -p 127.0.0.1:8890:80 \
      -e JWT_ENABLED=true \
      -e JWT_SECRET=your-generated-secret-here \
      -v /srv/euro-office/data:/var/lib/euro-office/documentserver \
      -v /srv/euro-office/logs:/var/log/euro-office/documentserver \
      -v /srv/euro-office/config:/etc/euro-office/documentserver \
      ghcr.io/euro-office/documentserver:9.3.1

### Βήμα 3.2: Εναλλακτική εκκίνηση με Docker Compose (Προτεινόμενο)

Για ευκολότερη διαχείριση, updates και κεντρικό έλεγχο των υπηρεσιών σας, η μετατροπή της εντολής `docker run` σε αρχείο `docker-compose.yml` είναι η βέλτιστη SysAdmin πρακτική. 

Δημιουργήστε ένα αρχείο με όνομα `docker-compose.yml` στον κεντρικό κατάλογο του project σας:
    
    
    version: '3.8'
    
    services:
      euro-office:
        image: ghcr.io/euro-office/documentserver:9.3.1
        container_name: euro-office
        restart: unless-stopped
        ports:
          - "127.0.0.1:8890:80"
        environment:
          - JWT_ENABLED=true
          - JWT_SECRET=your-generated-secret-here
        volumes:
          - /srv/euro-office/data:/var/lib/euro-office/documentserver
          - /srv/euro-office/logs:/var/log/euro-office/documentserver
          - /srv/euro-office/config:/etc/euro-office/documentserver
    
    volumes:
      euro-office_data:
      euro-office_logs:
      euro-office_config:

Για να σηκώσετε την υπηρεσία στο παρασκήνιο, εκτελέστε απλώς:
    
    
```bash
docker compose up -d
```

### Βήμα 3.3: Έλεγχος υγείας

Βεβαιωθείτε ότι ο διακομιστής εκτελείται κανονικά και αποκρίνεται σωστά στέλνοντας ένα αίτημα στο endpoint υγείας:
    
    
```bash
curl http://localhost:8890/healthcheck
```

Η αναμενόμενη απάντηση του συστήματος πρέπει να είναι αυστηρά: `true`.

* * *

## 4\. Ρύθμιση Reverse Proxy και HTTPS

Σε παραγωγικά περιβάλλοντα, η επικοινωνία του Euro-Office με το Nextcloud και τον browser του τελικού χρήστη **πρέπει υποχρεωτικά να γίνεται μέσω HTTPS**. Απαιτείται η χρήση ενός Reverse Proxy (όπως το Nginx, το Apache ή το Caddy) μπροστά από τον Document Server. 

Δημιουργήστε μια εγγραφή DNS (Subdomain) της μορφής: `eurooffice.mydomain.tld`.

**Βασικές προδιαγραφές παραμετροποίησης του Reverse Proxy:**

  * Προώθηση της κίνησης HTTP στην εσωτερική θύρα `8890` του host.
  * Ενεργοποίηση υποστήριξης **WebSockets (WSS / Websockets Support)** , η οποία είναι κρίσιμη για τη λειτουργία της ταυτόχρονης co-live επεξεργασίας.
  * Έκδοση έγκυρου πιστοποιητικού TLS (π.χ. μέσω Let's Encrypt).

### Βήμα 4.1: Παραμετροποίηση Caddy (Caddyfile)

Το **Caddy** αποτελεί μια εξαιρετική επιλογή reverse proxy λόγω της αυτόματης διαχείρισης πιστοποιητικών TLS (Let's Encrypt) και της απλής σύνταξής του. Για τη σωστή λειτουργία του Euro-Office, το Caddy πρέπει να προωθεί τα WebSockets (WSS) και να διατηρεί τους απαραίτητους HTTP headers αναλλοίωτους. 

Προσθέστε το παρακάτω μπλοκ ρυθμίσεων στο δικό σας `Caddyfile`:
    
    
    eurooffice.mydomain.tld {
        # Κατεύθυνση όλης της κίνησης στην εσωτερική θύρα του Euro-Office container
        reverse_proxy 127.0.0.1:8890 {
            # Εξασφάλιση της σωστής διαχείρισης των WebSockets (WSS) για co-editing
            header_up Host {http.request.host}
            header_up X-Real-IP {http.request.remote}
            header_up X-Forwarded-For {http.request.remote}
            header_up X-Forwarded-Proto {http.request.scheme}
        }
    
        # Ρυθμίσεις ασφαλείας για τους headers (Προαιρετικό αλλά προτεινόμενο)
        header {
            Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
            X-XSS-Protection "1; mode=block"
            X-Content-Type-Options "nosniff"
            X-Frame-Options "SAMEORIGIN"
        }
    
        # Καταγραφή Logs (Προαιρετικό)
        log {
            output file /var/log/caddy/eurooffice_access.log
        }
    }
    

* * *

## 5\. Σύνδεση και παραμετροποίηση στο Nextcloud

Αφού ο Document Server είναι προσβάσιμος εξωτερικά μέσω HTTPS, ήρθε η ώρα να τον συνδέσετε με το Nextcloud instance σας.

### Βήμα 5.1: Εγκατάσταση του Connector App

Υπάρχουν δύο εναλλακτικοί τρόποι για την εγκατάσταση της εφαρμογής σύνδεσης:

**Μέσω του Web UI:** Πλοηγηθείτε στα _Apps → Office & text_, εντοπίστε την εφαρμογή **Euro-Office integration** και κάντε κλικ στο **Download and enable**.

**Μέσω CLI (OCC):** Εναλλακτικά, εκτελέστε στο host shell του Nextcloud:
    
    
```bash
sudo -E -u www-data php occ app:install eurooffice
```

### Βήμα 5.2: Ρύθμιση διεύθυνσης και JWT Secret

  1. Μεταβείτε στις **Administration settings (Ρυθμίσεις Διαχείρισης)** του Nextcloud.
  2. Από το αριστερό μενού, επιλέξτε την ενότητα **Nextcloud Office** (ή Euro-Office).
  3. Στο πεδίο **Nextcloud Office address** , εισάγετε το πλήρες URL του reverse proxy σας (π.χ., `https://eurooffice.mydomain.tld`).
  4. Στο πεδίο **Secret key** , επικολλήστε το ακριβές κλειδί JWT 32 χαρακτήρων που δημιουργήσατε στο Βήμα 3.1.
  5. Πατήστε **Save (Αποθήκευση)**.

### Βήμα 5.3: Επαλήθευση σύνδεσης μέσω OCC

Για να σιγουρευτείτε ότι η γέφυρα επικοινωνίας λειτουργεί σωστά, εκτελέστε την παρακάτω διαγνωστική εντολή:
    
    
    php occ eurooffice:documentserver --check

Η εντολή θα επιστρέψει μήνυμα επιτυχίας ή θα σας δείξει την ακριβή αιτία του σφάλματος δικτύωσης.

* * *

## 6\. Οδηγός χρήσης και βέλτιστες πρακτικές συνεργασίας

Μετά την ολοκλήρωση της εγκατάστασης, οι χρήστες μπορούν να δημιουργούν νέα έγγραφα, υπολογιστικά φύλλα και παρουσιάσεις απευθείας από το κουμπί «+» στο Nextcloud Files. 

**Τι πρέπει να προσέχουν οι χρήστες:**

  * **Κλείσιμο καρτέλας:** Όταν ολοκληρώνετε την επεξεργασία, κλείνετε την καρτέλα του browser κανονικά. Τότε το Euro-Office στέλνει ένα αίτημα POST (callback) στο Nextcloud ώστε το τελευταίο να κατεβάσει την τελική έκδοση και να την αποθηκεύσει.
  * **Συνεργασία σε πραγματικό χρόνο:** Μπορείτε να ενεργοποιήσετε το Track Changes (Παρακολούθηση Αλλαγών) και να προσθέσετε σχόλια ή να χρησιμοποιήσετε το ενσωματωμένο chat για άμεση επικοινωνία κατά τη συνδιορθώση.
  * **Διαχείριση PDF:** Το Euro-Office υποστηρίζει την προβολή και την επεξεργασία φορμών PDF. Αποφύγετε όμως την επεξεργασία ψηφιακά υπογεγραμμένων PDF, καθώς ενδέχεται να αλλοιωθούν τα μεταδεδομένα της υπογραφής.

* * *

## 7\. Αναλυτικό Troubleshooting (JWT, Reachability, Πιστοποιητικά)

Λόγω της φύσης του WOPI πρωτοκόλλου, η ροή εργασίας περιλαμβάνει τρεις οντότητες: τον browser του χρήστη, το Nextcloud και τον Euro-Office Document Server. Όλοι πρέπει να έχουν αμφίδρομη ορατότητα μεταξύ τους. 

Σύμπτωμα / Σφάλμα | Πιθανή Αιτία | Βήματα Επίλυσης / Διάγνωσης  
---|---|---  
Ο editor δεν φορτώνει καθόλου (Λευκή οθόνη ή Path Error) | Αποτυχία παραγωγής static asset cache ή έλλειψη OpenSSL κατά την εγκατάσταση. | Ελέγξτε τα logs του container εκτελώντας: `docker logs euro-office --tail=100`. Αν χρειαστεί, κάντε αναδημιουργία του container.  
Σφάλμα "Μη έγκυρο JWT Token" ή Distrusted Connection | Αναντιστοιχία κλειδιού JWT_SECRET μεταξύ Docker και Nextcloud settings. | Βεβαιωθείτε ότι η μεταβλητή `JWT_SECRET` στο docker run εντολή συμπίπτει απόλυτα με το Secret Key που αποθηκεύτηκε στο Nextcloud UI.  
Το έγγραφο ανοίγει, αλλά οι αλλαγές δεν αποθηκεύονται ποτέ (Save Failure) | Το Nextcloud δεν μπορεί να δεχτεί το POST αίτημα από τον Document Server (Network Reachability / Looptrap). | Βεβαιωθείτε ότι ο Document Server μπορεί να επιλύσει σωστά το domain του Nextcloud και να επικοινωνήσει μαζί του. Αποφύγετε τη χρήση "localhost" στις ρυθμίσεις διευθύνσεων URL.  
Σφάλμα Πιστοποιητικού (SSL/TLS Validation Error) | Χρήση self-signed πιστοποιητικού στον Document Server, το οποίο το Nextcloud απορρίπτει για λόγους ασφαλείας. | Αντικαταστήστε άμεσα το self-signed πιστοποιητικό με ένα έγκυρο, εκδοθέν από αναγνωρισμένη Αρχή Πιστοποίησης (CA). Μην αφήνετε μόνιμα απενεργοποιημένο τον έλεγχο πιστοποιητικών (Insecure mode).  
  
### Διαγνωστικό Runbook για Διαχειριστές:

Όταν αντιμετωπίζετε προβλήματα διασύνδεσης, ακολουθήστε αυτή τη σειρά ελέγχου:

  1. Ελέγξτε αν ο browser φτάνει στο δημόσιο URL του Euro-Office.
  2. Ελέγξτε αν ο Nextcloud server φτάνει στον Document Server.
  3. Επιβεβαιώστε ότι οι HTTP headers (X-Forwarded-For, X-Forwarded-Proto) περνάνε σωστά από τον reverse proxy σας.
