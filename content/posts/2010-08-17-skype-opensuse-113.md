---
title: "Εγκατάσταση Skype στην openSUSE 11.3"
date: 2010-08-17T16:14:00Z
lastmod: 2011-01-05T20:30:03.324Z
slug: "skype-opensuse-113"
categories:
  - "opensuse-gr"
  - "Skype"
  - "openSUSE"
author: "Efstathios Iosifidis"
---

Για να εγκαταστήσετε το Skype στην openSUSE 11.3 πρέπει να ακολουθήσετε τα παρακάτω βήματα.  
  
1\. Κατεβάστε το πρόγραμμα από την σελίδα [Skype](<http://www.skype.com/go/getskype-linux-beta-suse>).  
  
2\. Εγκαταστήστε το με διπλό κλικ.  
  
Αν το τρέξετε δεν θα ανοίξει. Τρέχοντας στο τερματικό, θα δείτε να σας γράφει:  
  
> skype  
skype: error while loading shared libraries: libpng12.so.0: cannot open shared object file: No such file or directory  

<!--more-->

  
Οπότε σε τερματικό, δώστε την εντολή:  
  
su  
# zypper in libpng12.so.0  
  
Τώρα θα σας ανοίξει κανονικά.
