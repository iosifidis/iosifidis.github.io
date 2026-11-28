---
title: "Στατική IP στο openSUSE με χρήση τερματικού"
date: 2015-11-21T17:01:00Z
lastmod: 2019-07-30T15:38:20.704Z
slug: "staticip-opensuse"
categories:
  - "static ip"
  - "opensuse-gr"
  - "στατική IP"
  - "openSUSE"
featured_image: "https://www.dropbox.com/s/anhmgd91ylak9a8/geeko-head-black.png?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/anhmgd91ylak9a8/geeko-head-black.png?raw=1)  
Έχω αναφερθεί πως μπορεί να βάλει κάποιος στατική IP με την [χρήση του YaST](</2015/05/set-static-ip-on-your-opensuse-raspberry-pi.html>). Το συγκεκριμένο άρθρο αναφέρεται στο Raspberry Pi αλλά η χρήση του είναι ίδια και σε υπολογιστή.  
  
Εδώ θα δούμε πως μπορούμε να ορίσουμε στατική IP με την χρήση τερματικού (όχι του YaST ncurses).  
Πρέπει να αλλάξουμε 3 αρχεία.  
  
Έστω ότι θέλετε να ορίσετε την IP: _192.168.1.100_  
  
1\. Πρώτο αρχείο είναι το εξής:  
  
sudo nano /etc/sysconfig/network/ifcfg-eth0  
Εδώ εάν η κάρτα δικτύου σας έχει άλλο όνομα, θα βάλετε το αντίστοιχο όνομα (αντί για eth0). Συνήθως υπάρχει μέσα στον κατάλογο network. Το αρχείο σας πρέπει να το αλλάξετε και να είναι όπως το παρακάτω:  
  
BOOTPROTO='static'  
BROADCAST=''  
ETHTOOL_OPTIONS=''  
IPADDR='192.168.1.100'  
MTU='1500'  
NAME=''  
NETMASK='255.255.255.0'  
NETWORK=''  
REMOTE_IPADDR=''  
STARTMODE='auto'  
ZONE=public  
USERCONTROL='no'  
  
2\. Επόμενο αρχείο που πρέπει να αλλάξετε είναι:  
  
sudo nano /etc/sysconfig/network/routes  
και να γράψετε την IP του router σας.  
  
default 192.168.1.1 - -   
3\. Τέλος ελέξτε και το   
  
sudo nano /etc/resolv.conf  
και εδώ εισάγετε την IP του router σας. Λογικά θα την έχει πάρει αυτόματα, αλλά για να είστε σίγουροι, τσεκάρετε το αρχείο αν την έχει.  
  
nameserver 192.168.1.1
