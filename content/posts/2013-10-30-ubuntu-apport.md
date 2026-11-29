---
title: "[Ubuntu] Ενεργοποίηση-απενεργοποίηση του Apport"
date: 2013-10-30T14:18:00Z
lastmod: 2013-10-30T14:19:40.671Z
slug: "ubuntu-apport"
categories:
  - "Ubuntu"
  - "Apport"
featured_image: "http://i.stack.imgur.com/a5ePA.png"
author: "Efstathios Iosifidis"
---

Μην σας ξενίζει το [Apport](<https://wiki.ubuntu.com/Apport>). Πρόκειται για την λειτουργία αποστολής μηνύματος σφάλματος. Προσωπικά δεν γνωρίζω εάν και πόσο λειτουργεί θετικά (δεν χρησιμοποιώ Ubuntu). Μερικές φορές καταντάει εκνευριστικό.  
  
Στο GNOME αν σας ενοχλούν αυτά τα μηνύματα πρέπει να επεξεργαστείτε το αρχείο **/etc/default/apport**  
  
# Με γραφικό τρόπο  
gksu gedit /etc/default/apport  
  
ή  
  
# Με γραμμή εντολών  

```bash
sudo nano /etc/default/apport
```
  

<!--more-->

Αλλάξτε το _enabled_ από "0" σε "1":  
enabled=1  
  
αλλάξτε το σε  
  
enabled=0   
  
Και μετά κλείστε το με την εντολή:  

```bash
sudo service apport stop
```
  
Στο Unity είναι πιο εύκολο. Μπορείτε να τα απενεργοποιήσετε πηγαίνοντας  
  
**Ρυθμίσεις Συστήματος -- > Ιδιωτικότητα --> Διαγνωστικά**  
  
Εκεί κάντε κλικ στο **"Ξεκλείδωμα"** , δίνετε τον κωδικό σας και ξε-τικάρετε την επιλογή για αποστολή σφαλμάτων στην Canonical.  
  
![](http://i.stack.imgur.com/a5ePA.png)
