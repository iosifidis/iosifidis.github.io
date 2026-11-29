---
title: "Φτιάξτε γρήγορα μια 5άδα από LiveUSB με openSUSE"
date: 2014-06-18T12:30:00Z
lastmod: 2014-06-18T12:30:01.166Z
slug: "5-liveusb-opensuse"
categories:
  - "openSUSE conference"
  - "opensuse-gr"
  - "iqustin"
  - "liveusb"
  - "script"
  - "openSUSE"
author: "Efstathios Iosifidis"
---

Υπάρχουν πολλοί τρόποι να φτιάξετε ένα LiveUSB. Ίσως ο πιο γρήγορος είναι μέσω τερματικού.  
Ένας ακόμα πιο γρήγορος τρόπος είναι πάλι μέσω τερματικού αλλά να φτιάξετε 5 ίδια LiveUSB (ανάλογα με τις θύρες που έχετε), ΤΑΥΤΟΧΡΟΝΑ.  
  
Το script το είδα στο συνέδριο του openSUSE στο Dubrovnik. Μπορείτε να το δείτε στην [διεύθυνση csc](<https://github.com/igustin/csc>). Πως εκτελείται; Το λέει και στις οδηγίες:  
  
```bash
sudo csc.sh
```
  
Φροντίστε να έχετε τα ISO και το script στον ίδιο φάκελο.  
  
Εάν μπείτε μέσα στο script, θα δείτε  
  
# choose ISO  
#iso=openSUSE-13.1-KDE-Live-x86_64.iso  
iso=openSUSE-13.1-GNOME-Live-x86_64.iso  
  
πράγμα που σημαίνει ότι θα χρησιμοποιήσει το αρχείο **openSUSE-13.1-GNOME-Live-x86_64.iso**. Εάν θέλετε να φτιάξετε KDE, τότε απλά βάλτε # στο GNOME και βγάλτε το από το KDE.
