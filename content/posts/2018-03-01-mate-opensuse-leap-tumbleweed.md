---
title: "Εγκατάσταση MATE σε openSUSE Leap/Tumbleweed"
date: 2018-03-01T15:09:00Z
lastmod: 2018-03-01T15:09:20.214Z
slug: "mate-opensuse-leap-tumbleweed"
categories:
  - "openSUSE"
  - "openSUSE Leap"
  - "MATE"
  - "openSUSE MATE"
  - "opensuse-gr"
  - "tumbleweed"
featured_image: "https://en.opensuse.org/images/9/98/MATE_opensuse_black.png"
author: "Efstathios Iosifidis"
---

![openSUSE MATE](https://en.opensuse.org/images/9/98/MATE_opensuse_black.png)  
Σε προηγούμενο άρθρο μας, είδαμε πως να εγκαταστήσουμε το [XFCE](</2018/02/xfce-opensuse-leaptumbleweed.html>). Στο openSUSE υπάρχουν όλα τα γραφικά περιβάλλοντα. Ένα από αυτά είναι και το MATE. Δυστυχώς δεν συμπεριλαμβάνεται ως επιλογή κατά την εγκατάσταση. Ίσως μπορείτε να κάνετε κάτι κατά την εγκατάσταση με την χρήση του ISO, NET install. Εδώ θα δούμε πως μπορείτε να το εγκαταστήσετε είτε ως δεύτερο γραφικό περιβάλλον, είτε ως γραφικό πάνω στο IceWM. Προτού το εγκαταστήσετε, ρίξτε μια ματιά στο [Portal](<https://en.opensuse.org/Portal:MATE>).  
  

## Εγκατάσταση

  
Η εγκατάσταση είναι πολύ απλή. Ανοίγετε ένα τερματικό και δίνετε τις εντολές:  
  
```bash
sudo zypper -n in patterns-openSUSE-mate
```
  
Επανεκκινήστε με **sudo reboot**  
  
Κατά την προτροπή για εισαγωγή του συνθηματικού σας, μπορείτε να αλλάξετε το γραφικό περιβάλλον στο ΜΑΤΕ που μόλις εγκαταστήσατε.  
  
Στην περίπτωση που το εγκαταστήσετε από το IceWM, τότε θα πρέπει να εισέλθετε, να ανοίξετε το YaST και να επιλέξετε στο **System-- >/etc/sysconfig Editor**. Εκεί στο **Desktop-- >Window Manager-->DEFAULT_WM** επιλέξτε **mate-session**  
  
Μια καλή εναλλακτική λύση είναι να κατεβάσετε τις live εκδόσεις από την σελίδα:  
  
[GeckoLinux](<https://geckolinux.github.io>)  
  
και να δοκιμάσετε ή να εγκαταστήσετε openSUSE MATE, είτε Leap είτε Tumbleweed.  
  
![openSUSE MATE](https://en.opensuse.org/images/7/75/MATE_menu_favorites_42.2.png)  

## Απεγκατάσταση

  
Τώρα, σε περίπτωση που δεν σας άρεσε και θέλετε να το απεγκαταστήσετε, μπορείτε να εισέλθετε με το άλλο γραφικό περιβάλλον που έχετε εγκατεστημένο και να δώσετε την εντολή:  
  
```bash
sudo zypper -n rm patterns-openSUSE-mate mate-* libmate*
```
