---
title: "Γνωριμία με το NextCloudPi"
date: 2019-01-05T21:40:00Z
lastmod: 2019-01-05T21:40:04.393Z
slug: "nextcloudpi"
categories:
  - "nextcloud"
  - "Raspberry Pi"
  - "VM"
  - "nextcloud pi"
  - "ARM"
  - "docker"
featured_image: "https://ownyourbits.com/wp-content/uploads/2017/11/ncp-square.png"
author: "Efstathios Iosifidis"
---

![Nextcloud Pi](https://ownyourbits.com/wp-content/uploads/2017/11/ncp-square.png)  
Θα έχετε διαβάσει [πολλά άρθρα σχετικά με το Nextcloud](</categories/nextcloud/>). Θα έχετε διαβάσει την [διανομή και τις συσκευές UBOS](</2018/09/ubos.html>) αλλά και την συσκευή [onmydisk](</2018/10/on-my-disk.html>). Δεν ανέφερα καθόλου τι είναι και τι δυνατότητες έχει το project [Nextcloud Pi](<https://ownyourbits.com/nextcloudpi/>).   
  
Το NextCloudPi είναι μια προεγκατεστημένη και προρυθμισμένη εγκατάσταση Nextcloud σε ένα πακέτο και περιλαμβάνει μια διεπαφή διαχείρισης με όλα τα εργαλεία που χρειάζεστε για να φιλοξενήσετε τα προσωπικά σας δεδομένα.  
  
Πρόκειται για ένα επίσημο κοινοτικό έργο ανοικτού κώδικα που στοχεύει στο να καταστήσει ευκολότερο για όλους να ελέγχουν τα δικά τους δεδομένα.  
  

## EXTRA ΧΑΡΑΚΤΗΡΙΣΤΗΚΑ

  
Αφού αναλύσαμε (έστω και τηλεγραφικά) τι είναι το Nextcloud Pi, ας δούμε τι περιέχει αυτό το σκριπτάκι (εκτός του Debian 9 με ρυθμισμένα τα Nextcloud, Apache με ενεργοποιημένο το HTTP2, PHP, MariaDB, Redis, ACPU PHP cache και πολλά άλλα).  
  

  * Οδηγό εγκατάστασης βήμα-βήμα  

  * NextCloudPi Web Panel  

  * Εργαλείο τερματικού ncp-config  

  * Έτοιμο για σύνδεση με το Wi-Fi  

  * Ιστορικό μνήμης Ram  

  * Αυτόματες ενημερώσεις ασφαλείας, ενεργοποιημένες από προεπιλογή  

  * Let’s Encrypt για έμπιστα πιστοποιητικά HTTPS  

  * Προστασία Fail2Ban ενάντια στις επιθέσεις τύπου brute force  

  * UFW firewall  

  * Υποστήριξη Dynamic DNS για no-ip.org  

  * Υποστήριξη Dynamic DNS για freeDNS  

  * Υποστήριξη Dynamic DNS για duckDNS  

  * Υποστήριξη Dynamic DNS για spDYN  

  * Διακομιστής dnsmasq DNS με DNS cache  

  * ModSecurity Web Application Firewall  

  * NFS ready για να κάνετε προσάρτηση αρχείων μέσω LAN  

  * SAMBA ready για διαμοιρασμό αρχείων μέσω λειτουργικών Windows/Mac/Linux  

  * Αυτόματη προσάρτηση USB  

  * Απομακρυσμένες ενημερώσεις  

  * Αυτόματες ενημερώσεις NCP  

  * Αυτόματες ενημερώσεις Nextcloud  

  * Ειδοποιήσεις ενημερώσεων  

  * Δημιουργία αντιγράφου ασφαλείας και επαναφορά του NextCloud  

  * NextCloud online εγκατάσταση  

  * Διαμόρφωση του USB σε BTRFS  

  * BTRFS snapshots  

  * Αυτόματη δημιουργία BTRFS snapshots  

  * Αυτόματος συγχρονισμός BTRFS snapshot  

  * Προγραματισμός του rsync  

  * UPnP αυτόματο port forwarding  

  * Έλεγχοι ασφαλείας με τα Lynis και Debsecan  

  * ZRAM  

  * SMART παρακολούθηση της υγείας του σκληρού δίσκου   

  * και πολλά άλλα που θα υλοποιηθούν σύντομα...  

  

## ΥΠΟΣΤΗΡΙΖΟΜΕΝΑ ΣΥΣΤΗΜΑΤΑ

  

### DEBIAN

  
Μπορείτε να εγκαταστήσετε το NextCloudPi σε οποιοδήποτε σύστημα Debian Stretch, χρησιμοποιώντας το πρόγραμμα εγκατάστασης curl (μια γραμμή).  
  
curl -sSL https://raw.githubusercontent.com/nextcloud/nextcloudpi/master/install.sh | bash Για να ενεργοποιήσετε τα extra, μπορείτε να ανοίξετε την διεπαφή με HTTPS στην πόρτα **4443**.  
  
![Nextcloud Pi web interface](https://camo.githubusercontent.com/313d3f465fd04a142f8308240e3d3e5a2eab7529/68747470733a2f2f6f776e796f7572626974732e636f6d2f77702d636f6e74656e742f75706c6f6164732f323031372f30372f7765622d6c657473656e63727970742e6a7067)  
ή μέσω τερματικού με την εντολή:   
  
```bash
sudo ncp-config
```
  
![Nextcloud Pi terminal](https://camo.githubusercontent.com/4b2c6bbb044a6bd59a01582017fa91ab85e023a5/68747470733a2f2f6f776e796f7572626974732e636f6d2f77702d636f6e74656e742f75706c6f6164732f323031372f30332f6e63702d636f6e662d373030783435362e6a7067)  
  

### ΕΙΚΟΝΙΚΕΣ ΜΗΧΑΝΕΣ

  
Δείτε περισσότερες [λεπτομέρειες εδώ](<https://ownyourbits.com/2018/10/25/introducing-the-nextcloudpi-vm/>).   
  
  

### DOCKER

  
Υπάρχει και η [λύση του Docker](<https://ownyourbits.com/2017/06/08/nextcloudpi-docker-for-raspberry-pi/>) που θα αναλυθεί περισσότερο σε επόμενο άρθρο.  
  
Για υπολογιστή x86 χρησιμοποιείστε την εντολή (μία γραμμή):  
  
```bash
docker run -d -p 4443:4443 -p 443:443 -p 80:80 -v ncdata:/data --name nextcloudpi ownyourbits/nextcloudpi-x86 $DOMAIN
```
  
Ενώ για ARM την εντολή (μία γραμμή):  
  
```bash
docker run -d -p 4443:4443 -p 443:443 -p 80:80 -v ncdata:/data --name nextcloudpi ownyourbits/nextcloudpi-armhf $DOMAIN
```
  
  

### ΠΛΑΚΕΤΕΣ ARM

  
Υποστηρίζονται διάφορες πλακέτες ARM όπως είναι οι Raspberry Pi, Odroid HC2/HC1/XU4, Rock64, Banana Pi.   
  
Η διαδικασία είναι ίδια όπως όλες οι πλακέτες ARM.   
  
* Κατεβάστε το NextCloudPi από την [σελίδα των λήψεων](<https://ownyourbits.com/nextcloudpi/#download>).  
* Αποσυμπιέστε το αρχείο .tar.bz2  
* Κατεβάστε το Etcher από την [ιστοσελίδα](<https://etcher.io/>) τους και εγκαταστήστε το.  
* Επιλέξτε το αρχείο που κατεβάσατε πατώντας "Select Image" (το αρχείο θα έχει επέκταση .img) και πατήστε "Open".  
* Το Etcher θα ανιχνεύσει αυτόματα την κάρτα SD, αλλά σιγουρευτείτε ότι είναι αυτή που θέλετε να κάνετε εγκατάσταση το NextcloudPi.  
* Πατήστε "Flash" στο Etcher.  
  
Όταν ολοκληρωθεί, ανοίξτε την κατάτμηση **boot και δημιουργήστε ένα κενό αρχείο με το όνομα ssh**. Στη συνέχεια βάλτε την κάρτα SD στην πλακέτα ARM για να εκκινήσει. Για περισσότερες πληροφορίες, [δείτε εδώ](<https://www.raspberrypi.org/documentation/remote-access/ssh/>). Για περισσότερες πληροφορίες για τις κινήσεις που θα κάνετε, [δείτε στο github](<https://github.com/nextcloud/nextcloudpi/wiki/How-to-install-NextCloudPi>). Κάποια στιγμή θα γράψω σχετικά με τις πρώτες κινήσεις.  
  
Εάν σας άρεσε και θέλετε να συνεισφέρετε ή απλά να μας γνωρίσετε, μπορείτε να μπείτε στο [ελληνικό κανάλι](<https://t.me/nextcloudgr>) στο Telegram ή στο παγκόσμιο που αφορά ΜΟΝΟ το [Nextcloud Pi](<https://t.me/NextCloudPi>) και να ρωτήσετε.  
  
Εάν θέλετε περισσότερες πληροφορίες, μπορείτε να επισκεφθείτε την ιστοσελίδα <https://nextcloudpi.com>.
