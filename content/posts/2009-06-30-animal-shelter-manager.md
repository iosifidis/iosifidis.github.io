---
title: "Εγκατάσταση Animal Shelter Manager (Διαχείριση Κτηνιατρείου)"
date: 2009-06-30T20:42:00Z
lastmod: 2012-09-10T19:41:16.721Z
slug: "animal-shelter-manager"
categories:
  - "Κτηνιατρική"
  - "Software"
featured_image: "http://sheltermanager.sourceforge.net/screenshots/ss_gtk2.png"
author: "Efstathios Iosifidis"
---

Το Animal Shelter Manager είναι ένα πρόγραμμα που μπορεί να χρησιμοποιηθεί για καταγραφή ζώων σε κτηνιατρείο, ξενοδοχείο ζώων, καταφύγιο ζώων.  
  
Η διαδικασία εγκατάστασης είναι:  
  
1\. Κατέβαστε από την διεύθυνση <http://sheltermanager.sourceforge.net/home.php> την έκδοση για Ubuntu Linux ([http://sourceforge.net/project/downloading.php?group_id=82533&filename=sheltermanager_2.3.8_i386.deb)](<http://sourceforge.net/project/downloading.php?group_id=82533&filename=sheltermanager_2.3.8_i386.deb>).  
  
*Εναλλακτικά μπορείτε να προσθέσετε repository. ΣΥΣΤΗΜΑ>ΔΙΑΧΕΙΡΙΣΗ ΣΥΣΤΗΜΑΤΟΣ>ΠΗΓΕΣ ΛΟΓΙΣΜΙΚΟΥ  
Πάντε στην 2η καρτέλλα (ΛΟΓΙΣΜΙΚΟ ΤΡΙΤΩΝ) και πατήστε το Προσθήκη. Προσθέστε το παρακάτω:  
  

> deb http://sheltermanager.sourceforge.net/deb/binary/ ./

  
  
Πατήστε  
Κλείσιμο-Επαναφόρτωση.  
Ανοίξτε το ΣΥΣΤΗΜΑ>ΔΙΑΧΕΙΡΙΣΗ ΣΥΣΤΗΜΑΤΟΣ>SYNAPTIC PACKAGE MANAGER και ψάξτε να εγκαταστήσετε shelter.  
  
  
2\. Εγκαταστήστε το deb αρχείο (θα εγκαταστήσει και 3 βιβλιοθήκες).  
Στη σελίδα τους λέει ότι εγκαθίσταται με:  
  

> dpkg -i sheltermanager-2.3.5_i386.deb

  
  
σαν root από το τερματικό.  
  
3\. Πρόσθεστε εκκινητή στις εφαρμογές. Η εντολή που δίνει στο τερματικό για να μπείτε είναι:  

> asm

  
4\. Την πρώτη φορά που θα τρέξει, θα ζητήσει που να έχει την βάση δεδομένων.  
Εγώ διάλεξα τοπικά (τα συνήθη Κτηνιατρεία/καταφύγια ζώων χρησιμοποιούν 1 υπολογιστή).  
  
5\. Ζητάει κωδικούς. Εκεί δίνουμε:  
USERNAME user  
PASSWORD letmein  
  
Και είμαστε μέσα στο πρόγραμμα.  
  
Το περιβάλλον εργασίας είναι:  
![](http://sheltermanager.sourceforge.net/screenshots/ss_gtk2.png)
