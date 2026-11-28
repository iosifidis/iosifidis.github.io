---
title: "Εγκατάσταση AUR στο Arch Linux Raspberry Pi"
date: 2015-12-28T11:02:00.003Z
lastmod: 2021-02-20T21:28:07.799Z
slug: "aur-arch-linux-raspberry-pi"
categories:
  - "raspberry"
  - "arch linux"
  - "yaourt"
  - "AUR"
  - "raspberry pi"
featured_image: "/images/blogger/Arch_Linux_ARM_logo.png"
author: "Efstathios Iosifidis"
---

![Εγκατάσταση AUR στο Arch Linux Raspberry Pi](/images/blogger/Arch_Linux_ARM_logo.png)   
Αφού κάνουμε εγκατάσταση του λειτουργικού όπως αναφέρεται στην ιστοσελίδα για το [Raspberry 1](<http://archlinuxarm.org/platforms/armv6/raspberry-pi>) (Όνομα χρήστη **alarm** με κωδικό **alarm**. Όνομα διαχειριστή **root** με κωδικό **root**) ή το [Raspberry 2](<http://archlinuxarm.org/platforms/armv7/broadcom/raspberry-pi-2>) (ισχύει το ίδιο με τους κωδικούς), ορίζουμε μια [στατική IP](</2015/05/static-ip-on-arch-linux.html>),  
  
Επόμενη κίνηση είναι να προσθέσουμε το αποθετήριο της κοινότητας [AUR](<https://aur.archlinux.org/>).  
  
Πρώτα εγκαταστήστε τα παρακάτω:  
$ pacman -S wget fakeroot  
στην συνέχεια εγκαταστήστε ως χρήστης  
$ curl -O [ https://aur.archlinux.org/cgit/aur.git/snapshot/package-query.tar.gz](<https://www.dropbox.com/s/tz0qj20eh4oqlks/package-query.tar.gz?raw=1>)  
$ tar -xvzf package-query.tar.gz  
$ cd package-query  
$ makepkg -si  
  
και τέλος εγκαταστήστε το yaourt:  
  
Προσθέστε στο τέλος του pacman.conf  
  
nano /etc/pacman.conf  
  
την γραμμή  
  
[archlinuxfr]  
SigLevel = Never  
Server = http://repo.archlinux.fr/arm  
  
και εγκαταστήστε  
  
pacman -Sy yaourt  
  
τέλος απενεργοποιήστε το αποθετήριο **archlinuxfr** που προσθέσατε.
