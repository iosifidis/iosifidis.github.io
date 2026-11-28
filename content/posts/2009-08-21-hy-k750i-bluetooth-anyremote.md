---
title: "Διαχείριση του H/Y από K750i μέσω Bluetooth και Anyremote"
date: 2009-08-21T17:16:00Z
lastmod: 2012-09-10T19:41:16.607Z
slug: "hy-k750i-bluetooth-anyremote"
categories:
  - "Bluetooth remote control"
  - "k750i"
featured_image: "/images/000webhost/bluetooth/Rhythmbox_any.png"
author: "Efstathios Iosifidis"
---

ΥΛΙΚΑ:  
  
Έχω το εξής bluetooth (lsusb)  
  
0a12:0001 Cambridge Silicon Radio, Ltd Bluetooth Dongle (HCI mode)  
  
ΤΗΛΕΦΩΝΟ: K750i (παίζει με όλα τα τηλέφωνα που τρέχουν JAVA)  
ΔΙΑΝΟΜΗ: Ubuntu 9.04 (Jaunty Jackalope)  
ΠΥΡΗΝΑΣ: 2.6.28-12-generic  
  
ΟΔΗΓΙΕΣ:  
Αφού βάλετε το Bluetooth στην USB και ενεργοποιήσετε το Bluetooth του τηλεφώνου  
1\. Κατεβάστε από το [Launchpad](<https://launchpad.net/~anyremote/+archive/ppa>) το αρχείο για την έκδοσή σας. Από εδώ κατέβασα και εκτέλεσα το [deb](<https://launchpad.net/~anyremote/+archive/ppa/+files/ganyremote_5.8~1ubuntu1~ppa1~jaunty1_all.deb>) αρχείο που είναι για GNOME. Έχει και αντίστοιχο για KDE.  
2\. Κατέβασα το αρχείο [JAR](<http://anyremote.sourceforge.net/anyRemote-32b.jar>) και το έβαλα στο κινητό μου και το έτρεξα για να εγκατασταθεί. Υπάρχει μια λίστα με διαφορετικά αρχεία στην διεύθυνση: [Είναι Jar και Jad.](<http://anyremote.sourceforge.net/dload.html>)  
3\. Έτρεξα τo ganyremote (μέσα στα Βοηθήματα). Όταν το τρέξεις πρώτη φορά θα ζητήσει να επιλέξεις τα directories.  
4\. Είχα στήσει την σύνδεση Bluetooth υπολογιστή-τηλεφώνου (από το προηγούμενο post). Έτρεξα το JAVA πρόγραμμα που εγκατέστησα στο κινητό. Πάτησα το δεξί πλήκτρο και επέλεξα Search. Βρήκε τον υπολογιστή μου και πάτησα το Connect. ΑΥΤΟ ΗΤΑΝ. Συνδέθηκε και μπόρεσα να τρέξω (για δοκιμή) το Amarok.  
  
Παράδειγμα οθόνης κινητού:  
  
![Rhythmbox](/images/000webhost/bluetooth/Rhythmbox_any.png)  
  
Το ganyremote δίπλα στο ρολογάκι.  
  
![Ganyremote Tray](/images/000webhost/bluetooth/ganyremote-tray.png)  
  
Το παράθυρο που επεξεργάζεσαι τις εφαρμογές.  
  
![Επεξεργασία εφαρμογών](/images/000webhost/bluetooth/ganyremote1.jpg)  
  
Στο documentation έχει πως να στήσεις τα κουμπιά νεων προγραμμάτων.  
  
Πηγή:  
[Official Anyremote site](<http://anyremote.sourceforge.net/>)  
[Documentation](<http://anyremote.sourceforge.net/docs.html>)  
  
Φωτογραφίες προϊόντων:  
![Bluetooth](/images/000webhost/bluetooth/bluetooth.jpg) ![K750i](/images/000webhost/bluetooth/k750i.jpg)
