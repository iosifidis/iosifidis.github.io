---
title: "ZNC (IRC Bouncer) στο Raspberry Pi με openSUSE"
date: 2015-03-23T14:26:00.002Z
lastmod: 2015-03-23T14:27:43.829Z
slug: "znc-irc-bouncer-raspberry-pi-opensuse"
aliases:
  - "/raspberry-pi-seedbox-ircbouncer/"
categories:
  - "opensuse-gr"
  - "Raspberry Pi"
  - "openSUSE"
  - "ZNC"
author: "Efstathios Iosifidis"
---

Έχουμε δει [πως μπορεί κάποιος να εγκαταστήσει](</2013/06/znc-irc-bouncer-server.html>) εύκολα το ZNC σε έναν server. Η καλύτερη λύση για σπιτικό server για τέτοια δουλειά, είναι το Raspberry Pi. Δεν καίει σχεδόν τίποτα, είναι αθόρυβο. Μόνο τα φωτάκια του θα σας πειράξουν.  
  
Η διανομή που έχει την τελευταία έκδοση είναι κλασικά η Arch Linux. Όμως τι γίνεται εάν κάποιος έχει openSUSE;  
Καταρχήν, δείτε πως γίνεται η [εγκατάσταση openSUSE](<https://el.opensuse.org/HCL:Raspberry_Pi>) στην κάρτα SD σας (ή από το [Αγγλικό wiki](<https://en.opensuse.org/HCL:Raspberry_Pi>)).  
  
Τώρα πρέπει να κάνουμε compile του ZNC γιατί δεν υπάρχει στα αποθετήρια για το Raspberry Pi.  
  
Αρχικά εγκαταστήστε τα παρακάτω:  
  
```bash
zypper in gcc-c++ gcc git libopenssl-devel make
```

<!--more-->

  
Πάμε τώρα να κατεβάζουμε την [τελευταία έκδοση](<http://znc.in/releases/>) (θα την βρίσκετε στην [επίσημη σελίδα](<http://wiki.znc.in/Installation#Source_Tarball>)):  
  
```bash
wget http://znc.in/releases/znc-latest.tar.gz
```

Μετά αποσυμπιέστε το αρχείο:  

```bash  
tar -xzvf znc*.*gz  
```

Μπείτε στον κατάλογο  

```bash  
cd znc*
```

και εκτελέστε την εντολή:  

```bash  
./configure  
```

Η επόμενη εντολή, θα κρατήσει αρκετή ώρα:  

```bash  
make  
```

Αφού τελειώσει, εκτελέστε την τελική εντολή:  

```bash  
make install 
```

Και είστε έτοιμοι. Τώρα μπείτε στον χρήστη και εκτελέστε:  

```bash  
znc --makeconf
```
  
για να ρυθμίσετε το ZNC όπως το θέλετε.  
Εάν έχετε προηγούμενη ρύθμιση, όλα αυτά κρατιούνται σε έναν κρυφό κατάλογο ~/.znc. Οπότε μπορείτε απλά να τον αντιγράψετε στον κατάλογο του χρήστη σας και να εκτελέσετε την εντολή znc για να εκτελεστεί το πρόγραμμα.
