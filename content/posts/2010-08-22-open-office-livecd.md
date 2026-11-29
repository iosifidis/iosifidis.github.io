---
title: "Εγκατάσταση Open Office σε εγκατάσταση από LiveCD"
date: 2010-08-22T19:23:00Z
lastmod: 2012-09-10T19:42:42.120Z
slug: "open-office-livecd"
categories:
  - "open office"
  - "livecd"
author: "Efstathios Iosifidis"
---

Όταν κάνει κάποιος εγκατάσταση από LiveCD, τότε θα παρατηρήσει ότι δεν έχει εγκατεστημένο το OpenOffice. Για να εγκατασταθεί, μπορεί να δώσει από τερματικό την εντολή:  
  
su  

```bash
yum groupinstall "Office/Productivity"
```
  
Εναλλακτικά, μπορείτε να δώσετε  
  
```bash
yum -y install openoffice.org*
```
  
Αλλά αυτό θα εγκαταστήσει όλο το openoffice που είναι περίπου 687ΜΒ. Οπότε μπορείτε απλά να δώσετε:  
  
```bash
yum -y install openoffice.org-writer openoffice.org-impress openoffice.org-base openoffice.org-calc openoffice.org-draw openoffice.org-math
```
