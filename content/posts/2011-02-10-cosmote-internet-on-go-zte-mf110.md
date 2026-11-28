---
title: "Εγκατάσταση Cosmote Internet on the go (ZTE MF110) σε Fedora"
date: 2011-02-10T12:51:00Z
lastmod: 2017-09-20T08:47:17.348Z
slug: "cosmote-internet-on-go-zte-mf110"
categories:
  - "cosmote"
  - "fedora"
  - "broadband"
  - "mobile"
  - "ZTE"
  - "MF110"
  - "MF636"
featured_image: "https://www.dropbox.com/s/bqwxjgn8jkejrf3/cosmote.png?raw=1"
author: "Efstathios Iosifidis"
---

Θα δούμε πως μπορούμε να εγκαταστησουμε το Cosmote Internet on the go με το modem ZTE Μ110.  
Ακολουθώντας κάποια βήματα για τις διανομές [openSUSE](</2011/01/cosmote-internet-on-go-zte-mf110.html>) και [PCLinuxOS](</2011/01/cosmote-internet-on-go-zte-mf110_15.html>), καταφέραμε να το κάνουμε να δουλέψει σε Fedora 14.  
Σας συμβουλεύουμε, το PIN να είναι τετραψήφιο.  
  
Το modem δουλεύει κανονικά και με το Livecd. Και να τα αποτελέσματα:  
  
Καταρχήν το modem έγραφε από έξω ZTE Corporation MF110 (στην πραγματικότητα έχει το M636). Η lsusb έδωσε το αποτέλεσμα  
  
Bus 001 Device 006: ID 19d2:0031 ONDA Communication S.p.A. ZTE MF636  
  
![](https://www.dropbox.com/s/bqwxjgn8jkejrf3/cosmote.png?raw=1)  
  
Τοποθετήστε το USB σε μια θύρα. Θεωρητικά, αν περιμένετε, μπορούν να γίνουν όλα αυτόματα. Θα χρειαστεί μόνο αν βάλετε το PIN. Για χειροκίνητη εγκατάσταση, ακολουθήστε τα παρακάτω:  
  
1\. Ανοίξτε το Network Connections>Mobile broadband. Στη συνέχεια επιλέξτε Add.  
  
![](https://www.dropbox.com/s/p1vmp7fc4tocxp2/2.png?raw=1)  
  
2\. Στο παράθυρο πατήστε Forward.   
  
![](https://www.dropbox.com/s/g4d0cgpbtc6uvsg/3.png?raw=1)  
  
3\. Επιλέξτε Ελλάδα (Greece) και πατήστε Forward.  
  
![](https://www.dropbox.com/s/cixuon4p5crsaia/4.png?raw=1)  
  
4\. Στην οθόνη επιλέξτε Cosmote και πιέστε Forward.  
  
![](https://www.dropbox.com/s/1vwct7zm2645lyz/5.png?raw=1)  
  
5\. Στις 2 επόμενες οθόνες επιλέξτε Forward και Apply αντίστοιχα.  
  
![](https://www.dropbox.com/s/iin80i7jpj6doul/6.png?raw=1)  
  
![](https://www.dropbox.com/s/szr8pn1ng97mrq5/7.png?raw=1)  
  
6\. Στην επόμενη οθόνη, θα χρειαστεί να προσθέσετε τις παρακάτω πληροφορίες.  
  
Connection Name: COSMOTE  
Connect Automatically   
Number: *99***1#  
Username: user  
Password: pass  
PIN: το PIN που σας έδωσε η εταιρία.  
  
Πρέπει να μοιάζει με το παρακάτω:  
  
![](https://www.dropbox.com/s/euv0ztldqn9xykl/8.png?raw=1)  
  
Πατήστε Apply.  
  
7\. Πιθανό να σας ζητήσει PIN (το PIN από την εταιρία).  
  
![](https://www.dropbox.com/s/769weal19aylhnz/10.png?raw=1)  
  
Αυτά θα σας ζητούσε αν δεν το το ρυθμίζατε με το χέρι.  
  
8\. Και είστε έτοιμοι. Όπως δείχνει η παρακάτω οθόνη, έχετε συνδεθεί στο διαδίκτυο μέσω το δίκτυο της Cosmote.  
  
![](https://www.dropbox.com/s/hgsnmlw8x9sajmv/11.png?raw=1)
