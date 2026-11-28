---
title: "PCLinuxOS Medical 2011.11 πρώτη έκδοση της ιατρικής διανομής"
date: 2011-11-05T09:06:00.010Z
lastmod: 2021-06-01T06:35:38.418Z
slug: "pclinuxos-medical-201111"
categories:
  - "medical"
  - "pclinuxos"
  - "liveISO"
  - "openEMR"
featured_image: "https://raw.githubusercontent.com/iosifidis/pclosmedical/2011.11/images/pclinuxos_gnome_zen.png"
author: "Efstathios Iosifidis"
---

Εδώ και καιρό δουλεύαμε την ιατρική έκδοση του PCLinuxOS. Σας παρουσιάζουμε την έκδοση 2011.11.  
Καταρχήν να αναφέρουμε ότι μια ιατρική έκδοση απευθύνεται σε δυο κλάδους. Ένας κλάδος είναι αυτός των ιατρών σε περιβάλλον ιατρείου-κλινικής και αφορά τον ιατρικό φάκελο και ο άλλος κλάδος είναι αυτός της βιοπληροφορικής που αφορά όλες τις άλλες "ειδικότητες" με αντίστοιχα προγράμματα.   
Η έκδοση αυτή στοχεύει σε περιβάλλοντα ιατρών-κλινικών. Εδώ θα βρείτε εγκατεστημένο το πρόγραμμα ιατρικού φακέλου [openEMR](<http://www.oemr.org/>). Θεωρούμε επίσης μεγάλο "πλεονέκτημα" της συγκεκριμένης έκδοσης το γεγονός της rolling διανομής όπου δεν χρειάζονται αναβαθμίσεις σε νέες εκδόσεις λειτουργικού διότι υπάρχουν όλες διαθέσιμες οι ενημερώσεις των προγραμμάτων στα αποθετήρια.  
  
Η ιατρική έκδοση στηρίχθηκε στην έκδοση [Gnome Zen Mini](<http://pclosgr.blogspot.com/2011/10/gnome-zen-mini-20119.html>) λόγω του ότι δεν είναι φορτωμένη με άχρηστα προγράμματα (προγράμματα που δεν είναι χρήσιμα σε περιβάλλον ιατρείου). Επίσης μετά από δοκιμές, θεωρήσαμε ότι μπορεί να εκτελείται και σε μικρής δυνατότητας υπολογιστές. Ελάχιστα προγράμματα προσθέσαμε για να είναι λειτουργική η έκδοση:  
  
Προγράμματα για να κρατάμε backup  
1\. deja dup  
2\. gnomebaker  
  
Προγράμματα για επεξεργασία εικόνας  
3\. gimp  
4\. inkscape  
  
Πρόγραμμα απομακρυσμένης διαχείρισης  
5\. teamviewer  
  
Πρόγραμμα προβολής βίντεο  
6\. vlc  
  
Πρόγραμμα προβολής αρχείων pdf  
7\. evince  
8\. pdfedit  
  
Πρόσθετα εργαλεία για την εγκατάσταση του openEMR  
9\. mysql-administrator  
10\. mysql-gui-tools  
  
Στην επιφάνεια εργασίας θα δείτε δυο εικονίδια. Το ένα λέγεται Add locale με το οποίο μπορείτε να αλλάξετε την γλώσσα του συστήματος στα Ελληνικά και το άλλο Get Libre Office με το οποίο μπορείτε να κάνετε εγκατάσταση το Libre Office στα Ελληνικά.  
Ο λόγος που δεν εγκαταστάθηκαν τα παραπάνω είναι ότι το συγκεκριμένο ISO χρησιμοποιείται και από άλλες χώρες.  
  
Για να δοκιμάσετε το LiveCD, ανοίξτε το Firefox ή το Chromium. Θα σας ανοίξει στο περιβάλλον DEMO του προγράμματος (θα χρειαστείτε Internet). Μπορείτε να δείτε πως είναι το πρόγραμμα. Μπορείτε να αλλάξετε και την γλώσσα στα Ελληνικά. Μάλιστα στη νέα έκδοση του προγράμματος, έχει μπει και δυνατότητα να βλέπει ο ασθενής τις επισκέψεις του κλπ.  
Οι κωδικοί για το DEMO του προγράμματος είναι:  
Υπερχρήστης admin - pass  
Physician(περισσότερα δικαιώματα από ένα clinician) physician - physician  
Clinician(Λιγότερα δικαιώματα από ένα physician) clinician - clinician  
Λογιστής (αυτό δεν λειτουργεί για τη χώρα μας) accountant - accountant  
Γραμματεία receptionist - receptionist  
  
Ενώ για το DEMO των ασθενών οι κωδικοί είναι:  
Susan1 - susan  
Phil2 - phil  
  
Λόγω δικαιωμάτων των αρχείων στο CD, πρέπει να εγκαταστήσετε το LiveCD για να έχετε τοπικά στον υπολογιστή σας το πρόγραμμα.  
Οι κωδικοί είναι για να μπείτε είναι:  
Για τον υπερχρήστη: admin - admin  
Για ένα χρήστη: medical - medical  
  
Αν θέλετε να την εγκαταστήσετε σε κάποιο υπολογιστή σας, πατήστε το PCLOS Menu Button -> More Apllications -> Configuration -> Install PCLinuxOS Medical και ακολουθήστε τα βήματα εγκατάστασης που παρουσιάζονται και στο [Gnome Zen-Mini](<http://pclosgr.blogspot.com/2011/10/gnome-zen-mini-20119.html>).  
Οι κωδικοί είναι:  
Υπερχρήστης: root - root  
Χρήστης: medical - medical  
  
Μετά την εγκατάσταση, θα έχετε σχηματισμένο ένα χρήστη medical.  
  
Δείτε φωτογραφίες:  
![](https://raw.githubusercontent.com/iosifidis/pclosmedical/2011.11/images/pclinuxos_gnome_zen.png)  
  
![](https://raw.githubusercontent.com/iosifidis/pclosmedical/2011.11/images/openemr_login.png)  
  
![](https://raw.githubusercontent.com/iosifidis/pclosmedical/2011.11/images/openemr_search_patient.png)  
  
![](https://raw.githubusercontent.com/iosifidis/pclosmedical/2011.11/images/openemr_patient_login.png)  
  
![](https://raw.githubusercontent.com/iosifidis/pclosmedical/2011.11/images/openemr_patient_portal.png)  
Μπορείτε να κατεβάσετε το LiveCD από το [Github](<https://github.com/iosifidis/pclosmedical/releases/tag/2011.11>) ή το [Sourceforge](<http://adf.ly/6023302/pclosmedical>).  
  
Το project στον [Github βρίσκεται εδώ](<https://github.com/iosifidis/pclosmedical>).  
  
Περιμένουμε γνώμες-προτάσεις-σχόλια!!!
