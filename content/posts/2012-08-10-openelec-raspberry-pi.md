---
title: "OpenELEC στο Raspberry Pi"
date: 2012-08-10T18:40:00Z
lastmod: 2013-01-04T09:03:15.765Z
slug: "openelec-raspberry-pi"
categories:
  - "pi"
  - "raspberry"
  - "OpenELEC"
  - "ARM"
  - "raspberry pi"
featured_image: "/images/nextcloud/piou%20case.JPG"
author: "Efstathios Iosifidis"
---

![](http://wiki.openelec.tv/images/7/79/Openelec_logo_transp_270x135.png) Όπως πιθανό να γνωρίζετε, έχω αποκτήσει το [Raspberry Pi](<http://www.raspberrypi.org/>)  
  
![](/images/nextcloud/piou%20case.JPG)   
Αρχίσανε οι δοκιμές λοιπόν. Μια από τις διανομές που μου άρεσε ήταν η [OpenELEC](<http://wiki.openelec.tv/index.php?title=Main_Page>) (δείτε την [επίσημη ιστοσελίδα](<http://openelec.tv/>) τους). Στην ουσία έχει στημένο το XMBC και μετατρέπει το Raspberry Pi σε home theatre.  
  
Ωραία, πως εγκαθίστανται αυτά; Δεν έχω ιδέα. Ακολούθησα τις οδηγίες από το [wiki](<http://wiki.openelec.tv/index.php?title=Installing_OpenELEC_on_Raspberry_Pi>). Θα τα αναλύσω εν συντομία.  
  
1\. Κατεβάστε την τελευταία έκδοση από [εδώ](<http://sources.openelec.tv/tmp/image/openelec-rpi/>).  
  
2\. Αφού το κατεβάσετε, μετακινηθείτε στον φάκελο που το αποθηκεύσατε, πχ ****  
**cd /home/username/Downloads**  
  
3\. Αποσυμπιέστε το αρχείο  
**tar xvf OpenELEC-RPi.arm-devel-20120606162014-r11258.tar.bz2**  
  
4\. Εισέλθετε στον αποσυμπιεσμένο φάκελο  
**cd /home/username/Downloads/OpenELEC-RPi.arm-devel-20120606162014-r11258**  
  
5\. Βάλτε την SD κάρτα. Πρέπει να βρείτε πως την αναγνωρίζει. Ένας τρόπος είναι μέσω τερματικού, με την εντολή **dmesg | tail**. Άλλος είναι αν χρησιμοποιείτε το Gparted. Πρέπει να είναι της μορφής **/dev/sdb**.  
  
6\. Δώστε την εντολή  
**sudo ./create_sdcard /dev/sdb**  
  
Η εντολή θα διαγράψει ότι έχετε στην κάρτα και θα γράψει το λειτουργικό.  
  
Είναι περίπου στα 80-100ΜΒ. Είστε έτοιμοι.  
  
Μπορείτε να βάλετε την κάρτα στο Raspberry Pi και να διασκεδάσετε.  
  
Σε περίπτωση που θέλετε να μπείτε με SSH, θα χρειαστείτε:  
**username: root**  
**password: openelec**  
  
Δείτε ένα βίντεο:  

<iframe width="420" height="315" src="http://www.youtube.com/embed/Ao0JmzVhQro" frameborder="0" allowfullscreen></iframe>
