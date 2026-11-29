---
title: "Διόρθωση ήχου σε Linux Mint 17 (λογικά και σε Ubuntu 14.04)"
date: 2014-07-16T08:33:00.002Z
lastmod: 2014-07-16T08:33:56.177Z
slug: "sound-linux-mint-17-ubuntu-1404"
categories:
  - "Ubuntu"
  - "Linux Mint"
  - "ήχος"
author: "Efstathios Iosifidis"
---

Πρόσφατα αντιμετώπισα ένα πρόβλημα ήχου σε Linux Mint 17. Δεν υπήρχε αναφορά εγκατάστασης-αναβάθμισης συστήματος. Απλά δεν υπήρχε ήχος. Έψαξα στις ρυθμίσεις και όντως δεν υπήρχε συσκευή ήχου.  
  
Άνοιξα το τερματικό και έδωσα την εντολή:  
  
$ sudo alsa force-reload  
  
Έκανα μια επανεκκίνηση και επανήλθε ο ήχος.  
  
Η παραπάνω εντολή, αυτό που κάνει ουσιαστικά είναι:  
  
# Απεγκατάσταση των οδηγών ήχου  
$ sudo apt-get remove --purge alsa-base pulseaudio  
  
# Εγκατάσταση των οδηγών ήχου  
$ sudo apt-get install alsa-base pulseaudio  
  
# Επαναφόρτωση των οδηγών ήχου (όπως και η παραπάνω εντολή)  
$ sudo alsa force-reload
