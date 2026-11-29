---
title: "Τι είναι η openSUSE Slowroll; Πως να την εγκαταστήσω;"
date: 2024-05-08T05:27:00.002Z
lastmod: 2025-08-16T19:58:09.143Z
slug: "opensuse-slowroll"
aliases:
  - "/2024/04/opensuse-slowroll.html"
categories:
  - "openSUSE"
  - "opensuse-gr"
  - "slowroll"
  - "tumbleweed"
  - "tutorial"
featured_image: "/images/ubuntu/Slowroll_logo_by_pprmint_text.png"
author: "Efstathios Iosifidis"
---

![Slowroll logo](/images/ubuntu/Slowroll_logo_by_pprmint_text.png)

## Τι είναι;

Η Slowroll είναι μια νέα διανομή από το 2023 που βασίζεται στο Tumbleweed, αλλά "κυλάει" πιο αργά. Με μεγάλες ενημερώσεις κάθε έναν ή δύο μήνες, και συνεχείς διορθώσεις σφαλμάτων και διορθώσεις ασφαλείας καθώς εμφανίζονται.   
![Slowroll](/images/opensuse/Slowroll-vs-tumbleweed-updates.png)   

## Εγκατάσταση - Χρήση

Για αρχική εγκατάσταση, μπορείτε να χρησιμοποιήσετε το DVD iso από τη διεύθυνση <http://download.opensuse.org/slowroll/iso/> αλλά να αφήσετε τα διαδικτυακά αποθετήρια απενεργοποιημένα (έτσι δεν τραβάει νεότερα πακέτα Tumbleweed από online repos). Μπορείτε επίσης να μεταβείτε απευθείας από οποιαδήποτε κυκλοφορία Leap ή Tumbleweed στο Slowroll αντικαθιστώντας τα αποθετήρια.   
  
Μετά την εγκατάσταση από DVD, πρέπει να αντικαταστήσετε το Tumbleweed με τα αποθετήρια Slowroll. Το ίδιο ισχύει όταν αλλάζετε από το Leap ή ένα παλαιότερο στιγμιότυπο του Tumbleweed στο Slowroll.   

```bash
zypper in openSUSE-repos-Slowroll -openSUSE-repos-Tumbleweed
```

Δεν συνιστούμε τη χρήση αποθετηρίων ανάπτυξης, εκτός εάν αυτά έχουν μεταγλωττιστεί ειδικά για το Slowroll. Τα αποθετήρια τρίτων που δεν έχουν δοκιμαστεί με το Tumbleweed ενδέχεται να χαλάσουν την εγκατάστασή σας.   
  
Το Packman μπορεί να λειτουργεί, αλλά μπορεί επίσης να χαλάει το σύστημα περιστασιακά. Υπάρχει ένα ειδικό αποθετήριο packman για το Slowroll:   

```bash
zypper ar --refresh -p 70 http://ftp.gwdg.de/pub/linux/misc/packman/suse/openSUSE_Slowroll/Essentials/ packman
```

Όπως το Tumbleweed, χρησιμοποιήστε το **zypper dup** για αναβάθμιση.   
  

## Πηγές

[Reddit](<https://www.reddit.com/r/openSUSE_Slowroll/>)  
[Forums.o.o](<https://forums.opensuse.org/tag/slowroll>)  
[Mailing-list](<https://lists.opensuse.org/archives/search?mlist=factory%40lists.opensuse.org&q=Slowroll>)  
[Wiki](<https://en.opensuse.org/openSUSE:Slowroll>)  
Bugzilla TBD   
  
  

## Ανάπτυξη

Ο bmwiedemann έκανε το σχεδιασμό και το script .  
  
Η ανάπτυξη γίνεται στο <https://build.opensuse.org/project/show/openSUSE:Slowroll> με τη χρήση του <https://github.com/bmwiedemann/slowroll-tools>   
  
Τα μη δοκιμασμένα πακέτα μπαίνουν στη διεύθυνση <https://build.opensuse.org/project/show/openSUSE:Slowroll:Staging> πρώτα και ελέγχονται από το openQA (TBD)   
  
Οι περισσότερες ενημερώσεις θα πρέπει να υποβάλλονται στο Factory και θα μετεγκατασταθούν αυτόματα στο Slowroll μετά την αποδοχή. Φροντίστε να αναφέρετε σχετικές επιδιορθώσεις CVE και αναφορές boo# σε αρχεία .changes για να επιταχύνετε τη μετεγκατάσταση. Οι άμεσες υποβολές θα πρέπει να χρειάζονται μόνο για backport επειγουσών επιδιορθώσεων που απαιτούν ενημερωμένα βασικά πακέτα στο Factory (τα οποία είναι πολύ επικίνδυνα για γρήγορη ενημέρωση)
