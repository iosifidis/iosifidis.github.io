---
title: "Εγκατάσταση Hewlett-Packard LaserJet P1006"
date: 2010-08-21T23:54:00Z
lastmod: 2013-09-20T09:11:37.029Z
slug: "hewlett-packard-laserjet-p1006_21"
categories:
  - "HP"
  - "P1006"
  - "LasetJet"
  - "printer"
featured_image: "/images/000webhost/fedora/hp_p1006/1.jpg"
author: "Efstathios Iosifidis"
---

![](http://di1.shopping.com/images1/pi/fd/72/6c/49445558-300x300-0-0_Hewlett+Packard+HP+LASERJET+P1006+PRINTER+266MHz+P.jpg)  
  
Στην έκδοση openSUSE 11.3, με πυρήνα:  
  
Linux diamond 2.6.33.6-147.fc13.i686.PAE #1 SMP Tue Jul 6 22:24:44 UTC 2010 i686 i686 i386 GNU/Linux  
[](<http://www.blogger.com/null>)  
θα πρέπει να ακολουθήσουμε κάποια βηματάκια για να εγκατασταθεί.  
  
1\. Καταργούμε τον εκτυπωτή μας.  
2\. Ανοίγουμε το τερματικό και δίνουμε την εντολή:  
  
  
su   
yum install hplip-gui  
  
Στη συνέχεια αφού εγκατασταθεί το hplip, δώστε την εντολή:  
  
su - -c "hp-setup"  
  
3\. Θα ανοίξει γραφικό περιβάλλον. Επιλέξτε USB και πατήστε Next.  
  
![](/images/000webhost/fedora/hp_p1006/1.jpg)  
  
4\. Θα μας βρει ποιον εκτυπωτή έχουμε. Πατήστε Next.  
  
![](/images/000webhost/fedora/hp_p1006/2.jpg)  
  
  
5\. Στο βήμα αυτό θα κατεβάσει τον οδηγό για τον εκτυπωτή.  
  
![](/images/000webhost/fedora/hp_p1006/3.jpg)  
  
  
6\. Συμφωνείτε με τους όρους.  
  
![](/images/000webhost/fedora/hp_p1006/4.jpg)  
  
7\. Στο βήμα αυτό θα τελειώσει την εγκατάσταση των οδηγών.  
  
![](/images/000webhost/fedora/hp_p1006/5.jpg)  
  
8\. Πατήστε το Add Printer και τελειώσατε με την εγκατάσταση.  
  
![](/images/000webhost/fedora/hp_p1006/6.jpg)  
  
Η παραπάνω διαδικασία δουλεύει με οποιονδήποτε εκτυπωτή HP έχετε.  
  
ΠΗΓΗ  
[How to set-up a HP printer](<http://forums.fedoraforum.org/showpost.php?p=1130407&postcount=4>)
