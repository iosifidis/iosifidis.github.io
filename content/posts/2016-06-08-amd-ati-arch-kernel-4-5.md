---
title: "Πυρήνας 4.5 και κάρτες γραφικών AMD/ATI στο Arch Linux"
date: 2016-06-08T12:19:00.001Z
lastmod: 2016-06-08T12:19:13.117Z
slug: "amd-ati-arch-kernel-4-5"
categories:
  - "kernel 4.5"
  - "amd"
  - "Arch Linux"
  - "kernel"
  - "ati"
featured_image: "https://upload.wikimedia.org/wikipedia/commons/7/74/Arch_Linux_logo.svg"
author: "Efstathios Iosifidis"
---

![](https://upload.wikimedia.org/wikipedia/commons/7/74/Arch_Linux_logo.svg)  
Με τον πυρήνα 4.5 δεν δουλεύουν ορισμένες κάρτες γραφικών πχ  
  
Advanced Micro Devices, Inc. [AMD/ATI] Wrestler [Radeon HD 7340] [1002:9808]  
Άλλες φορές ανοίγει ο υπολογιστής μέχρι το σημείο όπου θα σηκωθεί το γραφικό περιβάλλον, άλλες φορές μόλις ξεκινήσει να φορτώνει τον πυρήνα (το έχω δει σε openSUSE, σε Debian και σε Arch Linux).  
  
Βρήκα στο forum το [AMD APU fails to boot with kernel 4.5](<https://bbs.archlinux.org/viewtopic.php?id=211365>).  
  
Τι μας λέει; Πρέπει να βάλουμε σε blacklist το **sp5100_tco**.  
  
Αναφέρει ότι μπορείτε να το εισάγετε στο αρχείο **/etc/modprobe.d/blacklist.conf** ή καλύτερα να το εισάγετε στον πυρήνα στον boot loader δηλαδή δώστε την εντολή:  
  
```bash
sudo nano /boot/grub/grub.cfg
```

και εισάγετε στο τέλος του πυρήνα το εξής:  
  
modprobe.blacklist=sp5100_tco  
Ο πυρήνας 4.6, δούλεψε και χωρίς αυτό.
