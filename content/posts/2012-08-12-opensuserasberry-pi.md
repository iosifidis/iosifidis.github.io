---
title: "openSUSE@Raspberry PI"
date: 2012-08-12T09:14:00Z
lastmod: 2017-08-14T08:29:27.871Z
slug: "opensuserasberry-pi"
categories:
  - "opensuse-gr"
  - "raspberry"
  - "ARM"
  - "raspberry pi"
featured_image: "/images/nextcloud/piou%20case.JPG"
author: "Efstathios Iosifidis"
---

![](https://www.rosehosting.com/blog/wp-content/uploads/2012/04/open-suse-logo.png)Το [openSUSE](<http://www.opensuse.org>) δεν θα μπορούσε να λείπει από την τεχνολογία ARM. Αυτή την εποχή η ανάπτυξη της τεχνολογίας έχει επικεντρωθεί στο [Pandaboard](<http://pandaboard.org/>) που έχει μεγαλύτερης γενιάς επεξεργαστή ARM από το Raspberry Pi (το Raspberry Pi επέλεξε τον παλιότερο λόγω κόστους).  
Ο **Bernhard M. Wiedemann** (από τα γραφεία της SuSE στη Νυρεμβέργη), κατάφερε και δημιούργησε ένα img αρχείο. Μου το έστειλε για να δημιουργήσουμε την κάρτα στο [Summer Camp](<http://stathisuse.blogspot.gr/2012/07/2-opensuse-collaboration-summer-camp.html>)  
  
Πάμε να δούμε πως δημιουργείται η κάρτα. Η διαδικασία που ακολουθήθηκε, περιγράφηκε και στη δημοσίευση για το [Raspbian](<http://stathisuse.blogspot.gr/2012/08/raspberrydebianraspbian-raspberry-pi.html>).  
1\. Καταρχήν κατεβάστε την τρέχουσα έκδοση [raspberrypi-opensuse-20120810.img.gz](<http://zq1.de/~bernhard/linux/opensuse/raspberrypi-opensuse-20120810.img.gz>). Για νέες εκδόσεις, πρέπει να βλέπετε στην ιστοσελίδα του [Bernhard](<http://zq1.de/~bernhard/linux/opensuse/>).  
2\. Αποσυμπιέστε το αρχείο (είτε με γραφικό τρόπο, είτε με τερματικό).  
3\. Εισέλθετε στον αποσυμπιεσμένο φάκελο με το τερματικό.  
4\. Πρέπει να δείτε πως αναγνωρίζει το σύστημά σας την κάρτα SD. Αυτό γίνεται με την εντολή **df -h** ή καλύτερα με την **cat /proc/partitions**. Έστω πχ ότι είναι η _/dev/sdb1_.  
5\. Τώρα πρέπει να αποπροσαρτήσετε την κάρτα SD. Αυτό γίνεται με την εντολή  
**umount /dev/sdb1**.  

<!--more-->

6\. Ήρθε η ώρα να δημιουργήσετε την κάρτα σας. Αυτό θα γίνει με την εντολή:  
**dd bs=1M if=raspberrypi-20120810.img of=/dev/sdb**  
  
**ΔΩΣΤΕ ΠΡΟΣΟΧΗ:**  
\- Η εντολή δουλεύει είτε αν έχετε δώσει su.  
\- Την συσκευή σας όπως την αναγνωρίζει ο υπολογιστής σας /dev/sdb.  
\- Το αρχείο όπως το έχετε αποσυμπιέσει και στον φάκελο που το έχετε αποσυμπιέσει.  
\- Επειδή δεν δείχνει την πρόοδο της εγγραφής, θα αργήσει να τελειώσει. Σε περίπτωση που κολλήσει, μπορείτε να το σταματήσετε ανοίγοντας άλλο τερματικό και δώσετε ως διαχειριστές την εντολή _pkill -USR1 -n -x dd_.  
  
7\. Θα πρέπει να δώσετε την εντολή **sync** για να μπορέσετε να εξάγετε την κάρτα SD και να την χρησιμοποιήσετε.  
  
Αυτό ήταν. Τώρα μπορείτε να το διασκεδάσετε.  
  
Μην ξεχνάτε:  
Για εισαγωγή στο σύστημα θα πρέπει να χρησιμοποιήσετε τους κωδικούς  
**Username: root**   
**Password: linux**  
  
  
Επειδή το δοκίμασα στην παλιά μου τηλεόραση, σας δίνω μια εικόνα:  
![](https://www.dropbox.com/s/dekmg7yzo8jmstr/opensuse.jpg?raw=1)  
  
Αν δεν μπορείτε να διαβάσετε τα γραμματάκια, γράφει:  

> # cat /etc/*release  
>  openSUSE 12.3 Milestone 0 (armv5tel)  
>  VERSION = 12.3  
>  CODENAME = Mantis  
>  NAME=openSUSE  
>  VERSION="12.3 Milestone 0 (Mantis)"  
>  VERSION_ID="12.3milestone0"  
>  PRETTY_NAME="openSUSE 12.3 Milestone 0 (Mantis) (armv5tel)"  
>  ID=opensuse  
>  ANSI_COLOR="0;32"  
>  CPE_NAME="cpe:/o:opensuse:opensuse:12.3"

  
  
![](/images/nextcloud/piou%20case.JPG)  
  
Για περισσότερες πληροφορίες για την τεχνολογία ARM, μπορείτε να βρείτε στο [Portal:ARM](<http://en.opensuse.org/Portal:ARM>) στο wiki του openSUSE (ή στα [Ελληνικά](<http://el.opensuse.org/Portal:ARM>), όπως μεταφράστηκε για λογαριασμό του Google Code In).  
Τέλος μπορείτε να γραφτείτε στην mailing list στέλνοντας ένα κενό mail στο  
_opensuse-arm+subscribe AT opensuse ΤΕΛΕΙΑ org_  
και να ακολουθήσετε την διαδικασία εγγραφής.  
Μπορείτε να δείτε το [αρχείο της λίστας](<http://lists.opensuse.org/opensuse-arm/>).
