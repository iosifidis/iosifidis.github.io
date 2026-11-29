---
title: "Εγκατάσταση Kingsoft Office σε openSUSE"
date: 2013-06-22T09:28:00.001Z
lastmod: 2013-06-22T09:28:42.501Z
slug: "kingsoft-office-opensuse"
categories:
  - "Kingsoft Office"
  - "fedora"
  - "MATE"
  - "opensuse-gr"
  - "office"
  - "Gnome"
  - "Kingsoft"
  - "openSUSE"
featured_image: "http://hacklog.in/wp-content/uploads/2013/06/kingsoft-apps-installed.jpg"
author: "Efstathios Iosifidis"
---

Πιθανό να μην γνωρίζετε την σουίτα γραφείου [Kingsoft](<http://www.kingsoftstore.com/>). Προσωπικά την έχω εγκαταστήσει σε Android, μιας και δεν υπάρχει άλλο αντίστοιχη σουίτα σε android. Όμως τι γίνεται σε Linux και ειδικότερα σε openSUSE; Θέλει λίγο ψάξιμο για να το εγκαταστήσετε.  
  
1\. Καταρχήν κατεβάστε το αρχείο (μία γραμμή):  
  
```bash
wget http://hacklog.in/openSUSE/packages/kingsoft-office-9.1.0.4032-2.i386.rpm
```
  

<!--more-->

2\. Το αρχείο είναι για 32bit και θα χρειαστεί να εγκαταστήσετε και κάποιες βιβλιοθήκες. Απλά δώστε σε τερματικό (στην ίδια γραμμή):  
  
```bash
sudo zypper in fetchmsttfonts libstdc++33-32bit libGLU1-32bit libICE6-32bit libSM6-32bit libXrender1-32bit libfreetype6-32bit libglib-2_0-0-32bit libgmodule-2_0-0-32bit libgobject-2_0-0-32bit libgstaudio-1_0-0-32bit libgstinterfaces-0_10-0-32bit libgthread-2_0-0-32bit libmng1-32bit libpng12-0 fontconfig-32bit cups-libs-32bit
```
  
Το **fetchmsttfonts** εγκαθιστά γραμματοσειρές της Microsoft όπως Arial, Verdana, Impact, Lucida Sans κλπ.  
  
3\. Το Kingsoft Office απαιτεί και το πακέτο **libtiff.so.4**. Αν δεν το βρείτε σε κάποιο αποθετήριο (που μάλλον δεν θα το βρείτε), υπάρχει σε άλλο πακέτο που λέγεται _sikuli_ και μπορείτε να το βρείτε στο [rpm.pbone.net](<http://rpm.pbone.net/index.php3/stat/4/idpl/20939368/dir/opensuse_12.x/com/sikuli-0.10.2-10.1.i586.rpm.html>). Κατεβάστε το και εγκαταστήστε το με τις εντολές (δυο γραμμές):  
  
```bash
wget http://hacklog.in/openSUSE/packages/sikuli-0.10.2-10.1.i586.rpm
sudo zypper in sikuli-0.10.2-10.1.i586.rpm
```
  
Κατά την εγκατάσταση, θα σας ειδοποιήσει για εξαρτήσεις. Αγνοήστε τις και συνεχίστε την εγκατάσταση.  
  
4\. Τώρα που όλες οι βιβλιοθήκες και οι εξαρτήσεις είναι εγκατεστημένες, μπορείτε να προχωρήσετε με την εγκατάσταση του πακέτου Kingsoft Office που κατεβάσατε στην αρχή (ως διαχειριστές πάντα).  
  
rpm -ivh kingsoft-office-9.1.0.4032-2.i386.rpm   
  
Τώρα πάντε Applications > Office.  
  
![Kingsoft office](http://hacklog.in/wp-content/uploads/2013/06/kingsoft-apps-installed.jpg)   
  
Και να πως φαίνεται...  
  
![Kingsoft office](http://hacklog.in/wp-content/uploads/2013/06/kingsoft-office-writer-running-on-opensuse.png)   
  
Το ίδιο αρχείο μπορεί να εγκατασταθεί και σε Fedora.  
  
ΠΗΓΗ:  
[Install Kingsoft Office on openSUSE](<http://hacklog.in/install-kingsoft-office-on-opensuse/>)
