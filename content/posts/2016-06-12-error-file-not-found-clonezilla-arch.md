---
title: "Σφάλμα \"error: file not found\" μετά από μεταφορά με το Clonezilla"
date: 2016-06-12T08:49:00.002Z
lastmod: 2016-07-04T08:12:26.907Z
slug: "error-file-not-found-clonezilla-arch"
categories:
  - "grub"
  - "arch linux"
  - "Clonezilla"
featured_image: "https://upload.wikimedia.org/wikipedia/commons/7/74/Arch_Linux_logo.svg"
author: "Efstathios Iosifidis"
---

![](https://upload.wikimedia.org/wikipedia/commons/7/74/Arch_Linux_logo.svg)  
Πραγματοποίησα μια μεταφορά του λειτουργικού Arch Linux από ένα δίσκο σε έναν άλλο με τη χρήση του Clonezilla. Ο νέος δίσκος άνοιξε αλλά μου έγραφε το εξής σφάλμα:  
  
Grub loading...  
error: file not found  
error: file not found  
error: file not found  
  
Loading Linux ck kernel...  
Loading initramfs...  
  
Press any key to continue...  
Πατώντας ένα πλήκτρο, συνέχιζε και άνοιγε κανονικά.  
  
Αυτό που έκανα είναι να δώσω τις παρακάτω εντολές:  
  
# modprobe dm-mod  
# grub-install --recheck /dev/sda  
# grub-mkconfig -o /boot/grub/grub.cfg  
και το πρόβλημα λύθηκε.
