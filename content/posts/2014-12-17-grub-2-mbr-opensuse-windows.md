---
title: "Επαναφορά του Grub 2 (MBR) στο openSUSE, μετά από εγκατάσταση Windows"
date: 2014-12-17T13:00:00Z
lastmod: 2017-07-07T21:24:23.372Z
slug: "grub-2-mbr-opensuse-windows"
categories:
  - "opensuse-gr"
  - "grub"
  - "openSUSE"
  - "MBR"
featured_image: "https://www.dropbox.com/s/anhmgd91ylak9a8/geeko-head-black.png?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/anhmgd91ylak9a8/geeko-head-black.png?raw=1)  
Σε όλους τους χρήστες συνιστώ, να εγκαταστήσουν πρώτα τα Windows και μετά την διανομή τους, ώστε η διανομή Linux να "δει" την εγκατάσταση Windows και να την εισάγει στο Grub. Όμως υπάρχουν περιπτώσεις που η εγκατάσταση Windows γίνεται ακατάσταση και χρειάζεται να εγκαταστήσετε ξανά τα windows. Αυτό θα έχει συνέπεια να εξαφανιστεί η εγκατάσταση Linux που έχετε.  
  
Όσον αφορά το openSUSE, για εκδόσεις από 13.1 και άνω (δεν έχω δοκιμάσει στην 12.3 αλλά πιστεύω θα ισχύει το ίδιο), μπορείτε να επαναφέρετε το Grub είτε με ένα LiveDVD (αυτό δοκίμασα εγώ) είτε με το δισκάκι Repair.  
  
Ανοίξτε ένα τερματικό και δώστε τις εντολές:  
  
Αρχικά ανακτήστε δικαιώματα (δεν απαιτείται για το δισκάκι Rescue System):  
  
sudo -i  
  
Βρείτε σε ποια κατάτμηση έχετε το κυρίως linux σύστημα εγκατεστημένο πχ /dev/sda3:  
  
fdisk -l  
  
Μετά δώστε με την σειρά τις εντολές (με την προϋπόθεση ότι το σύστημά σας είναι /dev/sda3) :  
  
mount /dev/sda3 /mnt  
mount --bind /dev /mnt/dev  
mount --bind /proc /mnt/proc  
mount --bind /sys /mnt/sys  
  
Εάν η προετοιμασία ήταν επιτυχημένη, προχωρήστε στις εντολές:  
  
chroot /mnt  
grub2-install /dev/sda  
exit  
  
Εάν όλα ήταν επιτυχημένα, δώστε την εντολή:  
  
reboot
