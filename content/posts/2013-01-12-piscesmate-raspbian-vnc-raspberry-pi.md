---
title: "Pisces+MATE (Raspbian) και VNC στο Raspberry Pi"
date: 2013-01-12T22:26:00Z
lastmod: 2013-03-27T23:32:30.608Z
slug: "piscesmate-raspbian-vnc-raspberry-pi"
categories:
  - "Raspberry Pi"
  - "Pisces"
  - "MATE"
  - "raspbian"
  - "VNC"
featured_image: "http://www.raspbian.org/static/common/raspbian_logo.png"
author: "Efstathios Iosifidis"
---

![](http://www.raspbian.org/static/common/raspbian_logo.png)  
Είδαμε πως μπορούμε να εγκαταστήσουμε στην κάρτα [SD το Raspbian](</2012/08/raspberrydebianraspbian-raspberry-pi.html>). Αυτή τη φορά προτίμησα το [Pisces+MATE](<http://www.raspbian.org/FrontPage>). Γραφικό περιβάλλον MATE όπου χρησιμοποιεί 75M μόνο στην αδράνεια.  
  
1\. Καταρχήν κατεβάστε το image που θα βρείτε [εδώ](<http://www.raspbian.org/PiscesMATEImages>). Ακολουθήστε τις ίδιες οδηγίες από τον παραπάνω σύνδεσμο, για το πως θα φτιάξετε την κάρτα SD.  
  
2\. Εκκίνησα τον Raspberry συνδεδεμένο στο router μου. Αφού άνοιξε, βρήκα την IP του (μέσα από το router μου). Άνοιξα τερματικό και συνδέθηκα με ssh (πχ ssh root@192.168.1.3) και έδωσα ως συνθηματικό το raspbian. Ας μην ξεχνάμε ότι κωδικοί του image είναι:  
  
user: root pass: raspbian user: raspbian pass: raspbian    
  

<!--more-->

3\. Ακολούθησα τις οδηγίες και έδωσα τις εντολές:  
  
Ρύθμιση timezone:  
  
dpkg-reconfigure tzdata   
  
Ρύθμιση εντοπιότητας:  

```bash
apt-get install locales dpkg-reconfigure locales
```
  
Ρύθμιση πληκτρολογίου:  

```bash
apt-get install keyboard-configuration dpkg-reconfigure keyboard-configuration
```
  
Εγκατάσταση Gnu C/C++ compiler και εργαλείων:  

```bash
apt-get install build-essential
```
  
4\. Ακολούθησε μια γενναία αναβάθμιση (κράτησε ώρα):  

```bash
apt-get update && apt-get dist-upgrade
```
  
καθώς και έλεγχος ημερομηνίας-ώρας firmware κλπ:  
rpi-update   
  
  
Λαμπρά, τώρα έπρεπε να εγκατασταθεί το VNC.  
  
1\. Δίνουμε την εντολή για να εγκατασταθεί ο server:  

```bash
apt-get install tightvncserver
```
  
2\. Στη συνέχεια εκκινούμε τον VNC:  
vncserver :1 -geometry 1024x600 -depth 16 -pixelformat rgb565   
  
Στη συνέχεια θα ερωτηθείτε για εισαγωγή συνθηματικών.  
  
Την τελευταία εντολή την εκτέλεσα κάθε φορά που ήθελα να μπω με το VNC.  
  
Στη συνέχεια ανοίγετε το αγαπημένο σας πρόγραμμα VNC από τον υπολογιστή σας. Εγώ χρησιμοποίησα το **Σύνδεση απομακρυσμένης επιφ. εργασίας (vinagre)**. Πατήστε σύνδεση και συνδεθείτε στην:  
192.168.1.3:1   
Το 1 είναι ο αριθμός που εισάγατε στο vncserver. Η θύρα ουσιαστικά είναι η 5901  
  
  
Δείτε μερικές φωτογραφίες:  
![](/images/raspberry-pi/raspberry/pisces-mate/pisces-mate.png) ![](/images/raspberry-pi/raspberry/pisces-mate/pisces-midori.png)
