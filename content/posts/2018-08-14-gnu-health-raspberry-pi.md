---
title: "Εγκατάσταση GNU Health σε Raspberry Pi"
date: 2018-08-14T22:03:00Z
lastmod: 2018-08-14T22:03:25.821Z
draft: true
slug: "gnu-health-raspberry-pi"
categories:
  - "Raspberry Pi"
  - "GNU Health"
  - "raspbian"
  - "εγκατάσταση"
featured_image: "/images/gnu-health/GNUHealthISO.png"
author: "Efstathios Iosifidis"
---

![GNU Health logo](/images/gnu-health/GNUHealthISO.png)  
Το [Raspberry Pi](<https://www.raspberrypi.org/>), καθώς και παρόμοιες πλακέτες, αποτελούν μια πολύ καλή εναλλακτική για τη χρήση του [GNU Health](<http://health.gnu.org/>). Σαν project έχει βοηθήσει στην βελτίωση της δημόσιας υγείας κυρίως αγροτικών περιοχών αλλά και χωρών όχι τόσο ανεπτυγμένων τόσο ιατρικά όσο και τεχνολογικά. Οπότε πλακέτες σαν το Raspberry Pi, βοηθούν την οργάνωση ενός νοσοκομείου με ελάχιστο κόστος εγκατάστασης και συντήρησης. Μάλιστα το υπάρχει και σχετικό φυλλάδιο, το [gnu-health-in-a-box](<http://health.gnu.org/media/gnu-health-in-a-box.pdf>). Δείτε μια πιο [γενική παρουσίαση του GNU Health](</2018/07/gnu-health.html>).  
  
Εδώ θα δούμε τις εντολές εγκατάστασης σε Raspberry Pi. Θα χρειαστεί να γίνουν κάποιες ρυθμίσεις, που θα τις δούμε ίσως σε άλλη ανάρτηση.  
  
Υποθέτουμε ότι έχετε εγκατεστημένο και ενημερωμένο σύστημα Raspbian.  
  
Ανοίξτε το raspi-config για να επεκτείνετε το σύστημα αρχείων:  
  
```bash
sudo raspi-config
```
  
Επιλέξτε την επιλογή 1. Στη συνέχεια ολοκληρώστε και επανεκκινήστε το σύστημά σας.  
  
Αφού γίνει επανεκκίνηση, εκτελέστε τις εντολές ενημέρωσης και αναβάθμισης για να βεβαιωθείτε ότι το σύστημα είναι ενημερωμένο:  
  
```bash
sudo rpi-update
```
  
```bash
sudo apt-get update && sudo apt-get upgrade -y
```
  
Τώρα εγκαταστήστε τα προαπαιτούμενα:  
  
```bash
sudo apt-get install build-essential python-dev python-pip libxml2-dev libxslt1-dev libldap2-dev libsasl2-dev python-ldap bsdtar python-imaging python2.7-cracklib postgresql postgresql-server-dev-all libjpeg-dev -y
```
  
Όταν εκτελείται το script εγκατάστασης του GNU Health, προσπαθεί να απεγκαταστήσει μια σειρά πακέτων, αλλά για κάποιο λόγο αποτυγχάνει να το διαχειριστεί. Διαπιστώσαμε, ωστόσο, ότι εάν εγκαταστήσετε αυτά τα πακέτα τώρα και τα καταργήσετε από το τελευταίο script, τρέχει εντάξει.  
  
pip install --upgrade pip  
  
```bash
sudo pip install lxml==3.5.0 relatorio==0.6.2 python-dateutil==2.4.2 psycopg2==2.6.1 pytz==2015.7 python-ldap==2.4.20 vobject==0.8.2 PyWebDAV==0.9.8 qrcode==5.1 six==1.10.0 Pillow==3.0.0 caldav==0.4.0 polib==1.0.7 python-sql==0.8 python-stdnum==1.2 simpleeval==0.8.7
```
  
ΠΗΓΗ:  
[GNU Health/RPi](<https://en.wikibooks.org/wiki/GNU_Health/RPi>)
