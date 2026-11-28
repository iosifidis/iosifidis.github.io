---
title: "Διόρθωση flickering στο KDE Plasma"
date: 2015-12-20T10:37:00.001Z
lastmod: 2017-07-08T14:22:52.981Z
slug: "flickering-kde-plasma"
categories:
  - "Ubuntu"
  - "5"
  - "opensuse-gr"
  - "flickering"
  - "plasma"
  - "KDE"
  - "kubuntu"
featured_image: "https://www.dropbox.com/s/h3dsei2ya1alecj/kde-flickering.png?raw=1"
author: "Efstathios Iosifidis"
---

Προσωπικά δεν εγκαθιστώ KDE διότι δεν γνωρίζω πως να παραμετροποιήσω το περιβάλλον. Προτιμώ το GNOME.  
Έτυχε να εγκαταστήσω το KDE Plasma σε υπολογιστή φίλου. Δεν γνωρίζω τον λόγο αλλά η εικόνα τρεμόπαιζε όταν ελαχιστοποιούσα ή μεγιστοποιούσα τα παράθυρα. Η κάρτα γραφικών του είναι AMD αλλά στο Ιντερνετ βρήκα να συμβαίνει και σε Intel. Στο Internet βρήκα τα εξής (θα τα γράψω στα Αγγλικά αλλά έχω την φωτογραφία στα Ελληνικά):  
  
1\. Ανοίξτε System Setting > Hardware > Display and Monitor > Compositor και αλλάξτε το Tearing Prevention (Αποτροπή κοψίματος εικόνας) σε "Full screen repaints" (Πλήρης ανασχεδίαση οθόνης).  
  
![](https://www.dropbox.com/s/h3dsei2ya1alecj/kde-flickering.png?raw=1)  
Εμένα αυτό το έλυσε μέχρι την επανεκκίνηση, όπου εμφάνισε το ίδιο. Πιθανό αν άλλαζα το Ταχύτητα κίνησης να έλυνε το πρόβλημα. Οπότε προχώρησα στο επόμενο.  
  
2\. Στην επιλογή Rendering Backend (Σύστημα υποστήριξης αποτύπωσης), το γύρισα σε XRender. Μετά από επανεκκινήσεις, δουλεύει μια χαρά.  
  
3\. Κάτι που δεν δοκίμασα αλλά το βρήκα στο δίκτυο ως λύση είναι το εξής:  
  
Δημιουργήστε ένα αρχείο script στο /etc/profile.d με όνομα kwin.sh (οποιοδήποτε όνομα να είναι δεν μας πειράζει)  
  
sudo nano /etc/profile.d/kwin.sh  
και εισάγετε την μεταβλητή:  
  
export KWIN_TRIPLE_BUFFER=1  
Αυτό συνίσταται αν στο αρχείο _.xsession-errors_ βλέπετε ότι δεν είναι διαθέσιμο το Triple Buffering.
