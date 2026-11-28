---
title: "[Arch Linux] Εγκατάσταση Enlightenment 17"
date: 2013-11-05T13:18:00.001Z
lastmod: 2021-02-20T21:48:04.742Z
slug: "arch-linux-enlightenment"
categories:
  - "arch linux"
  - "archlinux"
  - "enlightment"
  - "εγκατάσταση"
featured_image: "/images/blogger/arch-8bit.jpg"
author: "Efstathios Iosifidis"
---

![Εγκατάσταση Enlightenment 17](/images/blogger/arch-8bit.jpg) Έχουμε δει στο παρεθόν την εγκατάσταση του [GNOME](</2013/09/arch-linux-2013-09-01.html>) και του [MATE](</2013/10/matedesktop-arch-linux.html>). Σε αυτό το άρθρο θα δούμε πως εγκαθιστούμε το Enlightenment. Την στιγμή αυτή, η έκδοση του Enlightenment είναι η 0.17.4. Υπάρχουν πλήρεις οδηγίες στο [wiki](<https://wiki.archlinux.org/index.php/Enlightenment>). Σε γενικές γραμμές ακολουθούμε τις ίδιες οδηγίες.  
  
1\. Εγκατάσταση βασικού συστήματος όπως περιγράφεται σε [προηγούμενη ανάρτηση](</2013/09/arch-linux-2013-09-01.html>). Σταματάμε στο σημείο που έχουμε εγκαταστήσει την κάρτα γραφικών μας.  
ΠΡΟΟΧΗ: Για δίκτυο χρησιμοποιούμε το Network Manager (οπως περιγράφεται στον οδηγό). Εάν δεν είναι εγκατεστημένο, το εγκαθιστούμε με την εντολή:  
pacman -S networkmanager network-manager-applet   
  
2\. Εγκατάσταση του Enlightenment  
pacman -S enlightenment17   
  
Πρέπει να εγκαταστήσετε και μια γραμματοσειρά True Type. 

<!--more-->

  
  
3\. Τώρα πρέπει να εγκαταστήσετε κάποιον Display Manager. Μπορείτε είτε να χρησιμοποιήσετε έναν από τους απλούς XDM ή [SLiM](<https://wiki.archlinux.org/index.php/SLiM>) είτε να εγκαταστήσετε το [Entrance](<https://wiki.archlinux.org/index.php/Enlightenment#Entrance>) που είναι αρκετά όμορφος, και είναι του Enlightenment. Εγώ στην περίπτωσή μου δεν έβαλα κάποιον Display Manager αλλά πρόσθεσα την γραμμή στο αρχείο:  
nano ~/.xinitrc  
  
exec enlightenment_start   
  
Στη συνέχεια θέλησα να [μπαίνει αυτόματα ο χρήστης](<http://wiki.manjaro.org/index.php?title=Auto-Login_without_a_Graphical_Desktop_Manager_%26_with_Systemd>) (μην το κάνετε εάν έχετε προβλήματα ασφαλείας).  
Έκανα επεξεργασία του αρχείου:  
nano ~/.bash_profile  
  
  
Και πρόσθεσα τις γραμμές:  
# Following automatically calls - startx when you login:  
[[ -z $DISPLAY && $XDG_VTNR -eq 1 ]] && exec startx   
  
Στη συνέχεια δημιούργησα ένα φάκελο:  
sudo mkdir /etc/systemd/system/getty@tty1.service.d   
  
Μετά δημιούργησα ένα αρχείο **autologin.conf**.  
sudo nano /etc/systemd/system/getty@tty1.service.d/autologin.conf   
  
Στο οποίο πρόσθεσα:  
[Service]  
ExecStart=  
ExecStart=-/usr/bin/agetty --autologin (username) --noclear %I 38400 linux   
  
Όπου (username) βάζετε το όνομα χρήστη που θέλετε να μπαίνει αυτόματα.  
  
4\. Ακολουθούμε τις οδηγίες που περιγράφονται [εδώ](</2013/09/arch-linux-2013-09-01.html>), από το σημείο 6 (που περιγράφει για linux-headers). Στην εγκατάσταση προγραμμάτων, μην επιέγετε αυτά που υποπτεύεστε ότι θα εγκαταστήσουν πχ όλο το GNOME. ΠΧ τερματικό έκανα εγκατάσταση το **terminology** (_yaourt -S terminology_).  
  
5\. Στον υπολογιστή που το έκανα εγκατάσταση, αρνιόταν να παίξει ήχος. Την λύση την βρήκα στο [forum του Arch Linux](<https://bbs.archlinux.org/viewtopic.php?id=155804>). Απεγκατέστησα το alsa.  
pacman -R alsa-utils alsa-oss pulseaudio-alsa   
  
Έκανα επανεκκίνηση. Στη συνέχεια διέγραψα το αρχείο:  
/var/lib/alsa/asound.state   
  
Και τελικά απέκτησα ήχο.  
  
Αφού ολοκληρωθεί η εγκατάσταση, κάντε τις πρώτες ρυθμίσεις όπως περιγράφονται [εδώ](</2012/12/enlightenment.html>).  
  
![](https://dl.dropboxusercontent.com/u/20413076/arch/arch-e17.jpg)
