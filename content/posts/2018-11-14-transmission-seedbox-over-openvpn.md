---
title: "Transmission (seedbox) over VPN using OpenVPN"
date: 2018-11-14T10:34:00Z
lastmod: 2018-11-14T10:34:44.995Z
slug: "transmission-seedbox-over-openvpn"
categories:
  - "transmission"
  - "vpn"
  - "seedbox"
  - "openvpn"
featured_image: "/images/misc/openvpn.jpg"
author: "Efstathios Iosifidis"
---

![Transmission \(seedbox\) over VPN using OpenVPN](/images/misc/openvpn.jpg)  
We have seen how to make Raspberry Pi a seedbox using Transmission using [debian based](</2013/03/use-raspberry-pi-as-torrent-download.html>) distro, [openSUSE](</2015/05/make-your-opensuse-raspberry-pi-seedbox.html>) and [arch linux](<https://iosifidis.github.io/raspberry-pi-seedbox-ircbouncer/>). Of course there are alternatives such as [Deluge](</2017/01/banana-pi-m3-installation.html>) or [rTorrent](</2014/02/seedbox-raspberry-pi-lighttpd-rtorrent-rutorrent.html>).  
  
All of your network traffic should use your VPN connection, if it is active, so by default Transmission should tunnel all of your torrent traffic over the VPN. That's fine until your VPN connection drops and all of your torrent traffic starts using your regular internet connection, which is kind of what we were trying to avoid with the VPN in the first place.  
  
In this tutorial we'll setup Transmission to only route our torrent traffic through the VPN, and if the VPN is not connected Transmission will just stop torrenting until the VPN is reconnected.  
  
  

## OpenVPN installation

  
First of all, let's install OpenVPN.  
  
```bash
sudo apt-get update && sudo apt-get install openvpn
```
  
Create a directory in your home directory and download the OpenVPN files from your provider.  
  
cd ~/  

```bash
mkdir vpn
```

cd vpn  
  
We will test with [VPNbook](<https://www.vpnbook.com/>). But there are plenty of great providers you can choose.  
  
_FOR VPNBOOK_  
  
Download the files that doesn't say **web surfing only; no p2p** (for us it's [PL226 Server OpenVPN Certificate Bundle](<https://www.vpnbook.com/free-openvpn-account/VPNBook.com-OpenVPN-PL226.zip>) and [DE4 Server OpenVPN Certificate Bundle](<https://www.vpnbook.com/free-openvpn-account/VPNBook.com-OpenVPN-DE4.zip>). But you better check often for changes).  
  
Decompress the zip files and you'll have files such as  
  
vpnbook-de4-tcp80.ovpn  
vpnbook-de4-tcp443.ovpn  
vpnbook-de4-udp53.ovpn  
vpnbook-de4-udp25000.ovpn  
vpnbook-pl226-tcp80.ovpn  
vpnbook-pl226-tcp443.ovpn  
vpnbook-pl226-udp53.ovpn  
vpnbook-pl226-udp25000.ovpn  
  
Make sure that those files are in the directory **vpn** in your home directory.  
  
Create a file named password.txt in the same directory.  
  
nano password.txt  
  
And add the credentials you'll find at vpnbook page.  
  
vpnbook  
5bheau6u (that might change)  
  
Now open one file  
  
nano vpnbook-pl226-udp25000.ovpn  
  
and find the **auth-user-pass** and point it to the txt file  
  
auth-user-pass /home/USER/vpn/password.txt  
  
That way you don't need to type the username and password every time you run the command.  
  
Then, create a script to start your vpn connection and make it executable:  
  
touch vpn.sh  

```bash
chmod +x vpn.sh
```
  
Now edit your vpn.sh script to look like this:  
  
#!/bin/sh  
  
```bash
sudo openvpn --config /home/USER/vpn/vpnbook-pl226-udp25000.ovpn --script-security 2
```
  
The name of the ovpn file might be different for you.  
  
Now you should be able to execute this script to connect to your vpn:  
  
./vpn.sh  
  
Now you are connected to the VPN and all of your traffic should tunnel through there.  
  
You can check your ip.  
  
```bash
curl ipinfo.io/ip
```
  
  
Sources  
* [Naspberry pi OpenVPN](<http://www.naspberrypi.com/openvpn.html>)  
* [OpenVPN forums (Password.txt file)](<https://forums.openvpn.net/viewtopic.php?p=35777&sid=b4aa2103069af62321bf56e3507eadf6#p35777>)  
* [OpenVPN on strech](<https://www.raspberrypi.org/forums/viewtopic.php?f=36&t=201688>)  
  

* * *

  

## Transmission Over OpenVPN

  
We need to create a template of our transmission-daemon setting.json file so that we can update the ip address that we download torrents through every time the VPN connects:  
  
```bash
sudo cp /etc/transmission-daemon/settings.json /etc/transmission-daemon/settings_template.json
```
  
Open **/etc/transmission-daemon/settings_template.json** :  
  
nano /etc/transmission-daemon/settings_template.json  
  
And change the following value:  
  
{   
...  
"bind-address-ipv4": "IP_ADDRESS",  
...  
}  
  
Now setup a new script that OpenVPN will call when a VPN connection is successfully established.  
  
```bash
sudo touch /etc/openvpn/up.sh
sudo chmod +x /etc/openvpn/up.sh
```
  
Open **/etc/openvpn/up.sh** (as superuser):  
  
nano /etc/openvpn/up.sh  
  
and set it up like this:  
  
#!/bin/sh  
  
/etc/init.d/transmission-daemon stop  
sed s/IP_ADDRESS/$4/ /etc/transmission-daemon/settings_template.json > /etc/transmission-daemon/settings.json  
/etc/init.d/transmission-daemon start  
  
Now edit your vpn.sh script from the OpenVPN tutorial and update it to look like this:  
  
#!/bin/sh  
  
```bash
sudo openvpn --config /home/USER/vpn/vpnbook-pl226-udp25000.ovpn --script-security 2 --up /etc/openvpn/up.sh
```
  
From now on, when you connect to the VPN it will force your torrent traffic to use the VPN connection, and if you get disconnected it should stop torrenting until you reconnect.   
  
Source  
[Transmission Over OpenVPN](<http://www.naspberrypi.com/openvpn-transmission.html>)  
  

* * *

  

## Run in the background

  
Using **screen** as super user:  
  
screen -S vpnbook -d -m ./vpn.sh  
  
after that you can quit the terminal, also you can reattach to it by:  
  
screen -r vpnbook  
  
Another way to run in the background is by adding an &  
  
/home/USER/vpn/vpn.sh &  
  
But you have to run the command every time you reboot.  
  
Source  
[Run Bash script in background and exit terminal](<https://superuser.com/a/1077639>)  
  
Some tutorials to check out:  
* [openvpn-install](<https://github.com/Angristan/OpenVPN-install>)  
* [How to run your own OpenVPN server on a Raspberry PI](<https://medium.freecodecamp.org/running-your-own-openvpn-server-on-a-raspberry-pi-8b78043ccdea>)  
* [OpenVPN Server raspberry pi /w PiVPN](<https://www.youtube.com/watch?v=WA7QTM9hovQ>) (video)  
  
**DISCLAIMER:**  
\- All the above are for debian based distro. If you have another distro, check the directory of your json file.  
\- Change USER to your username.  
\- Download illegal torrents is prohibited. Please do not use this tutorial for illegal reason.
