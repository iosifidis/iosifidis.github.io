---
title: "Εγκατάσταση LXDE σε openSUSE Leap/Tumbleweed"
date: 2018-03-02T17:12:00Z
lastmod: 2018-03-02T17:12:59.704Z
slug: "lxde-opensuse-leap-tumbleweed"
categories:
  - "openSUSE"
  - "openSUSE Leap"
  - "opensuse-gr"
  - "LXDE"
  - "tumbleweed"
featured_image: "https://www.dropbox.com/s/31608hwtdwselje/opensuse.png?raw=1"
author: "Efstathios Iosifidis"
---

![openSUSE](https://www.dropbox.com/s/31608hwtdwselje/opensuse.png?raw=1)  
Η εγκατάσταση του LXDE συμπεριλαμβάνεται ως other. Εδώ θα δούμε πως μπορείτε να το εγκαταστήσετε είτε ως δεύτερο γραφικό περιβάλλον, είτε ως γραφικό πάνω στο IceWM. Προτού το εγκαταστήσετε, ρίξτε μια ματιά στο [Portal](<https://en.opensuse.org/Portal:LXDE>).  
  

## Εγκατάσταση

  
Η εγκατάσταση είναι πολύ απλή. Ανοίγετε ένα τερματικό και δίνετε τις εντολές:  
  
```bash
sudo zypper -n in patterns-openSUSE-lxde lightdm
```
  
Επανεκκινήστε με **sudo reboot**  
  
Κατά την προτροπή για εισαγωγή του συνθηματικού σας, μπορείτε να αλλάξετε το γραφικό περιβάλλον στο LXDE που μόλις εγκαταστήσατε.  
  
Στην περίπτωση που το εγκαταστήσετε από το IceWM, τότε θα πρέπει να εισέλθετε, να ανοίξετε το YaST και να επιλέξετε στο **System-- >/etc/sysconfig Editor**. Εκεί το **DISPLAYMANAGER="xdm"** αλλάξτε το σε **DISPLAYMANAGER="lightdm"**. Αυτός είναι ο λόγος που στην παραπάνω εντολή εγκαταστήσατε και το lightdm.  
  
Στην επανεκκίνηση θα ανοίξει το lightdm όπου θα επιλέξετε το LXDE ως γραφικό περιβάλλον.  
  
Μια καλή εναλλακτική λύση είναι να κατεβάσετε τις live εκδόσεις από την σελίδα:  
  
[GeckoLinux](<https://geckolinux.github.io>)  
  
και να δοκιμάσετε ή να εγκαταστήσετε openSUSE LXDE (LXQT), είτε Leap είτε Tumbleweed.  
  
![openSUSE LXDE](https://en.opensuse.org/images/a/a2/LXDE_-_Menu_42.2.png)  

## Απεγκατάσταση

  
Τώρα, σε περίπτωση που δεν σας άρεσε και θέλετε να το απεγκαταστήσετε, μπορείτε να εισέλθετε με το άλλο γραφικό περιβάλλον που έχετε εγκατεστημένο και να δώσετε την εντολή:  
  
```bash
sudo zypper -n rm patterns-openSUSE-lxde lxde* openbox
```
