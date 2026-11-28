---
title: "[Sabayon] Βασική εγκατάσταση Sabayon 8 (dualboot με openSUSE)"
date: 2012-03-24T20:28:00Z
lastmod: 2012-09-10T20:33:13.658Z
slug: "sabayon-sabayon-8-dualboot-opensuse"
aliases:
  - "/2012/05/sabayon-sabayon-8-dualboot-opensuse.html"
categories:
  - "gnome-shell"
  - "Gnome"
  - "gnome 3"
  - "sabayon"
featured_image: "https://static.sabayon.org/logo/sabayon-wiki-logo.png"
author: "Efstathios Iosifidis"
---

![Sabayon](https://static.sabayon.org/logo/sabayon-wiki-logo.png)  
Θα δούμε πως γίνεται η εγκατάσταση της διανομής [Sabayon](<http://www.sabayon.org/>).  
  
1\. Κατεβάστε το ISO από  
[HTTP](<http://ftp.cc.uoc.gr/mirrors/linux/SabayonLinux/>) ή [FTP](<ftp://ftp.cc.uoc.gr/mirrors/linux/SabayonLinux/>)  
  
Κάψτε το σε ένα δισκάκι ή γράψτε το σε ένα USB. Το μέγεθος πρέπει να είναι 2GB περίπου.  
Εκκινείτε από το Live Media (cd ή USB). Όταν ανοίξει, πατήστε το **Εγκατάσταση στον σκληρό δίσκο** που θα δείτε στην επιφάνεια εργασίας.  
  
2\. Καταρχήν επιλέξτε την γλώσσα που θα βλέπετε κατά τη διάρκεια της εγκατάστασης.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/1.png)  

<!--more-->

  
3\. Στην επόμενη οθόνη, θα σας ζητηθεί το πληκτρολόγιο που θέλετε (Ελληνικά).  
![](http://dl.dropbox.com/u/20413076/sabayon/8/2.png)  
  
4\. Επιλέξτε τα Βασικά Αποθηκευτικά Μέσα  
![](http://dl.dropbox.com/u/20413076/sabayon/8/3.png)  
  
5\. Επιλέξτε τον δίσκο που θέλετε να γίνει η εγκατάσταση (ο 2ος δίσκος είναι το LiveUSB οπότε δεν το επέλεξα)  
![](http://dl.dropbox.com/u/20413076/sabayon/8/4.png)  
  
6\. Δώστε όνομα συστήματος  
![](http://dl.dropbox.com/u/20413076/sabayon/8/5.png)  
  
7\. Δώστε την ζώνη ώρας-ώρα.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/6.png)  
  
8\. Σας ζητάει να εισάγετε το συνθηματικό διαχειριστή.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/7.png)  
  
9\. Καθώς επίσης και το όνομα χρήστη με το συνθηματικό.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/8.png)  
  
10\. Στο σημείο αυτό πρέπει να το προσέξετε λίγο. Στην περίπτωσή μου, είχα εγκατεστημένο σύστημα openSUSE οπότε ήθελα να το έχω dual boot. Επέλεξα να επεξεργαστώ τις κατατμήσεις.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/9.png)  
  
Όπως βλέπουμε στην φωτογραφία, ο sda1 είναι ο δίσκος swap. Ο sda2 είναι εκεί που θα εγκατασταθεί το root σύστημα του Sabayon. Πατάμε επεξεργασία.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/10.png)  
  
Στο παράθυρο που θα ανοίξει, επιλέξτε το σημείο προσάρτησης (/) και να διαμορφωθεί σε ext4.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/11.png)  
  
Επιλέξτε το sda3 το οποίο το χρησιμοποιώ σαν /home. Εκεί είναι από κοινού το /home partition και των 2 διανομών. Έχω βάλει διαφορετικό username όμως για να μην μπερδεύονται. Απλά επιλέξτε να μην γίνει διαμόρφωση.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/12.png)  
  
Αν έχετε ήδη μια διανομή εγκατεστημένη στο sda2, και θέλετε να κρατήσετε τα αρχεία-προφίλ κλπ, στο βήμα 9, θα πρέπει να εισάγετε τα δεδομένα (όνομα χρήστη και διαχειριστή) όπως είχατε και παλιά.  
  
Πατήστε επόμενο.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/13.png)  
  
Σας προειδοποιεί για τις αλλαγές (ώστε να αποφύγετε το σφάλμα)  
![](http://dl.dropbox.com/u/20413076/sabayon/8/14.png)  
  
![](http://dl.dropbox.com/u/20413076/sabayon/8/15.png)  
  
11\. Σας ερωτά που θέλετε να γίνει εγκατάσταση το GRUB.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/16.png)  
  
12\. Αρχίζει η εγκατάσταση.  
  
Σας πληροφορεί που μπορείτε να βρείτε βοήθεια.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/17.png)  
  
Περιμένετε μέχρι να ολοκληρωθεί.  
![](http://dl.dropbox.com/u/20413076/sabayon/8/18.png)  
  
Με την ολοκλήρωση, επανεκκινήστε.
