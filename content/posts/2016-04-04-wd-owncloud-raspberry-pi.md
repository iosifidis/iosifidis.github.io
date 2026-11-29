---
title: "WD-ownCloud-Raspberry pi or shorter pi-box - part 1"
date: 2016-04-04T21:49:00Z
lastmod: 2016-04-04T22:02:36.592Z
slug: "wd-owncloud-raspberry-pi"
categories:
  - "Ubuntu"
  - "pi-image"
  - "pi-drive"
  - "Ubuntu Snappy"
  - "owncloud-en"
  - "pi-box"
  - "WD"
featured_image: "https://owncloud.org/wp-content/uploads/2016/03/devices.jpg"
author: "Efstathios Iosifidis"
---

![](https://owncloud.org/wp-content/uploads/2016/03/devices.jpg)  
[Western Digital and ownCloud](<https://owncloud.org/blog/wd-labs-raspberry-pi-owncloud-and-ubuntu/>) paired together to create a new product. WD asked ownCloud community to create the software based on [Raspberry Pi](<https://www.raspberrypi.org/>).  
  
We decided to work on Github ([pi-image](<https://github.com/owncloud/pi-image>)).  
First of all, we had to decide on what distro we will use for the product (actually to have something in common, other than ownCloud). The distro is [Ubuntu Snappy](<https://developer.ubuntu.com/en/snappy/start/raspberry-pi-2/>). I'm not familiar with it, so I have to search couple of things before I start.  
  
**PERSONAL OPINION:** Since it'll be a commercial product for Western Digital, they will decide what distro they will use and update.   
  
Here is the image:  
[Snappy ownCloud-pi](<http://people.canonical.com/~kyrofa/owncloud-pi/>).  
  
Insert your SD card, unmount it, open terminal where you've downloaded the file and run:  
  
# Note: replace /dev/sdX with the device name of your SD card  
xzcat owncloud-pi.img.xz | sudo dd of=/dev/sdX bs=32M  
sync  
Then you should find the IP that it got from your router.  
  
1\. **NMAP**  
If you use a distro, there a command  
  
nmap -sP 192.168.1.1/24  
The IP 192.168.1.1 depends on your router. Might be different (192.168.0.1 or 192.168.1.254 etc).  
  
2\. HDMI  
According to Github, you can connect Raspberry Pi to a monitor and it'll show you the IP.  
  
3\. Small LCD  
Although it's an extra circuit (adds cost to the end product), its very clever thing to have this small LCD on the box, showing the IP and the free space of the disk (this picture shows the space of root).  
[Here is the blog](<http://pmb.neongrit.net/blog/?p=64>)  
  
This thing will save us from trying to add static IP or ways to search the IP on windows/mac osx/linux system.  
  
4\. Windows  
It's a third party software but personally I used on my friend's computer to find his devices  
[Advanced IP Scanner](<http://www.advanced-ip-scanner.com/>)  
  
Login with ssh:  
  
ssh ubuntu@IP  
Root password is **ubuntu**.  
  
And then update it:  
  
```bash
sudo snappy update
```

Next post will be about how to use Ubuntu Snappy and how to setup ownCloud.
