---
title: "Fedora Raspberry Remix στο Raspberry Pi σας"
date: 2012-08-15T21:19:00Z
lastmod: 2013-01-04T09:13:41.578Z
slug: "fedora-raspberry-remix-raspberry-pi"
categories:
  - "raspberry"
  - "ARM"
  - "fedora"
  - "raspberry pi"
featured_image: "http://zenit.senecac.on.ca/wiki/imgs/Raspi-remix-14-horizontal.png"
author: "Efstathios Iosifidis"
---

![](http://zenit.senecac.on.ca/wiki/imgs/Raspi-remix-14-horizontal.png)  
  
Από την κούρσα των επεξεργαστών ARM, δεν θα μπορούσε να λείπει και η διανομή Fedora. Υπάρχει μεγάλη ανάπτυξη και μπορείτε να το δείτε στο [wiki της διανομής](<http://fedoraproject.org/wiki/Architectures/ARM>). Για να καλυφθεί η ανάγκη του Raspberry Pi, δημιουργήθηκε το [Fedora Remix](<http://zenit.senecac.on.ca/wiki/index.php/Raspberry_Pi_Fedora_Remix>). Όταν πρωτοκυκλοφόρησε το Raspberry Pi, υπήρχε ως προτεινόμενη διανομή ([δείτε την ιστοσελίδα του Raspberry Pi](<http://www.raspberrypi.org/archives/805>)).  
  
Η κατασκευή της SD κάρτας είναι ιδιαίτερα εύκολη. Θα δούμε δυο τρόπους.  
  

<!--more-->

**ΓΡΑΦΙΚΟΣ ΤΡΟΠΟΣ** (εφόσον έχετε σύστημα με Linux)  
1\. Κατεβάστε και αποσυμπιέστε το script [faii-1.0.0.tar.gz](<http://files.velocix.com/c1410/fedora/installer/source/faii-1.0.0.tar.gz>)  
2\. Μπείτε μέσα στον φάκελο χρησιμοποιώντας τερματικό και γίνετε root.  
3\. Δώστε στο τερματικό την εντολή **./fedora-arm-installer**. Θα εμφανιστεί η εικόνα:  
![](http://dl.dropbox.com/u/20413076/raspberry/fedora/1.png)  
4\. Μπορείτε να κατεβάσετε το αρχείο είτε από [εδώ (πρέπει να κατεβάσετε τα αρχεία ARMv5tel)](<http://fedoraproject.org/wiki/Architectures/ARM/Archive/Releases>), είτε εάν θέλετε την έκδοση 17 (όπως λέει στο [wiki](<https://fedoraproject.org/wiki/Architectures/ARM/Fedora_17_GA>)), θα πρέπει να την αποκτήσετε από [εδώ](<http://scotland.proximity.on.ca/arm-nightlies/>) (συγκεκριμένα το αρχείο που θέλουμε είναι [αυτό](<http://scotland.proximity.on.ca/raspberrypi/test-releases/raspberrypi-fedora-remix-17/latest/>)). Τέλος, απλά μπορούμε να πατήσουμε τα 2 βελάκια και να μας βρει το αρχείο από τον server, να το κατεβάσει και να το εγκαταστήσει.  
![](http://dl.dropbox.com/u/20413076/raspberry/fedora/2.png)  
5\. Αφού επιλέξουμε τον προορισμό (Destination) και πατήσουμε Install, θα μας ρωτήσει αν είμαστε σίγουροι, γιατί θα διαγράψει την κάρτα και θα γράψει όλα τα δεδομένα του αρχείου που κατεβάζει. Θα εκκινήσει η εγκατάσταση.  
![](http://dl.dropbox.com/u/20413076/raspberry/fedora/3.png)  
![](http://dl.dropbox.com/u/20413076/raspberry/fedora/4.png)  
6\. Και κάποια στιγμή θα τελειώσει. Είστε έτοιμοι.  
![](http://dl.dropbox.com/u/20413076/raspberry/fedora/5.png)  
  
**ΤΕΡΜΑΤΙΚΟ**  
1\. Κατεβάστε το αρχείο (όπως περιγράφηκε παραπάνω).  
2\. Αποσυμπιέστε το αρχείο (είτε με γραφικό τρόπο, είτε με τερματικό).  
3\. Εισέλθετε στον αποσυμπιεσμένο φάκελο με το τερματικό.  
4\. Πρέπει να δείτε πως αναγνωρίζει το σύστημά σας την κάρτα SD. Αυτό γίνεται με την εντολή **df -h** ή καλύτερα με την **cat /proc/partitions**. Έστω πχ ότι είναι η _/dev/sdb1_.  
5\. Τώρα πρέπει να αποπροσαρτήσετε την κάρτα SD. Αυτό γίνεται με την εντολή  
**umount /dev/sdb1**.  
6\. Ήρθε η ώρα να δημιουργήσετε την κάρτα σας. Αυτό θα γίνει με την εντολή:  
**dd bs=1M if=ΟΝΟΜΑ_ΑΡΧΕΙΟΥ of=/dev/sdb**  
  
**ΔΩΣΤΕ ΠΡΟΣΟΧΗ:**  
\- Η εντολή δουλεύει είτε αν έχετε δώσει su.  
\- Την συσκευή σας όπως την αναγνωρίζει ο υπολογιστής σας /dev/sdb.  
\- Το αρχείο όπως το έχετε αποσυμπιέσει και στον φάκελο που το έχετε αποσυμπιέσει.  
\- Επειδή δεν δείχνει την πρόοδο της εγγραφής, θα αργήσει να τελειώσει. Σε περίπτωση που κολλήσει, μπορείτε να το σταματήσετε ανοίγοντας άλλο τερματικό και δώσετε ως διαχειριστές την εντολή _pkill -USR1 -n -x dd_.  
  
7\. Θα πρέπει να δώσετε την εντολή **sync** για να μπορέσετε να εξάγετε την κάρτα SD και να την χρησιμοποιήσετε.  
  
Αυτό ήταν. Τώρα μπορείτε να το διασκεδάσετε.  
  
Με την πρώτη εκκίνηση, θα πρέπει να διαμορφώσετε το σύστημά σας:  
Στην αρχή αποδέχεστε την άδεια χρήστης.  
![](http://dl.dropbox.com/u/20413076/raspberry/fedora/licence.jpg)  
  
Ρυθμίστε την ώρα.  
![](http://dl.dropbox.com/u/20413076/raspberry/fedora/time_zone.jpg)  
  
και συνεχίστε τις ρυθμίσεις. Δυστυχώς επειδή χρησιμοποιούσα την παλιά μου τηλεόραση, δεν έφτανε να πατήσω τα κουμπιά και δεν μπόρεσα να ρυθμίσω τα πάντα.  
  
Δείτε και ένα βίντεο:  

<iframe width="560" height="315" src="http://www.youtube.com/embed/6I7jCSWdRLQ" frameborder="0" allowfullscreen></iframe>
