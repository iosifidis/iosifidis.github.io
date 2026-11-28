---
title: "Επίλυση προβλημάτος ήχου στο Karmic (Kubuntu 9.10)"
date: 2009-11-25T11:54:00Z
lastmod: 2012-09-10T19:41:16.569Z
slug: "karmic-kubuntu-910"
categories:
  - "9.10"
  - "kubuntu"
author: "Efstathios Iosifidis"
---

Αφορμή για αυτό τον οδηγό ήταν τα παράπονα φίλων μου ότι δεν έχουν ήχο. Έψαξα και βρήκα ένα πολύ ενημερωτικό site που μπορεί να λύσει αρκετά προβλήματα.  
  
Δείτε εδώ  
<https://wiki.kubuntu.org/DebuggingSoundProblems/KarmicCaveats>  
  
Βασικά το πρόβλημα ήταν ότι μονο οι εφαρμογές του KDE είχαν ήχο. Οι άλλες εφαρμογές όπως VLC, Firefox ήταν μουγγές. Δείτε λίγο τα βήματα που ακολουθήσαμε:  
  
1\. Αναβαθμίστε το Alsa. Από το wiki:  
  
Εγκαταστήστε το πακέτο "[linux-backports-modules-alsa-karmic-generic](<http://apt://linux-backports-modules-alsa-karmic-generic>)" (ή "[linux-backports-modules-alsa-karmic-server](<http://apt://linux-backports-modules-alsa-karmic-server>)" για την έκδοση Ubuntu Server). Για να εφαρμοστούν οι αλλαγές πρέπει να επανεκκινήσετε.  
  
2\. Εγκαταστήστε την τελευταία έκδοση Pulseaudio. Σε τερματικό δώστε:  
  

> sudo add-apt-repository ppa:ubuntu-audio-dev/ppa  
> sudo apt-get update  
> sudo apt-get install pulseaudio

  
  
3\. Επανεκκινήστε  
  
4\. Ανοίξτε ΡΥΘΜΙΣΕΙΣ ΣΥΣΤΗΜΑΤΟΣ>ΕΙΚΟΝΕΣ ΚΑΙ ΗΧΟΣ, και επιλέξτε Pulse σε όλες τις κατηγορίες.  
  
ΠΗΓΕΣ:  
<https://wiki.kubuntu.org/DebuggingSoundProblems/KarmicCaveats>  
<http://drowninginbugs.blogspot.com/2009/10/caveats-for-audio-in-910.html>  
<https://bugs.launchpad.net/ubuntu/+source/alsa-lib/+bug/396558>
