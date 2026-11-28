---
title: "Install MATE on openSUSE 13.2"
date: 2014-11-04T12:21:00Z
lastmod: 2018-02-28T21:49:20.882Z
slug: "install-mate-on-opensuse-132"
categories:
  - "13.2"
  - "install"
  - "MATE"
  - "openSUSE MATE"
  - "opensuse-en"
  - "network install"
featured_image: "https://en.opensuse.org/images/9/98/MATE_opensuse_black.png"
author: "Efstathios Iosifidis"
---

![](https://en.opensuse.org/images/9/98/MATE_opensuse_black.png)  
openSUSE 13.2 is out. This is the first version that [MATE](<https://en.opensuse.org/Portal:MATE>) is included officially. Unfortunately, there's no option to install it as a whole but you can install it following the instructions.  
  
**Initial Installation**  
1\. First of all, [download the NET installation ISO or the DVD](<http://software.opensuse.org/>) (prefer the NET installation because it'll be faster to download it).  
  
2\. Start your computer either with USB (NET installation) or DVD. You have to check your BIOS settings for that. Click Installation and wait.  
  
![Install](https://www.dropbox.com/s/o95ia7xgaqnu274/1.png?raw=1)  
![Install](https://www.dropbox.com/s/bbvgz61mq20pe5l/2.png?raw=1)

<!--more-->

  
3\. Accept the Licence. Choose English (NOT your native language).  
  
![Licence](https://www.dropbox.com/s/6sj7gjwlgiy5f4r/3.png?raw=1)  
4\. Next step, SYSTEM PROBING.  
  
![System Probing](https://www.dropbox.com/s/6sj7gjwlgiy5f4r/3.png?raw=1)  
5\. New part of the installation procedure is this question. Do you want to add extra repositories? Do you want to use add-on products?  
  
![Extra repositories](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/5.png)  
6\. Here is the partitioning. Default filesystem is **btrfs** for root partition.  
  
![Partitioning](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/6.png)  
You can change anything you want by clicking on **Expert Partitioner**.  
  
![Partitioning](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/7.png)  
7\. Next step is time zone. Set the correct timezone.  
  
![Time zone](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/8.png)  
8\. Here choose **Minimal X Window**. This will install ICEWM.  
  
![Install Minimal X Window](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/9_1.png)  
9\. Write your name/username/password you want to use.  
  
![Username/password](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/10.png)  
If the password is weak, it'll warn you.  
  
![Weak password](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/11_1_1.png)  
10\. All set. You're ready to install.  
  
Here is an overview.  
![Install overview](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/12.png)  
Are you sure you want to install?  
![Install](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/13.png)  
11\. Wait until it's over.  
  
![Install](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/14.png)  
![Install](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/15.png)  
![Install](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/16.png)  
![Install](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/17.png)  
12\. Restart and wait for the login screen.  
  
![Restart](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/18.png)  
![Boot](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/19.png)  
![Login Screen](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/20.png)  
  
**MATE Installation**  
The environment is pretty ugly. You can install MATE over ncurses YaST or terminal.  
  
Here are some images from ncurses YaST.  
  
![YaST MATE Install](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/22.png)  
![YaST MATE Install](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/23.png)  
![YaST MATE Install](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/24.png)  
or better use **zypper**. Here what you have to install:  
  
zypper in gnome-main-menu mate-backgrounds mate-control-center mate-dialogs caja mate-icon-theme mate-notification-daemon mate-polkit marco mate-session-manager mate-settings-daemon mate-desktop mate-panel caja-image-converter caja-open-terminal caja-sendto caja-share dconf-editor mate-dictionary mate-disk-usage-analyzer mate-icon-theme-faenza mate-netspeed mate-screenshot mate-search-tool mate-sensors-applet mate-system-log mate-user-share mozo python-caja atril engrampa eom gucharmap mate-applets mate-calc mate-power-manager mate-media mate-screensaver mate-system-monitor mate-terminal mate-themes mate-menus atril-caja caja-engrampa marco-themes mate-common mate-icon-theme-faenza-dark mate-icon-theme-faenza-gray mate-indicator-applet patterns-openSUSE-mate_basis pluma   
  
According to Benjamin, it's easier to install it using pattern. There wasn't a pattern when I was installing MATE. It will be available soon. So use the following command to install basic system (you should install some extra applications).  
  
zypper in -t pattern mate_basis  
  
Setup Window Manager:  
  
Go to YaST to **System-- >/etc/sysconfig Editor**.  
  
![System /etc/sysconfig Editor](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/25.png)  
Go to **Desktop-- >Window Manager-->DEFAULT_WM** and add **mate-session**.  
  
![mate-session](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/mate-session.png)  
Personally, I like **LightDM** as Displaymanager. So install it:  
  
zypper in lightdm  
  
Then set it up on YaST. Go to **Desktop-- >Display Manager-->DISPLAYMANAGER** and write **lightdm**.  
  
![lightdm](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/lightdm.png)  
Now restart and you'll see the following login screen. Don't forget to change the session to MATE (as you see here).  
  
![lightdm](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/lightdm-gui.png)  
The final result is promising. If the sonar theme isn't default, you can change it to that easily.  
  
![openSUSE MATE with sonar theme](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/opensuse-mate-sonar.png)  
Now you have fully MATE Desktop Environment. For the rest of the programs (firefox, libreoffice etc) go ahead and install them.  
  
For more information, check our Portal: <https://en.opensuse.org/Portal:MATE> and contact us for any question you have.  
  
Check the video:  
  

<iframe width="420" height="315" src="//www.youtube.com/embed/qTTU1S9h8W4" frameborder="0" allowfullscreen></iframe>
