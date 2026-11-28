---
title: "Install MATE on openSUSE 13.2 using NET install ISO"
date: 2014-11-08T08:30:00Z
lastmod: 2014-11-08T08:56:38.792Z
slug: "install-mate-on-opensuse-132-using-net"
categories:
  - "opensuse 13.2"
  - "13.2"
  - "openSUSE"
  - "MATE"
  - "openSUSE MATE"
  - "opensuse-en"
  - "NET install ISO"
featured_image: "https://en.opensuse.org/images/9/98/MATE_opensuse_black.png"
author: "Efstathios Iosifidis"
---

![](https://en.opensuse.org/images/9/98/MATE_opensuse_black.png)  
We've seen how to [install MATE on openSUSE](</2014/11/install-mate-on-opensuse-132.html>).  
  
There's an easier way I think. Although that MATE isn't an option on installation DVD (we'll try to include it next time), there's an option on NET install ISO. Here we'll see how to do it.  
  
INSTALLATION  
  
1\. Follow steps from [previous tutorial](</2014/11/install-mate-on-opensuse-132.html>) from 1 to 10.  
  
![Install overview](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/net_install/install1.png)  
2\. Click on Software.  
  
![Install MATE](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/net_install/install2.png)  
  
3\. Click on **MATE Desktop Environment**.  
  
![Install MATE Desktop with GNOME](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/net_install/install3_gnome.png)  
As you can see from the picture, it'll install GNOME Base System. You can unselect it without fear.  
  
![Install MATE Desktop with GNOME](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/net_install/install3_no_gnome.png)  
4\. Click OK and you'll be prompted back to Overview. As you can see from the picture, it says that I'll install MATE and GNOME Base System. It was the first time I installed it and I didn't see it :-(  
  
![Install Overview](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/net_install/install4.png)  
5\. After restart, I had the xdm Display Manager but it logged into GNOME. Just for the verification of the installation, I installed lightdm (**sudo zypper in lightdm**) and made it as default Display Manager.  
  
![LightDM as Display Manager](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/net_install/lightdm.png)  
and here is the proof.  
  
![LightDM with MATE Desktop and GNOME](https://dl.dropboxusercontent.com/u/20413076/opensuse/13.2/MATE/net_install/lightdm_gnome.png)  
"Unfortunately" this is very base system. So you have to install everything else (codecs, firefox, gimp, vlc etc).  
  
Have phun...
