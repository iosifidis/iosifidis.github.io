---
title: "Kali Nethunter on Nexus 4"
date: 2017-05-24T17:43:00.002Z
lastmod: 2017-05-24T17:45:54.099Z
slug: "kali-linux-on-nexus-4"
categories:
  - "nethunter"
  - "kali"
  - "Nexus 4"
  - "Nexus"
  - "android"
featured_image: "https://www.dropbox.com/s/rgccnk7hostaims/google-nexus4.jpg?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/rgccnk7hostaims/google-nexus4.jpg?raw=1)  
I bought a Nexus 4 from a veterinarian friend of mine. Before Nexus, I had a [SONY Ericsson K750i](<http://www.gsmarena.com/sony_ericsson_k750-1090.php>) and I didn't have plans to buy a smartphone. I was intrigued by Nexus 4+Kali Linux (and/or [KDE Plasma mobile](<https://www.youtube.com/watch?v=auuQA0Q8qpM>), unfortunately for me it stopped developement).  
  
This tutorial has 2 sections.  
  
1\. How to root Nexus 4.  
2\. How to install Kali Linux (Nethunter)  
  
Before you start, make sure to enable the USB debugging from the Developer Options (Settings). If you cannot see Developer Options, go to About this Phone and find the Build Number. Tap about 7 times (I think) and the Developer Options will be visible.  
  
  
**How to root Nexus 4**  
  
As you probably know, I use Linux. I've found a way how to root Nexus 4 but I had to use Windows 10. The tool I used called **Nexus Root Toolkit**. This tool is used to Flash, Restore and Recover the Android OS on your Nexus device. You can get it from it’s developers homepage: <http://www.wugfresh.com/nrt/> or you can download th file NRT_v2.1.9.sfx.exe.  
  
Install Nexus Root Toolkit. During installation, you'll be prompted to answer couple of questions about your phone.  
Also make sure that Windows 10 and Nexus Root Toolkit recocnize your Nexus.  
If not, then you should press the button **Full driver installation guide Automatic+Manual**.  
  
![](https://www.dropbox.com/s/lhpekglkl6fit5p/full_driver_install.png?raw=1)

<!--more-->

  
And follow the steps.  
  
![](https://www.dropbox.com/s/1p23a7migv39797/full_driver_install_steps.png?raw=1)  
When you're sure, press the **backup** button and create a backup of your phone.   
  
![](https://www.dropbox.com/s/f7vufn1yloqvp0k/1.png?raw=1)  
  
When the backup finishes, press the button **unlock** and wait.  
  
![](https://www.dropbox.com/s/u8qlh1omim3vomm/2.png?raw=1)  
Press OK.  
  
![](https://www.dropbox.com/s/erauudr5zdygl3n/3.png?raw=1)  
And wait.  
  
Next, press the button **Root** and wait.  
  
![](https://www.dropbox.com/s/k1gejc7hboihh02/4.png?raw=1)  
![](https://www.dropbox.com/s/acv6a0foidjorhl/5.png?raw=1)  
![](https://www.dropbox.com/s/5onld2t0gy16ucb/6.png?raw=1)  
![](https://www.dropbox.com/s/jjce5ynuhn73ruo/7.png?raw=1)  
Press OK and you're finished.  
  
![](https://www.dropbox.com/s/ubhukw6hg6yrput/8.png?raw=1)  
Reboot your phone and check if it's rooted.  
  
  
**How to install Kali's Nethunter 3.0**  
  
First of all you have to download the file from the [Download Page](<https://www.offensive-security.com/kali-linux-nethunter-download/>). Download the file [nethunter-mako-lollipop-3.0.zip](<https://images.offensive-security.com/nethunter-release/nethunter-mako-lollipop-3.0.zip>) or use the [nethunter-mako-lollipop-3.0.torrent](<https://images.offensive-security.com/nethunter-release/nethunter-mako-lollipop-3.0.torrent>).  
  
Open the Nexus Root Toolkit and press the **Launch** button.  
  
![](https://www.dropbox.com/s/xnw2dkrrlucz3di/9.png?raw=1)  
Press the **Flash ZIP files from (computer)**.  
  
![](https://www.dropbox.com/s/dt25cw4pm2vpcey/10.png?raw=1)  
Press OK.  
  
![](https://www.dropbox.com/s/rqma7xv6jyjtt6r/11.png?raw=1)  
Press **Add ZIP to Flash** and find where you saved the file _nethunter-mako-lollipop-3.0.zip_.  
  
![](https://www.dropbox.com/s/kjqn63nh27cl8aw/12.png?raw=1)  
Press **Confirm operation** and OK.  
  
![](https://www.dropbox.com/s/f1c4nanu4c5dvbf/13.png?raw=1)  
And wait until the reboot.  
  
![](https://www.dropbox.com/s/aj01ccj6i0iowgm/14.png?raw=1)  
![](https://www.dropbox.com/s/ylhw1akhk8kmjnh/15.png?raw=1)  
![](https://www.dropbox.com/s/elvv3og2dxtai57/16.png?raw=1)  
Check your phone. It'll be unter bootloader mode. You'll be asked to install Kali Nethunter and some components. When you press install, you'll wait for a while until it boots back to android.  
  
It'll delay to open (it updates the system). When it opens, go to **Nethunter Terminal** and edit the sources list.  
  
nano /etc/apt/sources.list  
  
you should have the 2 sources (personally I don't use the deb-src one).  
  
deb http://http.kali.org/kali kali-rolling main contrib non-free  
deb-src http://http.kali.org/kali kali-rolling main contrib non-free  
  
after you save it, yous sould upgrade with the command.  
  
apt dist-upgrade  
  
Here you can find the 3 icons  
  
![](https://www.dropbox.com/s/kmtj7c6stf1r3yp/nexus4.jpg?raw=1)  
The files you'll need:  
1\. [Nexus Root Toolkit.](<https://mega.nz/#!iFZWSSYb!HNdNOPkXYkvtIV-J-DT6QlxBHpUA1B3Q6-eqyXIgNIY>)  
2\. [SR3-SuperSU-v2.79-SR3-20170114223742.zip](<https://mega.nz/#!PYowVL6T!USQ6HJfykS2EhY8lGxJEQ5E-ZX54JcETuHYA9gBsXIM>) (you'll be asked durin the Nexus Root Toolkit)  
3\. [Nexus USB Driver](<https://mega.nz/#!2Uwj1BZB!ku8pfZeZ1EpGrrF7dhxocwOpSKK01g5vKpNrLP0IPyM>) (I didn't use it with Windows 10).  
4\. [nethunter-mako-lollipop-3.0](<https://mega.nz/#F!CIRHAB4I!eHGo1P0iKmcLr-AfIZDBEA>) or [torrent file](<https://mega.nz/#!2UI1BCiD!fVk10STqm08BeCuL7X0vi7gK1OKOfWJbn0tVCOOhgtI>)  
5\. If you want to Root via linux or MAC, you might need [this file](<https://mega.nz/#!OcBGmAYI!hk0-BiyFbUdHrqarYzHtCYqL1ELD8182yGa6O7kcsx8>).  
  
  
You can also read:  
1\. [Kali NetHunter Documentation](<https://github.com/offensive-security/kali-nethunter/wiki>)  
2\. [Building Nethunter](<https://github.com/offensive-security/kali-nethunter/wiki/Building-Nethunter>)  
3\. [Kali Linux NetHunter Downloads](<https://www.offensive-security.com/kali-linux-nethunter-download/>)  
4\. [How to Root Your Nexus Phone or Tablet](<https://www.howtogeek.com/120482/how-to-root-the-nexus-7-galaxy-nexus-or-nexus-s/>)  
5\. [Howto Install Nethunter 3.0 on Nexus Devices](<http://kalinethunter.com/howto-install-nethunter-3-0-on-nexus-devices/>)
