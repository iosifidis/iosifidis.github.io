---
title: "GNOME 3 : Change windows button position (left)"
date: 2013-07-05T21:32:00Z
lastmod: 2017-09-22T08:05:45.238Z
slug: "gnome-3-change-button-position-left"
categories:
  - "gnome-shell"
  - "buttons"
  - "left"
  - "dconf"
  - "gnome-en"
  - "Gnome"
featured_image: "https://www.dropbox.com/s/hcco40m8tfu5hkp/dconf-left.png?raw=1"
author: "Efstathios Iosifidis"
---

Ubuntu decided to move the windows buttons from right to left. Many users found the way to move them back to what they used all those years. So the new trend is what Ubuntu did (MAC OSX has the buttons on the left side already).  
  
Personally, I don't have problem if they're on the left. I use MAC already (not so often). So I moved the buttons to GNOME-Shell (that I use everyday). How I did it?  
  
1\. Open dconf (for openSUSE users, you can install it using the [ymp file](<http://software.opensuse.org/ymp/openSUSE:12.3/standard/dconf.ymp>) if you use openSUSE 12.3).  
  
2\. Go to **gnome >shell>overrides** and change the default value of _button-layout_ from **:close** to **close,maximize,minimize:menu** and the buttons will move.  
  
![](https://www.dropbox.com/s/hcco40m8tfu5hkp/dconf-left.png?raw=1)
