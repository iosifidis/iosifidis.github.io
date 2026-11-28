---
title: "Build του Kali Nethunter για το One Plus One"
date: 2016-10-17T21:57:00.001Z
lastmod: 2017-07-07T21:07:26.420Z
slug: "build-kali-nethunter-one-plus-one"
categories:
  - "nethunter"
  - "kali"
  - "build"
  - "1+1"
  - "one plus one"
  - "one+one"
featured_image: "https://www.dropbox.com/s/5kufvp27pa635kl/1plus1-nethunter.png?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/5kufvp27pa635kl/1plus1-nethunter.png?raw=1)  
Εδώ και καιρό, φίλος με το κινητό One Plus One και γνώστης-κολλημένος με το Kali Linux, έψαχνε να περάσει το Kali Nethunter στο κινητό του. Μετά από πολλές προσπάθειες από οδηγούς που έβρισκε στο Internet αποφασίσαμε να χτίσουμε, σύμφωνα με οδηγίες, το Nethunter για το τηλέφωνό του. Τα αρχεία που χρησιμοποιούσαμε ως τώρα ήταν generic και ίσως γι'αυτό να μην δουλεύανε στο κινητό του. Άλλοτε δεν έκανε αναβαθμίσεις, άλλοτε έβγαζε failed κατά την εγκατάσταση.  
  
Ακολουθήσαμε τις οδηγίες που βρήκαμε στο [wiki](<https://github.com/offensive-security/kali-nethunter/wiki>). Χρησιμοποιήσαμε τον υπολογιστή του που έχει εγκατεστημένο το kali linux.  
  
Ακολουθείστε τις παρακάτω οδηγίες, εάν θέλετε να χτίσετε το Nethunter για το δικό σας τηλέφωνο.  

<!--more-->

  
Αρχικά κάντε clone το αποθετήριο.  
  
root@kali:~# git clone https://github.com/offensive-security/kali-nethunter  
root@kali:~# cd kali-nethunter/nethunter-installer   
  
Προετοιμάστε το περιβάλλον: Πριν ξεκινήσετε να χτίζετε το Nethunter, πρέπει να κάνετε την αρχικοποίηση των συσκευών του αποθετηρίου (θα χρειαστεί στην επόμενη εντολή). Θα σας γίνουν κάποιες ερωτήσεις. Δώστε την εντολή:  
  
./bootstrap.sh   
  
Ωραία, τώρα είναι η στιγμή που θα χτίσει το αρχείο για το one plus one. Για βοήθεια, δώστε την εντολή  
  
python build.py -h  
  
Η σύνταξη της εντολής έχει ως εξής:  
  
usage: build.py [-h] [--device DEVICE] [--kitkat] [--lollipop] [--marshmallow]  
[--nougat] [--forcedown] [--uninstaller] [--kernel]  
[--nokernel] [--nosu] [--generic ARCH] [--rootfs SIZE]  
[--release VERSION]  
  
Εδώ παίζονται όλα τα λεφτά. Επιλέξτε την συσκευή που διαθέτετε (-d) καθώς και την έκδοση Cyanogen Mod που έχετε εγκατεστημένο στο τηλέφωνό σας Εμείς για την συσκευή one plus one με Cyanogen Mod 13, δώσαμε την εντολή:  
  
python build.py -d oneplus1 -m -fs full  
  
Θα περιμένετε αρκετή ώρα (επειδή χρησιμοποιήσαμε το full). Εάν βαριέστε να περιμένετε (ή δεν μπορείτε να το χτίσετε), μπορείτε να κατεβάσετε το αρχείο [nethunter-oneplus1-marshmallow-kalifs-full-20161017_165407.zip](<http://adf.ly/6023302/nethunter-oneplus1-marshmallow>).  
  
**ΠΡΟΣΟΧΗ:** Ανοίξτε κανονικά το τηλέφωνό σας και εισάγετε λογαριασμούς-σύνδεση με το ασύρματο κλπ. Στην συνέχεια κλείστε το και ανοίξτε το σε Recovery Mod. Εκεί θα φλασάρετε το παραπάνω αρχείο. Κάνει αρκετή ώρα. Όταν ανοίξετε το κινητό σας, θα κάνει επίσης αρκετή ώρα (5 λεπτά maximum). Οπότε μην ανησυχείτε.  
  
Για περισσότερες πληροφορίες για το πως μπορείτε να χτίσετε το Nethunter για άλλες συσκευές, δείτε τον σύνδεσμο  
<https://github.com/offensive-security/kali-nethunter/wiki/Building-Nethunter>
