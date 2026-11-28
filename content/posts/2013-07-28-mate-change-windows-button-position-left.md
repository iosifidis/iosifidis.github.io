---
title: "MATE: Change windows button position (left)"
date: 2013-07-28T08:09:00Z
lastmod: 2013-08-15T22:25:19.704Z
slug: "mate-change-windows-button-position-left"
categories:
  - "FOSS"
  - "buttons"
  - "MATE"
author: "Efstathios Iosifidis"
---

We saw how to change position of the [buttons on GNOME 3](</2013/07/gnome-3-change-button-position-left.html>). Here we'll see how it's done on MATE. It's easier.  
  
Open terminal and use the command (one line):  
  
mateconftool-2 --set /apps/marco/general/button_layout --type string "close,minimize,maximize:menu"   
  
If you don't like it (or you cannot use it), you can use the command (one line):  
  
mateconftool-2 --set /apps/marco/general/button_layout --type string "menu:minimize,maximize,close"
