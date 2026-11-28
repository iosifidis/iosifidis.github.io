---
title: "Χρήση του αποθηκευτικού Yandex.Disk των 10GB σε όλες τις διανομές"
date: 2013-10-30T17:05:00.001Z
lastmod: 2013-11-05T12:50:44.565Z
slug: "yandexdisk-10gb"
categories:
  - "Ubuntu"
  - "yandex"
  - "WebDav"
  - "opensuse-gr"
  - "nautilus"
  - "Gnome"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/logos/yandex.png"
author: "Efstathios Iosifidis"
---

[![](https://dl.dropboxusercontent.com/u/20413076/logos/yandex.png)](<https://disk.yandex.com/invite/?hash=8CKSUBTG>)  
  
Έχουμε δει πως να εγκαταστήσουμε και να χρησιμοποιήσουμε το [Yandex.Disk](<https://disk.yandex.com/invite/?hash=8CKSUBTG>) στην [διανομή Arch Linux](</2013/10/10gb-yandexdisk-arch-linux.html>). Εδώ θα δούμε πως μπορείτε να χρησιμοποιήσετε τον χώρο που σας δίνεται και σε άλλες διανομές.  
  
Καταρχήν εγγραφείτε στην υπηρεσία [Yandex](<https://disk.yandex.com/invite/?hash=8CKSUBTG>). Σας παρέχει και mail.  
  
**Συγχρονισμός φακέλου**  
  
Θα βρείτε τα αρχεία για τις διανομές Ubuntu/Fedora/openSUSE υπάρχουν στην διεύθυνση <http://repo.yandex.ru/yandex-disk/>.  
  
Αφού εγκαταστήσετε το αρχείο της διανομής σας, θα χρειαστεί να εκτελέσετε στο τερματικό την εντολή:  
yandex-disk setup   
  

<!--more-->

Θα σας ζητηθεί να δώσετε username/password. Θα δημιουργηθεί ένας φάκελος που θα συγχρονίζει με το δίκτυο.  
  
**Χρήση WebDav με το Nautilus**  
  
Εάν δεν θέλετε να έχετε ένα φάκελο με τα αρχεία σας τοπικά αλλά να αποθηκεύονται όλα στο δίκτυο, τότε μπορείτε να χρησιμοποιήσετε το [WebDav με το Nautilus](<http://help.yandex.com/disk/webdav/webdav-linux.xml>). Πως θα γίνει αυτό;  
  
1\. Πατήστε Σύνδεση με εξυπηρετητή:  
  
![](http://help.yandex.com/disk/image/ubuntu-connect.png)  
  
2\. Θα σας ζητηθεί να δώσετε μια διεύθυνση. Θα πρέπει να έχει τη μορφή  
  
davs://@webdav.yandex.com:443    
  
![](http://help.yandex.com/disk/image/webdav-linux-2.png)  
  
3\. Στο σημείο αυτό θα σας ζητηθεί το συνθηματικό σας. Επιλέξτε να το θυμάται για πάντα  
  
![](http://help.yandex.com/disk/image/webdav-linux-3.png)  
  
Και έχετε πλέον συνδεθεί... ![](http://help.yandex.com/disk/image/webdav-linux-4.png)  
  
Σημαντική λεπτομέρεια, για να μην κάνετε όλη την διαδικασία από την αρχή (θα θυμάται μόνο την διεύθυνση), μπορείτε να πατήσετε δεξί πλήκτρο επάνω στον δίσκο-φάκελο που δημιουργήθηκε και να επιλέξετε προσθήκη σελιδοδείκτη.
