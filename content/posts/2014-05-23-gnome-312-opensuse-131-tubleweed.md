---
title: "GNOME 3.12 σε openSUSE 13.1 και Tumbleweed"
date: 2014-05-23T16:56:00Z
lastmod: 2014-05-23T22:19:44.023Z
slug: "gnome-312-opensuse-131-tubleweed"
categories:
  - "13.1"
  - "openSUSE"
  - "gnome-gr"
  - "opensuse-gr"
  - "3.12"
  - "Gnome"
featured_image: "http://owncloud.comuv.com/Upload/images/1.png"
author: "Efstathios Iosifidis"
---

Βλέποντας τον τίτλο, βλέπετε κάτι περίεργα νούμερα/κωδικούς, που στην τελική, μπορεί και να μην σας ενδιαφέρουν, εάν θέλετε κάποιο σύστημα που το εγκαταστήσατε και θέλετε απλά να δουλεύει.  
  
Εάν είστε σε αυτή την κατηγορία, μπορείτε να μείνετε με το openSUSE 13.1 ως έχει. Η έκδοση 13.1, φέρει την έκδοση GNOME 3.10. Μια σταθερή έκδοση, που την έχουν όλες οι γνωστές διανομές.  
  
![](http://owncloud.comuv.com/Upload/images/1.png)  
Τον Μάρτιο, βγήκε η έκδοση GNOME 3.12 ([δείτε τι νέο ενσωματώνει](<https://help.gnome.org/misc/release-notes/3.12/>)). Δυστυχώς, η έκδοση 3.12 δεν θα είναι διαθέσιμη στην επόμενη έκδοση openSUSE 13.2 (θα είναι έτοιμη το Νοέμβριο), διότι τότε θα είναι έτοιμη η επόμενη έκδοση GNOME, η 3.14. Η ομάδα openSUSE GNOME έχει φτιάξει το αποθετήριο [GNOME:/STABLE:/3.12](<http://download.opensuse.org/repositories/GNOME:/STABLE:/3.12/openSUSE_13.1/>) που μπορείτε να προσθέσετε στην έκδοση openSUSE 13.1. Η έκδοση openSUSE Tumbleweed έχει ενσωματώσει ήδη την τελευταία έκδοση GNOME 3.12.  
  
Πως μπορούμε να κάνουμε την αναβάθμιση λοιπόν.  
  
Καταρχήν ανοίξτε το τερματικό και κάντε πλήρη ενημέρωση του συστήματος (ως διαχειριστές):  
  
```bash
zypper up
```
  
Στη συνέχεια δώστε την εντολή για προσθήκη του αποθετηρίου:  
  
```bash
zypper ar obs://GNOME:/STABLE:/3.12/openSUSE_13.1/ GS312
```
  

> _Εναλλακτικά, μπορείτε να το προσθέσετε από το YaST. Στα αποθετήρια, μπορείτε να προσθέσετε το:_  
>    
>  http://download.opensuse.org/repositories/GNOME:/STABLE:/3.12/openSUSE_13.1/  
>    
>  _Ονομάστε το**GS312** (ώστε να ακολουθήσετε τον οδηγό αναβάθμισης όπως γράφτηκε εδώ)._

  
Και στη συνέχεια κάνετε την αναβάθμιση στο τερματικό:  
  
```bash
zypper dup --from GS312
```
  
Αναμένετε λίγη ώρα μέχρι να ολοκληρωθεί η αναβάθμιση:  
  
![](http://owncloud.comuv.com/Upload/images/6.png)  
Κάντε και μια επαννεκίνηση...  
  
![](http://owncloud.comuv.com/Upload/images/7.png)  
Για περισσότερες πληροφορίες, μπορείτε να απευθυνθείτε κατευθείαν στα κανάλια επικοινωνίας:  
  
\- στο IRC: **#openSUSE-gnome** @ irc.freenode.net  
\- με mail: **openSUSE-gnome AT opensuse DOT org**
