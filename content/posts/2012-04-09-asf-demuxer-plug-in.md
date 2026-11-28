---
title: "Εγκατάσταση ASF demuxer plug in"
date: 2012-04-09T18:29:00.002Z
lastmod: 2012-04-09T18:33:17.585Z
slug: "asf-demuxer-plug-in"
categories:
  - "multimedia"
  - "asf"
  - "codecs"
  - "totem"
author: "Efstathios Iosifidis"
---

Μερικές φορές όταν το totem ψάχνει να βρει το asf codec και σας επιστρέφει σφάλμα, κάντε το παρακάτω:  
  
1\. Με την εντολή στο τερματικό, δείτε αν έχετε εγκατεστημένο το asf  
  

> rpm -qi w32codec-all

  
  
Εάν σας επιστρέψει  
  

> package w32codec-all is not installed

  
  
τότε πρέπει να τα εγκαταστήσετε.  
  
2\. Αφού γίνετε υπερχρήστες (su), δώστε την εντολή:  
  

> zypper in w32codec-all libffmpeg0
