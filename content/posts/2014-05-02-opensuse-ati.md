---
title: "openSUSE και ATI-μες κάρτες γραφικών"
date: 2014-05-02T08:01:00Z
lastmod: 2014-05-03T09:33:56.698Z
slug: "opensuse-ati"
categories:
  - "opensuse-gr"
  - "13.1"
  - "κάρτα γραφικών"
  - "tutorial"
  - "ati"
  - "openSUSE"
featured_image: "http://owncloud.comuv.com/Upload/images/dsc00243.jpg"
author: "Efstathios Iosifidis"
---

Ένας φίλος αγόρασε πρόσφατα υπολογιστή με την παρακάτω κάρτα γραφικών (αποτέλεσμα της εντολής _lspci -nn_)  
  
Advanced Micro Devices, Inc. [AMD/ATI] Kabini [Radeon HD 8210] [1002:9834]  
  
Προσπάθησε να εγκαταστήσει openSUSE αλλά μετά την πρώτη επανεκκίνηση, ανοίγει κανονικά και ειτε κάνει ενημέρωση συστήματος είτε όχι, δεν του ανοίγει στην επανεκκίνηση. Έλεγε ότι ήταν kernel panic αλλά στην ουσία ήταν ο driver της κάρτας γραφικών. Στην παρακάτω εικόνα μπορείτε να δείτε τι μήνυμα έβγαζε:  
  
![](http://owncloud.comuv.com/Upload/images/dsc00243.jpg)  
Η λύση μπορεί να βρεθεί στην διεύθυνση [wiki](<https://en.opensuse.org/SDB:AMD_fglrx>) (υπάρχει και η σελίδα [wiki](<https://en.opensuse.org/SDB:ATI_drivers>) που μπορείτε να βρείτε και τους Legacy οδηγούς).  
  
Ποιά είναι η διαδικασία.   
  
1\. Εάν δεν το κάνετε εγκατάσταση από πριν και κολλήσετε στο ίδιο σημείο, ανοίξτε τον υπολογιστή σας σε τερματικό (failsafe). Εκεί μπείτε ως root.  
  
2\. Ανοιξτε το _YaST_.  
  
3\. Επιλέξτε _Software Repositories_ , πατήστε στο _Add_ , επιλέξτε _Specify URL_ και πατήστε το _Next_.  
  
4\. Δώστε ένα όνομα πχ FGLRX και στη συνέχεια εισάγετε το URL (για μελλοντική χρήση, απλά θα αλλάζει η εκδοση στο τέλος):  
  
Έκδοση: Tumbleweed  
http://geeko.ioda.net/mirror/amd-fglrx/openSUSE_Tumbleweed/  
  
Έκδοση: 13.1  
http://geeko.ioda.net/mirror/amd-fglrx/openSUSE_13.1/  
  
Έκδοση: 12.3  
http://geeko.ioda.net/mirror/amd-fglrx/openSUSE_12.3/   
  
5\. Πατήστε ΟΚ για αποδοχή των αλλαγών. Αποδεχτείτε το GPG key.   
  
6\. Τώρα ανοίξτε το _Software Management_ και αναζητείστε το fglrx. Επιλέξτε το πακέτο για την αριτεκτονική σας.  
ΠΧ openSUSE fglrx64_xpic_SUSE131 είναι για τα 64bits και fglrx_xpic_SUSE131 είναι για τα 32bits  
  
7\. Πατήστε το _Accept_ για να αποδετείτε τις αλλαγές. Αφού τελειώσει, κάντε επανεκκίνηση για να ενεργοποιηθεί ο οδηγός.
