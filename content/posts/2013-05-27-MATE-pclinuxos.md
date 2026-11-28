---
title: "Install MATE on PCLinuxOS"
date: 2013-05-27T18:57:00Z
lastmod: 2017-10-18T12:06:21.088Z
slug: "MATE-pclinuxos"
categories:
  - "MATE"
  - "pclinuxos"
featured_image: "https://www.dropbox.com/s/9v66b4xbc8jl9dj/pclos_c.jpg?raw=1"
author: "Efstathios Iosifidis"
---

![PCLinuxOS.gr](https://www.dropbox.com/s/9v66b4xbc8jl9dj/pclos_c.jpg?raw=1)  
  
As you probably know, PCLinuxOS is a KDE based distro. Although there is a GNOME site (sub-community) called [Linux Gator](<http://linuxgator.org/>), it seems that GNOME is still using version GNOME 2.32. You can download [GNOME ZEN Mini](<http://ge.tt/93lE3L8?c>) to test GNOME, but as you can see, the ISO is more than a year old (January 2012). So if you want to download and install it, change your [repositories from the list](<http://pclinuxoshelp.com/index.php/Choosing_the_Right_Repository>). On the other hand, MATE desktop has a lot of bugfixes and new features. So you better install and use it.  
  

<!--more-->

If you don't have PCLinuxOS installed, you can either download the GNOME version or download some MINI version from the site <http://www.pclinuxos.com> (eg for LXDE, download from [Finish server](<http://pclinuxos.fi/pub/isos/>)).  
  
After doing all updates, you should add the following repository:  
  
rpm http://repo.pclinuxos.su/rulinuxos/apt/ etc/i586 mate   
  
How to do that? The easiest way is to open **Synaptic** and add it there, as the picture shows:  
  
![Add MATE repository PCLOS](https://www.dropbox.com/s/mr14aytcz4rw5sh/pclos_repo_MATE.jpg?raw=1)  
  
Reload the repositories, and search for **mate** (or **task-mate**). Mark it for install and hit the apply button. After installation, log out and then back in, choosing MATE as your session. From now on you can see:  
  
![PCLinuxOS MATE](https://www.dropbox.com/s/1gzztjsm6cdcjmy/pclos_MATE.jpg?raw=1)  
  
**Alternative:**  
There are also some rpm packages:  
  
1\. <http://repo.pclinuxos.su/rulinuxos/apt/etc/i586/RPMS.mate/task-mate-minimal-1.4.0-2pclos2013.noarch.rpm>  
  
2\. <http://repo.pclinuxos.su/rulinuxos/apt/etc/i586/RPMS.mate/task-mate-1.4.0-2pclos2013.noarch.rpm>  
  
Also you can download the [ISO](<http://repo.pclinuxos.su/rulinuxos/live-cd/pclinuxos-mate-2013.04-rus-office.iso>) (it's Russian, but you can change it to your language).  
  
Source:  
[MATE-desktop для PCLinuxOS](<http://pclinuxos.su/index.php/novosti/203-mate-desktop-dlya-pclinuxos>)
