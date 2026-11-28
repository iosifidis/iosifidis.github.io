---
title: "Set static IP on your openSUSE Raspberry Pi"
date: 2015-05-21T12:00:00Z
lastmod: 2017-04-12T11:19:01.458Z
slug: "set-static-ip-on-your-opensuse-raspberry-pi"
categories:
  - "static ip"
  - "raspberry"
  - "opensuse-en"
  - "openSUSE"
  - "raspberry pi"
featured_image: "https://www.dropbox.com/s/8wiijkjjadsphfs/1.png?raw=1"
author: "Efstathios Iosifidis"
---

To set a static IP in Debian based distros is easy. Just change a file (**/etc/network/interfaces**).  
In openSUSE is easier. Everything can be done under YaST.  
  
1\. Open YaST and go to **Network Devices >Network Settings**.  
  
![](https://www.dropbox.com/s/8wiijkjjadsphfs/1.png?raw=1)  
  
2\. Then choose **Statically Assigned IP Address** (move with tab button and click on space button). Give the static IP you want (IP address needs to be in the same range as the router's) and as Subnet Mask, 255.255.255.0. Press Next (press enter).  
  
![](https://www.dropbox.com/s/bg0lwzyfozcjkap/2.png?raw=1)  
  
3\. You'll see an overview of the ethernet card.  
  
![](https://www.dropbox.com/s/esav8q5irs9kw6q/3.png?raw=1)  
  
4\. Go to **Hostname/DNS** and add Google's DNS servers (optional).  
  
![](https://www.dropbox.com/s/75xe4zornhttjzb/4.png?raw=1)  
  
5\. Next, go to **Routing** and add your router ip (usually 192.168.1.1).  
  
![](https://www.dropbox.com/s/kfl6pk4jb17ab3s/5.png?raw=1)  
  
  
Now press OK, reboot and try to login again with SSH.
