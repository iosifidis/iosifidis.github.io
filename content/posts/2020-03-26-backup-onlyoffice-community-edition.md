---
title: "Πώς να κάνετε backup το ONLYOFFICE Community Edition"
date: 2020-03-26T10:18:00Z
lastmod: 2020-03-26T10:18:15.368Z
slug: "backup-onlyoffice-community-edition"
categories:
  - "backup"
  - "community edition"
  - "onlyoffice"
featured_image: "/images/onlyoffice/onlyoffice-logo.png"
author: "Efstathios Iosifidis"
---

[![ONLYOFFICE](/images/onlyoffice/onlyoffice-logo.png)](</categories/onlyoffice/>)  
Σε προηγούμενο άρθρο είδαμε πως να κάνουμε [εγκατάσταση το την Community Edition του ONLYOFFICE](</2020/03/egatastasi-onlyoffice-community-edition-se-ubuntu-centos.html>). Εδώ θα δούμε πως να κανουμε αντίγραφο ασφαλείας.  
  

## **ONLYOFFICE Community Edition**

  
Στην έκδοση ONLYOFFICE Community Edition, μπορείτε να αποθηκεύσετε ένα αντίγραφο των δεδομένων σας με μη αυτόματο τρόπο από το σημείο αποθήκευσης. Βρείτε τα αρχεία που περιέχουν δεδομένα ONLYOFFICE. Εδώ είναι οι τοποθεσίες σε εγκαταστάσεις _Windows_ , _Linux_ και _Docker_ :  
  
**Windows server**. Τα αρχεία ONLYOFFICE αποθηκεύονται στους ακόλουθους φακέλους από προεπιλογή, εκτός αν έχετε εγκαταστήσει ONLYOFFICE αλλού:  
  
c:\Program Files\Ascensio System SIA\ONLYOFFICE\Data\  
c:\Program Files\Ascensio System SIA\ONLYOFFICE\WebStudio\   
  
**Linux server**. Τα δεδομένα του ONLYOFFICE αποθηκεύονται στον φάκελο:  
  
/var/www/onlyoffice/Data/.  
  
**Docker container**. Οι φάκελοι στα Docker container (όχι στον κεντρικό υπολογιστή) που περιέχουν δεδομένα ONLYOFFICE είναι:  
  
/var/log/onlyoffice  
/var/www/onlyoffice/Data  
/var/lib/mysql  
  
Σημείωση: Εάν χρησιμοποιείτε εγκατάσταση Windows ή Linux, δημιουργήστε το αρχείο αντιγράφων ασφαλείας της βάσης MySQL χρησιμοποιώντας το λογισμικό της επιλογής σας (συνιστούμε τη χρήση HeidiSQL).  
  
Εάν δημιουργείτε αντίγραφα ασφαλείας των δεδομένων σας για τη μεταφορά από μια επιλογή εγκατάστασης σε άλλη, ακολουθήστε τις οδηγίες μεταφοράς στο [Κέντρο βοήθειας](<https://helpcenter.onlyoffice.com/server/community.aspx>).  
  
ΠΗΓΗ (πλήρεις οδηγίες):  
[How to backup ONLYOFFICE: a complete guide](<https://www.onlyoffice.com/blog/2020/03/how-to-backup-onlyoffice-a-complete-guide/>)
