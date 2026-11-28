---
title: "Εγκατάσταση MATE στην έκδοση openSUSE 13.1 (και όλες τις προηγούμενες εκδόσεις)"
date: 2013-10-13T13:25:00.001Z
lastmod: 2013-12-28T11:50:40.662Z
slug: "mate-opensuse-131"
categories:
  - "opensuse-gr"
  - "13.1"
  - "MATE"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/opensuse/mate/13.1/openSUSE_13.1_RC1-MATE.png"
author: "Efstathios Iosifidis"
---

![](https://dl.dropboxusercontent.com/u/20413076/opensuse/mate/13.1/openSUSE_13.1_RC1-MATE.png)  
  
  
Αφορμή για το παρόν post ήταν η [δημοσίευση του φίλου Ish](<http://hacklog.in/opensuse-13-1-rc1-mate-desktop-experiment/>). Η λογική που ακολουθείται είναι η ίδια και για τις εκδόσεις 12.3 και 12.2.  
  
Ας δούμε πως μπορείτε να εγκαταστήσετε το MATE Desktop χωρίς να χρειάζεται να εγκαταστήσετε κάποιο άλλο γραφικό περιβάλλον.  
  
1\. Κατεβάστε το DVD από την διεύθυνση <http://software.opensuse.org/131/en> ή για την υπό δοκιμή από εδώ <http://software.opensuse.org/developer/en>. Κάψτε το σε ένα δισκάκι και ξεκινήστε την εγκατάσταση.  
  
2\. Στο σημείο που θα σας ζητηθεί να επιλέξετε γραφικό περιβάλλον, επιλέξτε **Minimal X Window** όπως στην φωτογραφία.  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/mate/13.1/select-other-then-minimal-x-window.png)  
  
  

<!--more-->

3\. Αφού ολοκληρωθεί η εγκατάσταση, μπείτε κανονικά στον user σας (δείτε αν δουλεύει το δίκτυο και ενεργοποιήστε το. Στην 13.1 δώστε την εντολή **sudo /usr/sbin/ifconfig** και δείτε πως αναγνωρίζεται το δίκτυό σας. Αν αναγνωρίζεται ως _ens1_ τότε πρέπει να δώσετε την εντολή **sudo /usr/sbin/dhcpcd ens1**).  
Εδώ θα πρέπει να προσθέσετε το αποθετήριο και να κάνετε την εγκατάσταση.  
**ΓΙΑ ΤΗΝ 12.2**  
sudo zypper ar http://download.opensuse.org/repositories/X11:/MATE:/STABLE:/1.6/openSUSE_12.2/ MATE  
  
sudo zypper ref MATE  
sudo zypper in -t pattern mate-desktop-environment  
  
  
**ΓΙΑ ΤΗΝ 12.3**  
sudo zypper ar http://download.opensuse.org/repositories/X11:/MATE:/STABLE:/1.6/openSUSE_12.3/ MATE  
  
sudo zypper ref MATE  
sudo zypper in -t pattern mate-desktop-environment  
  
  
**ΓΙΑ ΤΗΝ 13.1**  
sudo zypper ar http://download.opensuse.org/repositories/X11:/MATE:/STABLE:/1.6/openSUSE_13.1/ MATE  
  
sudo zypper ref MATE  
sudo zypper in -t pattern mate-desktop-environment  
  
  
**ΓΙΑ ΤΗΝ Tumbleweed**  
sudo zypper ar http://download.opensuse.org/repositories/X11:/MATE:/STABLE:/1.6/openSUSE_Tumbleweed/ MATE  
  
sudo zypper ref MATE  
sudo zypper in -t pattern mate-desktop-environment  
  
  
4\. Θα κατεβάσει περίπου 120.7M από 220 πακέτα. Μετά που θα τελειώσει, ανοίξτε το _~/.xinitrc_ (πχ **nano ~/.xinitrc**) και επεξεργαστείτε τα εξής:  
export WINDOWMANAGER=/usr/bin/mate-session  
exec $WINDOWMANAGER   
  
5\. Τώρα είστε ΟΚ. Εγκαταστήστε και έναν ελαφρύ login manager όπως το LightDM. sudo zypper in lightdm   
  
Για να το κάνετε ως προεπιλεγμένο διαχειριστή παραθύρων, επεξεργαστείτε το αρχείο _/etc/sysconfig/displaymanager_ (πχ **nano /etc/sysconfig/displaymanager**). Αναζητήστε και τροποποιήστε το:  
DISPLAYMANAGER="lightdm"   
  
Αφού έχετε τελειώσει με τα παραπάνω, σας απομένει να αλλάξετε το πως φαίνεται. Αν αλλάξετε το θέμα σε _Mint-X_ και τα εικονίδια σε _Faenza_ θα έχετε την παραπάνω εμφάνιση.  
  
Τώρα σε περίπτωση που έχετε άλλο γραφικό περιβάλλον εγκατεστημένο, μπορείτε ακόμα πιο εύκολα να εγκαταστήσετε το γραφικό MATE με το 1 click install. Τις διευθύνσεις, αλλά και άλλες πληροφορίες, μπορείτε να τις βρείτε είτε στο Portal, είτε το [Αγγλικό](<https://en.opensuse.org/Portal:MATE>) (πιο ενημερωμένο), είτε το [Ελληνικό](<https://el.opensuse.org/Portal:MATE>).
