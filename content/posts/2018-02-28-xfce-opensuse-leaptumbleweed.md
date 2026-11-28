---
title: "Εγκατάσταση XFCE σε openSUSE Leap/Tumbleweed"
date: 2018-02-28T10:47:00Z
lastmod: 2018-03-01T15:12:06.110Z
slug: "xfce-opensuse-leaptumbleweed"
categories:
  - "openSUSE"
  - "openSUSE Leap"
  - "opensuse-gr"
  - "XFCE"
  - "leap"
  - "tumbleweed"
featured_image: "https://www.dropbox.com/s/anhmgd91ylak9a8/geeko-head-black.png?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/anhmgd91ylak9a8/geeko-head-black.png?raw=1)  
Κατά την εγκατάσταση του openSUSE θα σας ζητηθεί να επιλέξετε το γραφικό περιβάλλον μεταξύ GNOME/KDE/server/other. Στο other υπάρχει η επιλογή να εγκαταστήσετε το XFCE. Όμως ας πάρουμε την περίπτωση που έχετε εγκαταστήσει κάποιο γραφικό περιβάλλον ή το IceWM και θέλετε να εγκαταστήσετε το XFCE. Προτού το εγκαταστήσετε, ρίξτε μια ματιά στο [Portal](<https://en.opensuse.org/Portal:Xfce>).  
  

## Εγκατάσταση

  
Η εγκατάσταση είναι πολύ απλή. Ανοίγετε ένα τερματικό και δίνετε τις εντολές:  
  
sudo zypper -n in patterns-openSUSE-xfce  
  
Επανεκκινήστε με **sudo reboot**  
  
Κατά την προτροπή για εισαγωγή του συνθηματικού σας, μπορείτε να αλλάξετε το γραφικό περιβάλλον στο XFCE που μόλις εγκαταστήσατε.  
  
Στην περίπτωση που το εγκαταστήσετε από το IceWM, τότε θα πρέπει να εισέλθετε, να ανοίξετε το YaST και να επιλέξετε στο **System-- >/etc/sysconfig Editor**. Εκεί στο **Desktop-- >Window Manager-->DEFAULT_WM** επιλέξτε **xfce**  
  
Μια καλή εναλλακτική λύση είναι να κατεβάσετε τις live εκδόσεις από την σελίδα:  
  
[GeckoLinux](<https://geckolinux.github.io>)  
  
και να δοκιμάσετε ή να εγκαταστήσετε openSUSE XFCE, είτε Leap είτε Tumbleweed.  
  
![openSUSE XFCE](https://en.opensuse.org/images/9/92/Xfce-main-menu-42.2.png)  

## Απεγκατάσταση

  
Τώρα, σε περίπτωση που δεν σας άρεσε και θέλετε να το απεγκαταστήσετε, μπορείτε να εισέλθετε με το άλλο γραφικό περιβάλλον που έχετε εγκατεστημένο και να δώσετε την εντολή:  
  
sudo zypper -n rm patterns-openSUSE-xfce xfce4-* libxfce4*
