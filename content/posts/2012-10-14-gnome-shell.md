---
title: "Πρόσθετο καιρού στο Gnome-Shell"
date: 2012-10-14T23:53:00.001Z
lastmod: 2013-01-04T09:32:25.558Z
slug: "gnome-shell"
categories:
  - "weather"
  - "opensuse-gr"
  - "gnome-shell"
  - "extensions"
  - "Gnome"
featured_image: "http://dl.dropbox.com/u/20413076/gnome/weather2.png"
author: "Efstathios Iosifidis"
---

![](http://dl.dropbox.com/u/20413076/gnome/weather2.png)   
Όπως πιθανό να διαβάσατε στο [post](</2012/10/opensuse-conference-2012-prague-here-i.html>), ετοιμάζομαι για το συνέδριο στην Πράγα. Όμως τι καιρό θα κάνει εκεί; Για να απαντήσω σε αυτή την ερώτηση, έψαξα κάποιο weather extension για το Gnome-Shell. Η αλήθεια είναι ότι βρήκα 2-3 αλλά επέλεξα το παρακάτω.  
  
Καταρχήν, δείτε όλα που αφορούν το συγκεκριμένο extention στο [git](<https://github.com/Neroth/gnome-shell-extension-weather>).  
  

<!--more-->

Ψάχνοντας στις οδηγίες, είδα ότι δεν υπάρχει σε αποθετήριο για openSUSE. Οπότε πάμε στον παραδοσιακό τρόπο:  
  
1\. Καταρχήν βεβαιωθείτε ότι έχετε εγκατεστημένα τα παρακάτω:  
  
**zypper in dconf gettext pkg-config seed git glib2 gnome-common autoconf automake intltool gnome-tweak-tool gcc**  
  
2\. Αφού δείτε ότι τα έχετε όλα εγκατεστημένα, πάμε στις εντολές για να εγκαταστήσουμε το extention:  
  
**cd ~ && git clone git://github.com/Neroth/gnome-shell-extension-weather.git**  
  
**cd ~/gnome-shell-extension-weather**  
  
**./autogen.sh --prefix=/usr && make && sudo make install**  
  
Όταν ολοκληρωθούν όλα, επανεκκινήστε το γραφικό περιβάλλον με **Alt+F2** μετά δώστε **r** και πατήστε _Enter_.  
  
3\. Τώρα ανοίξτε το Advanced Setting (gnome-tweak-tool) και ενεργοποιήστε το extension.  
  
4\. Η ρύθμισή του ειναι πολύ απλή:  
  
![](https://github.com/neroth/gnome-shell-extension-weather/raw/master/data/weather-settings.gif)   
  
Αφού προσθέσετε τις πόλεις που θέλετε, είστε έτοιμος. Δείτε το αποτέλεσμα στην πρώτη φωτογραφία.  
  
Διασκεδάστε το...
