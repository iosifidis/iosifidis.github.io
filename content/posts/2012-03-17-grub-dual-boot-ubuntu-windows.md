---
title: "Πως να προσθέσετε στο GRUB την dual boot διανομή σας (πχ Ubuntu)-windows"
date: 2012-03-17T15:57:00.003Z
lastmod: 2012-03-17T16:05:42.050Z
slug: "grub-dual-boot-ubuntu-windows"
categories:
  - "Ubuntu"
  - "updategrub"
  - "opensuse-gr"
  - "grub"
  - "dualboot"
  - "windows"
  - "openSUSE"
author: "Efstathios Iosifidis"
---

Υπάρχει ο εύκολος τρόπος του updategrub όπως τις περισσότερες διανομές. Οι εντολές που πρέπει να δώσετε είναι οι εξής:  
  
su -l  
  
```bash
zypper ar http://download.opensuse.org/repositories/home:/please_try_again/openSUSE_12.1/ PTA
```
  
```bash
zypper refresh -r PTA
```
  
```bash
zypper in updategrub
```
  
updategrub -i  
  
Διαβάστε περισσότερα  
[updategrub for openSUSE Legacy Grub (not update-grub!)](<http://forums.opensuse.org/english/get-technical-help-here/how-faq-forums/advanced-how-faq-read-only/458238-updategrub-opensuse-legacy-grub-not-update-grub.html#post2329167>)
