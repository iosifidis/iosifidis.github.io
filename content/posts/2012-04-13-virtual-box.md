---
title: "Το Virtual Box δεν αναγνωρίζει τα εγκατεστημένα λειτουργικά συστήματα μετά από νέα εγκατάσταση; [ΛΥΘΗΚΕ]"
date: 2012-04-13T19:48:00.006Z
lastmod: 2012-05-21T17:24:34.922Z
slug: "virtual-box"
categories:
  - "virtual box"
featured_image: "http://dl.dropbox.com/u/20413076/opensuse/vbox/vbox_error.jpg"
author: "Efstathios Iosifidis"
---

Τελευταία έκανα πολλές αλλαγές στο σταθερό μου σύστημα. Είχε σπάσει (είχα εγκατεστημένη την 11.4 με Gnome 3 ενώ είχε βγει ήδη η 12.1). Αναγκάστηκα λοιπόν και το εγκατέστησα εκ νέου. Εντυπωσιάστηκα με το πόσο πιο γρήγορο έγινε από την 11.4.  
  
Εγκατέστησα λοιπόν το [Virtual Box](<https://www.virtualbox.org/wiki/Linux_Downloads>) και θέλησα να δω αν ανοίγουν κανονικά αυτά που είχα εγκατεστημένα. Μάταια όμως. Μου έβγαζε το εξής μήνυμα:  
  
![](http://dl.dropbox.com/u/20413076/opensuse/vbox/vbox_error.jpg)  

<!--more-->

  
  
Έδωσα αυτό που ζητούσε:  
  

> /etc/init.d/vboxdrv setup

  
  
Αλλά επέστρεφε σφάλμα το εξής:  
  

> /usr/share/virtualbox/src/vboxhost/vboxdrv/build_in_tmp: line 55: make: command not found

  
  
Η λύση λοιπόν ποια είναι; Σε τερματικό δώστε τις εντολές:  
  

> su -l  
> zypper in -t pattern devel_basis  
> zypper in kernel-devel kernel-desktop-devel kernel-source kernel-syms  
> service vboxdrv setup

  
  
Η τελευταία service vboxdrv setup είναι ίδια με την /etc/init.d/vboxdrv setup.  
  
Σιγουρευτείτε και ότι έχετε προσθέσει τον χρήστη στην ομάδα:  
  

> su -l  
> usermod -A vboxusers diamond_gr

  
  
Επανεκκινήστε το σύστημα και είστε ΟΚ.
