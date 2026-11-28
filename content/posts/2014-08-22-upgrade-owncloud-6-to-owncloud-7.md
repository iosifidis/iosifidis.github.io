---
title: "Εύκολη αναβάθμιση ownCloud 6 σε ownCloud 7 σε free host"
date: 2014-08-22T10:53:00Z
lastmod: 2014-08-22T14:41:40.737Z
slug: "upgrade-owncloud-6-to-owncloud-7"
categories:
  - "αναβάθμιση"
  - "owncloud"
  - "owncloud 7"
featured_image: "http://dl.dropbox.com/u/20413076/owncloud/raspberry/owncloud-logo.jpg"
author: "Efstathios Iosifidis"
---

[![](http://dl.dropbox.com/u/20413076/owncloud/raspberry/owncloud-logo.jpg)](<http://owncloud.org/>)  
Με την έλευση της έκδοσης [ownCloud 7](<http://owncloud.org/seven/>), ήρθε η ώρα να αναβαθμίσω και εγώ την εγκατάσταση του ownCloud που έχω σε ένα [free host](<http://t15.org/>).  
  
Στην επίσημη τεκμηρίωση, αναφέρει να γίνει η [αναβάθμιση με το Updater](<http://doc.owncloud.org/server/7.0/admin_manual/maintenance/update.html>). Στην δικιά μου εγκατάσταση δεν υπήρχε κάτι τέτοιο. Είτε ήταν απενεργοποιημένο, είτε κρυμμένο, δεν γνωρίζω.  
  
Ακολούθησα όμως την άλλη οδό που αναφέρει πάλι στην [τεκμηρίωση](<http://doc.owncloud.org/server/6.0/admin_manual/maintenance/update.html>).  
  
1\. Μπήκα με FTP και έσβησα όλους τους φακέλους-αρχεία εκτός των  
  
**/data  
/config**  
  
Αυτό το έκανα από το εσωτερικό ftp που έχει ο free host.  
  
2\. Στη συνέχεια, κατέβασα την [τελευταία έκδοση](<http://owncloud.org/install/>) τοπικά και την αποσυμπίεσα.  
  
3\. Ανέβασα με FTP όλους τους φακέλους-αρχεία (εκτός του _/config_). Περίμενα ΑΡΚΕΤΗ ώρα γιατί τα αρχεία ήταν αμέτρητα.  
  
4\. Όταν τελείωσε, έβαλα στον browser μου την διεύθυνση του ownCloud που έχω, και μου έβγαλε απλά μια οθόνη ότι το ownCloud αναβαθμίστηκε σε 7. Έδωσα το ίδιο username/password και όλα τα αρχεία ήταν εκεί.
