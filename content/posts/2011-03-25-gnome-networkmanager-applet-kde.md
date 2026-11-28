---
title: "GNOME NetworkManager Applet στο KDE του openSUSE 11.4"
date: 2011-03-25T21:37:00Z
lastmod: 2011-03-25T21:40:24.304Z
slug: "gnome-networkmanager-applet-kde"
categories:
  - "opensuse-gr"
  - "Gnome"
  - "nm-applet"
  - "KDE"
  - "network"
featured_image: "http://dl.dropbox.com/u/20413076/opensuse/nm-applet1.png"
author: "Efstathios Iosifidis"
---

![](http://dl.dropbox.com/u/20413076/opensuse/nm-applet1.png)  
  
Το NetworkManager plasmoid του KDE που χρησιμοποιείται στην openSUSE 11.4 έχει κάποια θεματάκια που πρέπει να λυθούν. Μερικά θα λυθούν σε κάποια από τις επόμενες ενημερώσεις λογισμικού. Εάν θέλετε να βοηθήσετε ώστε να διορθωθεί το NetworkManager plasmoid μπορείτε να διαβάσετε πως μπορείτε να ενημερώσετε για τα σφάλματα [εδώ](<http://userbase.kde.org/NetworkManagement>).  
  
Εάν το plasmoid δεν καλύπτει τις ανάγκες σας, μπορείτε εύκολα και ασφαλέστερα να χρησιμοποιήσετε την εφαρμογή GNOME NetwokManager (**nm-applet**) αντί του KDE. Ακολουθήστε τα παρακάτω βήματα (# σημαίνει να είστε διαχειριστής, $ σημαίνει να είστε απλός χρήστης):  

<!--more-->

  
1) Αναβαθμίστε το oxygen-gtk – αλλιώς το nm-applet δεν θα εκκινήσει:  
  
`# zypper addrepo -f http://download.opensuse.org/repositories/KDE:/UpdatedApps/openSUSE_11.4 kua  
# zypper install ‘oxygen-gtk>=1.0.3′`  
  
2) Εγκαταστήστε το nm-applet:  
`# zypper install NetworkManager-gnome`  
  
3) Απεγκαταστήστε την εφαρμογή KDE:  
`# zypper remove NetworkManager-kde4-libs`  
  
4) Κάντε την εφαρμογή nm-applet να τρέχει αυτόματα κατά την είσοδο στο σύστημα:  
`$ ln -s /usr/bin/nm-applet ~/.kde4/Autostart/nm-applet-link`  
  
5) Επανεκκινήστε  
  
Λόγω του oxygen-gtk το nm-applet θα εφαρμοστεί και θα μοιάζει με τις εφαρμογές του KDE.  
  
ΠΗΓΗ:  
[GNOME NetworkManager Applet in KDE in openSUSE 11.4](<http://mschlander.wordpress.com/2011/03/17/gnome-networkmanager-applet-in-kde-in-opensuse-11-4/>)
