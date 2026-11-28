---
title: "Εγκατάσταση Sugar on a Stick με το ZyX-LiveInstaller"
date: 2010-06-04T22:42:00Z
lastmod: 2012-09-10T19:42:42.274Z
slug: "sugar-on-stick-zyx-liveinstaller"
categories:
  - "sugar"
  - "flash"
featured_image: "http://dl.dropbox.com/u/20413076/fedora/sugar/Zyx-banner.png"
author: "Efstathios Iosifidis"
---

![](http://dl.dropbox.com/u/20413076/fedora/sugar/Zyx-banner.png)  
  
Μπορείτε να κατεβάσετε το Sugar on a stick από [εδώ](<http://spins.fedoraproject.org/soas/#downloads>) και στη συνέχεια είτε να το κάψετε σε ενα δισκάκι, είτε να φτιάξετε ενα livecd μέσα από το πρόγραμμα [LiveUSB creator](</2010/02/liveusb-fedora-12.html>).  
  
Σε συνέχεια της αναφοράς στο [post](<http://forum.greeklug.gr/viewtopic.php?f=45&t=536&p=2441#p2441>), αν σας αρέσει το περιβάλλον και θέλετε να το εγκαταστήσετε σε ενα υπολογιστή, θα πρέπει να χρησιμοποιήσετε το εργαλείο ZyX-Liveinstaller.  
  
![](https://dl.dropbox.com/u/20413076/fedora/sugar/1.jpg)  
  
BHMATA  
  
1\. Σε τερματικό του SOAS δώστε:  
  

> su  
> yum install zyx-liveinstaller gparted

  
  
Συνήθως το zyx-installer είναι εγκατεστημένο. Το gparted θα το χρειαστείτε για να διαμορφώσετε τα partition αν χρειαστείτε.  
  
2\. Για να τρέξετε το ZyX-LiveInstaller ανοίξτε το τερματικό και τρέξτε:  
  

> zyx-liveinstaller

  
  
3\. Θα χρειαστεί να χρησιμοποιήσετε το gparted για να φτιάξετε τον χώρο partitions.  
Αυτά που θα χρειαστείτε είναι  
  
Νεο Πρωτεύον partition: swap το οποίο θα έχει 1-2 φορές μέγεθος της μνήμης RAM του συστήματός σας.  
Νεο Πρωτεύον partition: ext4 με χώρο 200MB το οποίο θα είναι το /boot. Για να λειτουργήσει θέλει μέγεθος πάνω από 45MB.  
Νέο Πρωτεύον paritition: ext4 το οποίο θα είναι το /. Το μέγεθος θέλει να είναι πάνω από 2GB.  
Πατήστε το Edit/Apply All Operations για να πάρει τις αλλαγές.  
Βγείτε από το gparted για να συνεχίσετε την εγκατάσταση.  
  
4\. Συνεχίστε την εγκατάσταση με το Zyx-LiveInstaller:  
Θα συνεχίσετε με τον απλοποιημένο οδηγό, επιλέγοντας τα partition / (root), /boot και swap.  
  
Αυτά που θα σας ζητήσει είναι:  
next-choose root volume (επιλέξτε το root και πατήστε επόμενο)  
select xxxxx-part2  
next -chose boot volume (επιλέξτε το /boot και πατήστε επόμενο)  
select xxxxx-part1  
next -chose swap volume (επιλέξτε το swap και πατήστε επόμενο)  
  
Θα ξεκινήσει η εγκατάσταση...  
  
Κατά τη διάρκεια της εγκατάστασης, μπορείτε να περιηγηθείτε το δισκάκι.  
  
![](https://dl.dropbox.com/u/20413076/fedora/sugar/2.jpg)  
  
Όταν τελειώσει, μπορείτε να βγάλετε το δισκάκι και να συνεχίσει να λειτουργεί το σύστημα.  
  
ΕΓΚΑΤΑΣΤΑΣΗ FLASH  
  
Αν και έχω την εντύπωση ότι έπαιζε βιντεάκια μετά την εγκατάσταση, βρήκα [αυτό το άρθρο](<http://wiki.laptop.org/go/Adobe_Flash>) σχετικά με την εγκατάσταση του Flash.  
  
1\. Σε τερματικό δώστε την εντολή για να γίνετε διαχειριστής:  
  

> su -l

  
  
2\. Μετά δώστε τις εντολές για να προστεθεί το Flash player:  
  

> wget http://fpdownload.macromedia.com/get/flashplayer/current/flash-plugin-10.0.45.2-release.i386.rpm  
> rpm -i flash-plugin-10.0.45.2-release.i386.rpm  
> exit

  
  
3\. Κάντε ένα τεστ ότι είναι εγκατεστημένο κανονικά βλέποντας την σελίδα [αυτή](<http://www.adobe.com/go/tn_15507>).  
  
ΣΗΜΕΙΩΣΗ: Για να αποφύγετε προβλήματα με το gnash, δώστε σε τερματικό:  
  

> su -l  
> yum remove gnash gnash-plugin

  
  
ΠΗΓΗ:  
[Adobe flash - OLPC  
](<http://wiki.laptop.org/go/Adobe_Flash>)  
  
  
![](https://dl.dropbox.com/u/20413076/fedora/sugar/3.jpg)
