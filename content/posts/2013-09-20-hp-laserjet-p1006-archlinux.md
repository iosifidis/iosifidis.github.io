---
title: "Εγκατάσταση εκτυπωτή HP LaserJet P1006 σε #archlinux"
date: 2013-09-20T09:09:00Z
lastmod: 2013-09-20T09:09:15.029Z
slug: "hp-laserjet-p1006-archlinux"
categories:
  - "HP"
  - "Arch Linux"
  - "P1006"
  - "LaserJet"
  - "printer"
featured_image: "http://www.hpcenter.net/img/product/818-1349160916.jpg"
author: "Efstathios Iosifidis"
---

![](http://www.hpcenter.net/img/product/818-1349160916.jpg)  
  
Είδαμε την πλήρη [εγκατάσταση του Arch Linux](</2013/09/arch-linux-egatastasi.html>). Προσωπικά έχω και τον εκτυπωτή HP LaserJet P1006. Πως θα τον κάνω να δουλέψει; Ακολούθησα κάποια βήματα που βρήκα αρχικά στο [link](<https://bbs.archlinux.org/viewtopic.php?id=163680>) αλλά νομίζω την πλήρη λύση δώθηκε στο [link](<http://superuser.com/questions/490713/arch-linux-cannot-start-cups-service-with-systemd>) σχετικά με το systemd.  
  
1\. Αρχικά εγκαταστήστε τα _hplip_ και _hplip-plugin_ από το AUR.  

```bash
yaourt -S hplip hplip-plugin
```
  

<!--more-->

2\. Στη συνέχεια εκκινήστε το CUPS ως υπηρεσία.  

```bash
systemctl start cups
```
  
Ανοίξτε τους εκτυπωτές (στο System Menu του GNOME). Εάν μπορείτε να προσθέσετε κάποιον εκτυπωτή είστε ΟΚ. Μπορείτε να το ενεργοποιήσετε να εκτελείται κατά την εκκίνηση. Για σιγουριά, τσεκάρετε εάν υπάρχει το αρχείο **/usr/lib/systemd/system/cups.socket**  

```bash
systemctl enable cups
```
  
Εάν δεν μπορείτε να προσθέσετε εκτυπωτή, τότε θα χρειαστεί να δημιουργήσετε το αρχείο που αναφέρθηκε παραπάνω ως εξής:  
nano /etc/systemd/system/cups.socket   
  
Με το περιεχόμενο.  
[Unit]  
Description=CUPS Printing Service Sockets  
  
[Socket]  
ListenStream=/var/run/cups/cups.sock  
  
[Install]  
WantedBy=sockets.target  
  
  
3\. Τώρα ήρθε η ώρα της εγκατάστασης. Ως root, δώστε την εντολή:  
hp-setup   
  
Θα ανοίξει ένα παράθυρο όπου θα επιλέξετε να κατέβει ο οδηγός για το μοντέλο του εκτυπωτή σας (στην περίπτωσή μου του HP LaserJet P1006.
