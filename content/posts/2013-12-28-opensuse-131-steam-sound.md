---
title: "Διόρθωση ήχου στο Steam για την έκδοση openSUSE 13.1 [BINTEO]"
date: 2013-12-28T11:23:00Z
lastmod: 2014-01-08T19:37:55.549Z
slug: "opensuse-131-steam-sound"
categories:
  - "opensuse-gr"
  - "13.1"
  - "steam"
  - "openSUSE"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/opensuse/steam/Steam.png"
author: "Efstathios Iosifidis"
---

![Steam](https://dl.dropboxusercontent.com/u/20413076/opensuse/steam/Steam.png)   
  
Έχουμε δει στο παρελθόν πως μπορούμε να εγκαταστήσουμε το [Steam στο openSUSE 12.3](</2013/06/install-steam-on-opensuse.html>). Η εγκατάσταση στην έκδοση 13.1 (αλλά και στις επόμενες επερχόμενες εκδόσεις), γίνεται με τον ίδιο τρόπο.  
  
Ο λόγος αυτής της ανάρτησης είναι το post του φίλου [Νίκου στο Google Plus](<https://plus.google.com/110198708363882878275/posts/ZMPnncPKaAf>). Σας το μεταφέρω αυτούσιο.  
  

<!--more-->

Όσοι χρησιμοποιείτε steam και κάνατε αναβάθμιση στο openSUSE 13.1 ίσως παρατηρήσατε ότι δεν έχετε ήχο στα παιχνίδια σας (τουλάχιστον όχι όλες τις φορές). Ακόμη και αν ξεκινήσετε το steam μέσω τερματικού με εντολές όπως _"SDL_AUDIODRIVER=pulse steam"_ και άλλες παρόμοιες, πάλι δεν υπάρχει ήχος από την πηγή που έχετε ορίσει.  
Κάντε το παρακάτω.  
1) Δώστε τις δυο παρακάτω εντολές  
cat /var/lib/dbus/machine-id  
cat /etc/machine-id   
  
Αν δείτε ότι τα IDs είναι διαφορετικά, τότε  
  
2) Δώστε τις δυο παρακάτω εντολές  
sudo rm /var/lib/dbus/machine-id  
sudo ln -s /etc/machine-id /var/lib/dbus/machine-id   
  
Κάντε μια επανεκκίνηση και πιθανότατα θα έχει γίνει αποκατάσταση του ήχου στα παιχνίδια σας.  
  
Ο Νίκος έχει φτιάξει και βιντεάκια με 2 παιχνίδια που παίζει. Τον ευχαριστούμε πολύ.  
  

<iframe width="560" height="315" src="//www.youtube.com/embed/ZBZRfsfRh34" frameborder="0" allowfullscreen></iframe>

  
  

<iframe width="560" height="315" src="//www.youtube.com/embed/98MbkFcEnwY" frameborder="0" allowfullscreen></iframe>
