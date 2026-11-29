---
title: "Διόρθωση ήχου στο Skype για το Arch Linux"
date: 2014-04-10T12:48:00.001Z
lastmod: 2017-07-07T22:34:15.168Z
slug: "skype-arch-linux-audio-playback"
categories:
  - "Arch Linux"
  - "Skype"
  - "ήχος"
featured_image: "https://www.dropbox.com/s/ucyrqqgn9ipton3/arch-8bit.jpg?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/ucyrqqgn9ipton3/arch-8bit.jpg?raw=1)  
Εδώ και πόσους μήνες που χρησιμοποιώ Arch Linux δεν αντιμετώπισα κάποιο θέμα με το Skype. Δούλευε καμπάνα.  
Τελευταία (πιθανό μετά από αναβαθμίσεις), βλέπω το μήνυμα   
  
**Problem with Audio Playback**   
  
Όπα; Τι έγινε; Χρησιμοποίησα τις παραθυρικές λογικές. Κάνω απεγκατάσταση το Skype και σβήνω τον φάκελο, ώστε να δημιουργηθούν όλα από την αρχή. Πάλι το ίδιο αποτέλεσμα.  
  
Και εδώ ήρθε το [forum](<https://bbs.archlinux.org/viewtopic.php?pid=1118013#p1118013>) να δώσει την απάντηση. Πολύ απλά, εγκατέστησα τα παρακάτω.  
  
```bash
sudo pacman -S lib32-libpulse lib32-alsa-plugins lib32-libpulse
```
  
Κάνω μια επανεκκίνηση και το Skype δουλεύει κανονικότατα.
