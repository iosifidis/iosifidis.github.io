---
title: "Εγκατάσταση Cosmote Internet on the go (ZTE MF110)"
date: 2011-01-19T17:29:00Z
lastmod: 2017-09-23T17:18:50.584Z
slug: "cosmote-internet-on-go-zte-mf110"
categories:
  - "cosmote"
  - "openSUSE"
  - "opensuse-gr"
  - "ZTE"
  - "MF110"
  - "MF636"
featured_image: "https://www.dropbox.com/s/bqwxjgn8jkejrf3/cosmote.png?raw=1"
author: "Efstathios Iosifidis"
---

Πρόσφατα μου έδωσε μια φίλη μου τον υπολογιστή της να εγκαταστήσω Linux.  
Ήθελε πρώτα να δούμε αν δουλεύει το modem της και μετά να το εγκαταστήσουμε στο Linux.  
Δοκίμασα πολλά. Πιο κατατοπιστική ήταν η περιγραφή στο [blog](<http://serafeimk.blogspot.com/2010/11/ubuntu-1010-zte-mf-110.html>) για την 10.10.  
Στο openSUSE θέλει κάποια απλή ρύθμιση. Σας συμβουλεύω, το PIN να είναι τετραψήφιο.  
  
Το modem δουλεύει κανονικά και με το Livecd. Και να τα αποτελέσματα:  
  
Καταρχήν το modem έγραφε από έξω ZTE Corporation MF110 (στην πραγματικότητα έχει το M636). Η lsusb έδωσε το αποτέλεσμα  
  
Bus 001 Device 006: ID 19d2:0031 ONDA Communication S.p.A. ZTE MF636  
  
![](https://www.dropbox.com/s/bqwxjgn8jkejrf3/cosmote.png?raw=1)  

<!--more-->

  
Βάζω λοιπόν το USB σε μια θύρα.  
  
1\. Ανοίξτε το Network Connections>Mobile broadband. Στη συνέχεια επιλέξτε Add.  
  
Γράψτε   
  
Connection Name: COSMOTE  
Connect Automatically   
Number: *99***1#  
Username: user  
Password: pass  
PIN: το PIN που σας έδωσε η εταιρία.  
  
Πρέπει να μοιάζει με το παρακάτω:  
  
![](https://www.dropbox.com/s/n7bulrafmk4htct/2.png?raw=1)  
  
  
2\. Τέλεια. Περιμένετε λίγο μέχρι να συνδεθεί.  
  
![](https://www.dropbox.com/s/kutp0q188egfk7r/3.png?raw=1)  
  
  
3\. Έχετε συνδεθεί αν βλέπετε την παρακάτω εικόνα.  
  
![](https://www.dropbox.com/s/lvn6v7b79qc0sny/4.png?raw=1)  
  
  
4\. Είστε συνδεδεμένοι στο Internet. Μπορείτε να ανοίξετε τον browser σας.  
  
![](https://www.dropbox.com/s/4vbzkti9shv2u9i/5.png?raw=1)
