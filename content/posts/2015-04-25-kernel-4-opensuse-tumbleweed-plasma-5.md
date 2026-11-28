---
title: "Kernel 4 σε openSUSE Tumbleweed και Plasma 5... και όμως γίνεται!!!"
date: 2015-04-25T23:39:00Z
lastmod: 2015-04-26T09:29:50.185Z
slug: "kernel-4-opensuse-tumbleweed-plasma-5"
categories:
  - "opensuse-gr"
  - "kernel 4"
  - "openSUSE"
  - "tumbleweed"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/opensuse/tumbleweed/kernel4/1.png"
author: "Efstathios Iosifidis"
---

Σε προηγούμενο άρθρο είδαμε πως μπορεί να γίνει εγκατάσταση το [KDE Plasma 5](</2015/04/kde-plasma-5-opensuse-tumbleweed.html>). Εδώ θα δούμε πως γίνεται η φόρτωση του πυρήνα 4.  
  
Κανονικά ο πυρήνας στο Tumbleweed είναι ο **3.19.4-1**. Έβαλα ένα αποθετήριο για να το τραβήξω. Ας δούμε λοιπόν την διαδικασία.  
  
1\. Προσθέστε το αποθετήριο.  
  
sudo zypper ar http://download.opensuse.org/repositories/Kernel:/stable/standard/ kernel_4  
  
2\. Κάντε μια ανανέωση και αποδεχτείτε το κλειδί.  
  
sudo zypper ref  
  
3\. Εάν είστε του τερματικού, δώστε την εντολή:  
  
sudo zypper in --repo kernel_4 kernel-default  
θα εγκατασταθούν και άλλα πακέτα (εγώ το έκανα μέσω του YaST. Το K3B είναι άσχετο)  
  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/tumbleweed/kernel4/1.png)

<!--more-->

  
όταν θα τελειώσει, θα ζητήσει επανεκκίνηση.  
  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/tumbleweed/kernel4/2.png)  
Να δηλαδή τι έχει κάνει...  
  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/tumbleweed/kernel4/3.png)  
4\. Μετά την επανεκκίνηση, όλα είναι ΟΚ.  
  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/tumbleweed/kernel4/4.png)  
Χρειάζομαι λίγο χρόνο για να δω εάν υπάρχει κάποιο θεματάκι αλλά μέχρι στιγμής δουλεύει μια χαρά.
