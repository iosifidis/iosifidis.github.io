---
title: "Πανεύκολη εγκατάσταση Arch Linux με έτοιμο script"
date: 2014-02-18T09:46:00.002Z
lastmod: 2021-02-20T21:46:17.829Z
slug: "arch-linux-script-aui"
categories:
  - "Arch Linux"
  - "aui"
  - "script"
featured_image: "/images/arch/Archlinux-logo.png"
author: "Efstathios Iosifidis"
---

![Πανεύκολη εγκατάσταση Arch Linux με έτοιμο script](/images/arch/Archlinux-logo.png)  
Έχουμε δει στο παρελθόν την [εγκατάσταση βήμα βήμα](</2013/09/arch-linux-egatastasi.html>). Όμως πως θα σας φαινόταν εάν σας έλεγα ότι μπορείτε να εγκαταστήσετε το Arch Linux πολύ εύκολα με το script AUI. Εντάξει, δεν είναι δα και γραφική εγκατάσταση όπως έχετε συνηθίσει από το Ubuntu, αλλά είναι ίσως ότι πιο εύκολο έχω συναντήσει.  
  
1\. Αφού εκκινήσετε το σύστημα με ένα livecd ή liveusb, αναβαθμίστε με την εντολή:  
  
```bash
pacman -Syu
```
  
2\. Εγκαταστήστε το git.  
  
```bash
pacman -S git
```
  
3\. Κατεβάστε το script με το git.  
  
```bash
git clone git://github.com/helmuthdu/aui
```
  
4\. Μπείτε στον φάκελο.  
  
cd aui  
  
και εκτελέστε το script  
  
./ais  
  
και ακολουθείτε βήμα βήμα την εγκατάσταση.  
  
Δείτε το βίντεο για να καταλάβετε πόσο εύκολο είναι να εγκατασταθεί ένα πλήρες λειτουργικό σύστημα.  
  

<iframe width="560" height="315" src="//www.youtube.com/embed/TLh44czUea0" frameborder="0" allowfullscreen></iframe>
