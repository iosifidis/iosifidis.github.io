---
title: "Firefox OS ROMs για το Alcatel One Touch Fire και πως εγκαθίστανται"
date: 2015-02-28T20:31:00Z
lastmod: 2017-09-20T08:24:41.319Z
slug: "firefox-os-roms-alcatel-one-touch-fire"
categories:
  - "firefox os"
  - "αναβάθμιση"
  - "hamachi"
  - "mexmod"
  - "flash"
featured_image: "https://www.dropbox.com/s/2savd2sdrnfhrq9/onetouch-fire.jpg?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/2savd2sdrnfhrq9/onetouch-fire.jpg?raw=1)  
Το Alcate One Touch Fire είναι το πρώτο κινητό που κυκλοφόρησε στην Ελληνική. Είναι η μόνη εταιρία κινητών που διέθετε το κινητό με την επιλογή του λειτουργικού Firefox OS. Η άλλη εταιρία (που γνωρίζω) είναι η ZTE που όμως καμία εταιρία κινητής δεν διέθεσε την συγκεκριμένη συσκευή. Η έκδοση που είχε κυκλοφορήσει ήταν η 1.1. Από τότε μέχρι σήμερα, έχει αναβαθμιστεί υπερβολικά. Προς δοκιμή είναι η έκδοση 3 του λειτουργικού Firefox OS.  
  
Για να αναβαθμίσετε το κινητό σας, θα χρειαστεί να αλλάξετε κάποιες ρυθμίσεις. Αυτές βρίσκονται στην ενότητα Προτιμήσεις. Συγκεκριμένα βρείτε εκεί που λέει:  
  
_Για προγραμματιστές_  
  
Θα αλλάξετε τις ρυθμίσεις  
  
**Debugging via USB το αλλάζετε σε ADB Only**  
  
![](https://www.dropbox.com/s/fky0de21abrf19n/adb_only.png?raw=1)  
Και να έχετε ενεργοποιημένο το **Console enabled**  
  
![](https://www.dropbox.com/s/qncu2nmn1286lo4/console_enabled.png?raw=1)  
Εάν δεν γνωρίζετε πως να φτιάχνετε δικιά σας ROM, οι προτεινόμενες είναι οι εξής:  
  
[MexMod](<http://mexmod.com/>)  
Κατεβάζετε και αποσυμπιέστε την ROM. Μπείτε μέσα στον φάκελο και δώστε την εντολή:  
  
./linux.sh  
Υπάχουν και αντίστοιχα σκριπτάκια για MAC OSX και Windows.  
  
Εάν δεν σας εμφανίζει την συσκευή σας, θα χρειαστεί να αποθηκεύσετε ένα αρχείο που θα βρείτε [εδώ](<http://mexmod.com/tutorial-udev-rule.html>), στον φάκελο **/etc/udev/rules.d**  
  
![](https://www.dropbox.com/s/37b6q9ok4gj66pt/version3.png?raw=1)  
[Hamachi](<https://vegnuxmod.wordpress.com/alcatel-otf-hamachi/>)  
Εδώ ακολουθείτε την ίδια διαδικασία. Κατεβάστε το αρχείο και αποσυμπιέστε το. Στη συνέχεια ανοίξτε τερματικό και μετακινηθείτε στον φάκελο. Δώστε την εντολή:  
  
./flash.sh  
![](https://dl.dropboxusercontent.com/u/20413076/firefox_os/google_plus.png)
