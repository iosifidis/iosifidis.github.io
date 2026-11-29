---
title: "Δημιουργία Multiboot USB, συνέχεια--> Προσθήκη Hirens"
date: 2016-10-11T18:52:00Z
lastmod: 2017-07-07T21:13:31.775Z
slug: "multiboot-usb-hirens"
categories:
  - "bootable USB"
  - "liveusb"
  - "USB"
  - "opensuse-gr"
  - "hirens"
  - "multiboot"
  - "openSUSE"
featured_image: "https://www.dropbox.com/s/9mwva46cergyjq0/opensuse_usb.jpg?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/9mwva46cergyjq0/opensuse_usb.jpg?raw=1)  
Είδαμε σε [προηγούμενη ανάρτηση](</2015/05/script-multi-liveusb-opensuse.html>) πως μπορούμε να φτιάξουμε ένα multiboot usb, να βάλουμε πολλές διανομές σε ένα μεγάλο USB. Το πλεονέκτημα του τρόπου αυτού είναι ότι κάθε φορά που έχουμε νέα έκδοση του ISO, απλά αλλάζουμε το αρχείο ISO διατηρώντας το ίδιο όνομα.  
  
Ένα εργαλείο που χρειάζεται πολύ στους "κομπιουτεράδες" φίλους μας είναι το ISO του Hirens. Για το τι περιέχει, μπορείτε να δείτε στην διεύθυνση <http://www.hirensbootcd.org/>.  
  
Πάμε να δούμε πως μπορούμε να βάλουμε το Hirens αφού έχουμε προσθέσει όλα τα ISO με τον τρόπο που παρουσιάζεται στην αρχική δημοσίευση.   
  
1\. Κατεβάστε το ISO (προς το παρόν αυτή είναι η έκδοση).  
  
```bash
wget http://www.hirensbootcd.org/files/Hirens.BootCD.15.2.zip
```
  
2\. Αποσυμπιέστε το αρχείο **Hirens.BootCD.15.2.zip**.  
  
3\. Ανοίξτε το ISO με το πρόγραμμα αποσυμπίεσης. Αυτό που χρειάζεται είναι να αποσυμπιέσετε τον φάκελο **HBCD**.  
  
![](https://www.dropbox.com/s/2rt4ya17dleozum/1.jpg?raw=1)  
4\. Αντιγράψτε τον φάκελο **HBCD** μέσα στο root του USB που έχετε δημιουργήσει (δείτε προηγούμενη ανάρτηση).  
  
5\. Μπείτε μέσα στον φάκελο **HBCD/Dos/** και αποσυμπιέστε το αρχείο **dos.gz**. Θα εμφανιστεί το αρχείο **dos.img**  
  
![](https://www.dropbox.com/s/wswmyrq60j5rhi6/2.jpg?raw=1)  
6\. _Προσαρτήστε_ το αρχείο **dos.img** (υπάρχει το Disk Image Mounter) και αντιγράψτε το αρχείο **grub.exe** στο root του USB.  
  
![](https://www.dropbox.com/s/0ilysl60hy68iz9/3.jpg?raw=1)  
7\. Το USB σας πρέπει να περιέχει τους καταλόγους και αρχεία:  
  
boot  
HBCD  
iso  
grub.exe   
  
![](https://www.dropbox.com/s/bicnwc9c0gmpa49/4.jpg?raw=1)  
8\. Τώρα πρέπει να εισάγετε το menuentry για το Hirens στο grub.cfg.  
  
menuentry "HIRENS TOOLS" {   
linux16 /grub.exe —config-file="find —set-root /HBCD/menu.lst; configfile /HBCD/menu.lst"   
}   
  
(linux16 έως menu.lst" είναι μία γραμμή)  
  
Πηγές  
[AskUbuntu](<http://askubuntu.com/questions/146127/how-do-i-create-a-bootable-usb-on-ubuntu-from-hirens-boot-cd-iso-for-windows/598974#598974>)  
[Powerful USB stick : Grub2 booting Mint, Tails and Hirens + (storages NTFS and ext4 LUKS encrypted)](<http://dann.com.br/grub2-multiboot-usb-linux-mint-tails-and-hirens-boot-cd-luks-encrypted-partition/>)
