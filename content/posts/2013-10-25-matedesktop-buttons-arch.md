---
title: "Μετακίνηση κουμπιών στα αριστερά στο #MATE_Desktop του Arch Linux"
date: 2013-10-25T19:50:00.001Z
lastmod: 2013-11-05T13:15:12.418Z
slug: "matedesktop-buttons-arch"
categories:
  - "arch linux"
  - "buttons"
  - "MATE"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/arch/dconf-editor.png"
author: "Efstathios Iosifidis"
---

Έχουμε δει πως μπορούμε να εγκαταστήσουμε το [MATE Desktop στο Arch Linux](</2013/10/matedesktop-arch-linux.html>). Δυστυχώς οι δοκιμές με την [εντολή mateconftool](</2013/07/mate-change-windows-button-position-left.html>) δεν δούλεψαν. Η λύση δόθηκε μέσα από το dconf-editor.  
  
Ανοίξτε και μετακινηθείτε στο **org > mate > macros > general** και αλλάξτε το _button-layout_ σε **close,maximize,minimize:menu**  
![](https://dl.dropboxusercontent.com/u/20413076/arch/dconf-editor.png)
