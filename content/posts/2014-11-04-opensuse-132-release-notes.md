---
title: "Πριν εγκαταστήσετε ή αναβαθμίσετε σε openSUSE 13.2, διαβάστε τις σημειώσεις της έκδοσης"
date: 2014-11-04T12:14:00Z
lastmod: 2014-11-04T12:14:40.682Z
slug: "opensuse-132-release-notes"
categories:
  - "13.2"
  - "openSUSE"
  - "opensuse-gr"
  - "QWERTY"
  - "NetworkManager"
  - "wicked"
author: "Efstathios Iosifidis"
---

Εδώ και λίγες ώρες έχει κυκλοφορήσει η έκδοση 13.2. Συμβουλή σε όλες τις νέες εκδόσεις (όλων των διανομών) είναι να διαβάσετε τις [σημειώσεις της έκδοσης](<http://doc.opensuse.org/release-notes/x86_64/openSUSE/13.2/>). Τις περισσότερες φορές αναφέρουν κάποια πιθανά θέματα και λύσεις τους. Έτσι και στην 13.2 υπάρχουν. Ας δούμε κάποια.  
  
**1\. Εγκατάσταση από Live CD και ρυθμίσεις πληκτρολογίου**  
  
Η εγκατάσταση από LiveCD παρουσιάζει πρόβλημα με τις ρυθμίσεις πληκτρολογίου. Εάν ο χρήστης αλλάξει από το πληκτρολόγιο QWERTY (η προεπιλογή είναι en-US), η αλλαγή δεν θα εφαρμοστεί σωστά, και το νέο σύστημα θα μείνει με το προ-ρυθμισμένο πληκτρολόγιο QWERTY.  
  
Ως διόρθωση, χρησιμοποιήστε μετά την εγκατάσταση, την εντολή **localectl**. :  
  
localectl set-x11-keymap el pc105 nodeadkeys  
  
Εάν εγκαταστήσετε από το DVD, δεν υπάρχει αυτό το πρόβλημα.  
  
**2 Δίκτυο μετά από αναβάθμιση μέσω YaST**  
  
Με ενημέρωση από 13.1 σε 13.2 με χρήση του YaST, υπάρχουν πιθανότητες η νέα μέθοδος Wicked μπορεί να εκτελείται συγχρόνως με το παλιό NetworkManager, εάν χρησιμοποιείτε laptop με σύνδεση wifi.  
  
Για να το επιλύσετε αυτό, απενεργοποιείστε το Wicked και ενεργοποιείστε ξανά το NetworkManager:  
  
```bash
systemctl is-active network.service && systemctl stop network.service
systemctl is-active wickedd.service && systemctl stop wickedd.service
systemctl disable wicked.service
systemctl --force enable NetworkManager.service
systemctl start network.service
```
  
Μετά ελέγξτε εάν όντως είναι ενεργοποιημένη η υπηρεσία NetworkManager:  
  
```bash
systemctl -p Id show network.service
```
  
Και ενημερώστε το **/etc/resolv.conf** :  
  
netconfig update  
  
Ή επανεκκινείστε μετά τις εντολές systemctl για να επανεκκινήσετε επίσης το wpa_suplicant.  
  
Αυτές είναι κάποιες από τις δυσκολίες που πιθανό να συναντήσετε. Για περισσότερα, διαβάστε τις σημειώσεις της εκδοσης:  
<http://doc.opensuse.org/release-notes/x86_64/openSUSE/13.2/>
