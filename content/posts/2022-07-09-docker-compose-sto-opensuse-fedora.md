---
title: "Εγκατάσταση docker-compose σε openSUSE και Fedora"
date: 2022-07-09T10:08:00.001Z
lastmod: 2022-07-09T10:08:54.562Z
draft: true
slug: "docker-compose-sto-opensuse-fedora"
categories:
  - "openSUSE"
  - "fedora"
  - "opensuse-gr"
  - "docker compose"
  - "docker"
featured_image: "/images/opensuse/docker.png"
author: "Efstathios Iosifidis"
---

![Docker](/images/opensuse/docker.png) Το [Docker](<https://www.docker.com/>) έφερε μεγάλη επανάσταση στον χώρο της ανάπτυξης εφαρμογών. Πολλοί προγραμματιστές το υιοθέτησαν από την πρώτη στιγμή. Δημιουργήθηκαν αρκετά εργαλεία γύρω από το docker.  
  
Εναλλακτική του Docker είναι το [Podman](<https://podman.io/>). Το Podman είναι μια μηχανή κοντέινερ χωρίς να εκτελείται ως υπηρεσία, για την ανάπτυξη, διαχείριση και λειτουργία OCI Containers στο Linux σύστημα σας. Τα κοντέινερ μπορούν να εκτελεστούν είτε ως root είτε σε λειτουργία χωρίς root. Μπορείτε να βάλετε στο _.bashrc_ το **alias docker=podman**.  
  

## ΕΓΚΑΤΑΣΤΑΣΗ ΑΠΟ ΤΟ ΑΡΧΕΙΟ BINARY

```bash
curl -s https://api.github.com/repos/docker/compose/releases/latest \
```

| grep browser_download_url \  
| grep docker-compose-linux-x86_64 \  
| cut -d '"' -f 4 \  
| wget -qi -   
Μετατρέψτε το σε εκτελέσιμο αρχείο:  

```bash
chmod +x docker-compose-linux-x86_64
```

Μετακινήστε το στο PATH σας.  

```bash
sudo mv docker-compose-linux-x86_64 /usr/local/bin/docker-compose
```

Τσεκάρετε την έκδοση:  
$ docker-compose --version  
Docker Compose version v2.6.1   

## ΕΓΚΑΤΑΣΤΑΣΗ ΑΠΟ ΑΠΟΘΕΤΗΡΙΟ ΣΤΟ openSUSE

Στο opeNSUSE μπορείτε να εγκαταστήσετε το docker και το docker compose με την παρακάτω εντολή:  

```bash
sudo zypper install docker python3-docker-compose
```

Προσθέστε τον χρήστη ώστε να μπορεί να χρησιμοποιεί την υπηρεσία docker.  

```bash
sudo usermod -G docker -a $USER
```

Περισσότερες πληροφορίες μπορείτε να δείτε στο [wiki του openSUSE](<https://en.opensuse.org/Docker>).  

## ΕΓΚΑΤΑΣΤΑΣΗ ΑΠΟ ΑΠΟΘΕΤΗΡΙΟ ΣΤΟ FEDORA

Με αυτόν τον τρόπο δεν θα εγκαταστήσετε την τελευταία έκδοση του docker compose στο σύστημά σας.  
  
Για εγκατάσταση, χρησιμοποιήστε την εντολή:  

```bash
sudo dnf install docker-compose
```

Αυτό όπως είπαμε, δεν θα εγκαταστήσει την τελευταία έκδοση του docker compose. Ελέξτε την έκδοση με την εντολή: 
    
    
    $ rpm -qi docker-compose
    Name        : docker-compose
    Version     : 1.29.2
    Release     : 3.fc35
    Architecture: noarch
    Install Date: Fri 05 Nov 2021 12:10:20 AM EAT
    Group       : Unspecified
    Size        : 905287
    License     : ASL 2.0
    Signature   : RSA/SHA256, Sun 25 Jul 2021 08:15:00 PM EAT, Key ID db4639719867c58f
    Source RPM  : docker-compose-1.29.2-3.fc35.src.rpm
    Build Date  : Thu 22 Jul 2021 01:11:04 AM EAT
    Build Host  : buildvm-a64-16.iad2.fedoraproject.org
    Packager    : Fedora Project
    Vendor      : Fedora Project
    URL         : https://github.com/docker/compose
    Bug URL     : https://bugz.fedoraproject.org/docker-compose
    Summary     : Multi-container orchestration for Docker
    

  
Για περισσότερες πληροφορίες, μπορείτε να δείτε στην [τεκμηρίωση της διανομής Fedora](<https://developer.fedoraproject.org/tools/docker/docker-installation.html>). 

### Διαμόρφωση γραμμής εντολών Docker Compose

**Για χρήστες Bash** Εισάγετε το script στο αρχείο **/etc/bash_completion.d/**  

```bash
sudo curl -L https://raw.githubusercontent.com/docker/compose/master/contrib/completion/bash/docker-compose -o /etc/bash_completion.d/docker-compose
```

source /etc/bash_completion.d/docker-compose   
Τώρα είστε έτοιμοι να χρησιμοποιήσετε το Docker compose.  
Θα σας λύσει τα χέρια, ειδικά όταν χρησιμοποιείτε πολύ το Docker. Προσωπικά δεν γνώριζα πως να το εγκαταστήσω στο openSUSE αλλά πλέον είναι όλα ξεκάθαρα.
