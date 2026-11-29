---
title: "Use Raspberry Pi as Torrent Download Server with transmission"
date: 2013-03-14T11:26:00.002Z
lastmod: 2021-10-01T19:47:55.397Z
slug: "use-raspberry-pi-as-torrent-download"
popular: true
categories:
  - "Raspberry Pi"
  - "server"
  - "ftp"
  - "android"
  - "torrent"
  - "ftp server"
  - "transmission"
  - "openSUSE"
  - "raspbian"
  - "seedbox"
  - "vsftpd"
featured_image: "/images/raspberry-pi/raspberry-pi-logo.png"
author: "Efstathios Iosifidis"
---

[![Raspberry Pi logo](/images/raspberry-pi/raspberry-pi-logo.png)](<http://www.raspberrypi.org/>)   
Yesterday, [openSUSE 12.3 was released](<https://news.opensuse.org/2013/03/13/opensuse-12-3-free-open-and-awesome/>). I wanted to help on seeding files before the release. So I decided to create a seedbox that will work 24/7, at least the first critical hours. Again Raspberry Pi was the solution. I used part of my previous tutorial, [how to install owncloud](</2013/03/install-owncloud-on-raspbian-and.html>). Since those are kind of same, I'll use some parts from previous tutorial.  
  
I used:  
1\. Raspberry Pi  
2\. Ethernet Cable  
3\. USB micro plugged on Router  
4\. 8GB SD card  
  
Check out the conectivity:  
![Torrent seedbox on Raspberry Pi](/images/raspberry-pi/PiCloud_router.jpg)  
  
**INSTALLATON STEPS**  
  
1\. Download Raspbian. You can visit [Raspberry Pi](<http://www.raspberrypi.org/downloads>) download page or you can download direct [2013-02-09-wheezy-raspbian.zip](<http://downloads.raspberrypi.org/images/raspbian/2013-02-09-wheezy-raspbian/2013-02-09-wheezy-raspbian.zip>) (this can be changed). Then unzip it.  
  

<!--more-->

2\. Install Raspbian and update it.  
\- Find the SD card:  
df -h   
  
_or better_  
  
cat /proc/partitions   
  
eg it's /dev/sdb1.  
\- Unmount the SD  
umount /dev/sdb1   
  
\- Copy the [image](<http://downloads.raspberrypi.org/images/raspbian/2013-02-09-wheezy-raspbian/2013-02-09-wheezy-raspbian.zip>) to your SD (don't forget to add sudo before):  

```bash
sudo dd if=2013-02-09-wheezy-raspbian.img of=/dev/sdb bs=1M;sync
```
  
You're all set. Don't forget the user-pass:  
user: pi pass: raspberry   
  
3\. Boot your Raspberry Pi  
  
You should proceed with update (you can login using ssh with the command **ssh root@RASPBERRY's IP**):  

```bash
sudo apt-get update && apt-get dist-upgrade
```
  
If you want to get rid of the GUI (since you will use only terminal), follow the steps (as described [here](<http://www.raspberrypi.org/phpBB3/viewtopic.php?f=29&t=20346>)):  

```bash
sudo apt-get update
```
  
# Remove libx11-6 to remove x11 and all dependent packages (anything GUI related, basically)  

```bash
sudo apt-get remove libx11-6 libgtk-3-common xkb-data lxde-icon-theme raspberrypi-artwork penguinspuzzle
```
  
# Clean up redundant packages  

```bash
sudo apt-get autoremove
```
  
# Purge config files for removed packages  

```bash
sudo su
```

dpkg -l | awk '/^rc/ {print $2}' | xargs dpkg --purge   
  
Also if you want to set the memory usage so that there is only bare minimum used for the graphics, you need to copy the required memory split file to start.elf, eg. arm240_start.elf would give you 240MB RAM with 16MB for the GPU.  
  
4\. Next step, set static IP (as described [here](<http://www.penguintutor.com/blog/viewblog.php?blog=6306>)). Normally, if you plug once your Raspberry Pi, the IP doesn't change. The problem is when you have your router restarted. Here what you have to change:  
\- Edit the file **/etc/network/interfaces**  

```bash
sudo nano /etc/network/interfaces
```
  
\- Find the line and change it:  
auto eth0  
iface eth0 inet static  
address 192.168.1.200  
netmask 255.255.255.0  
gateway 192.168.1.1  
  
  
Use IP 192.168.1.200, near the end of the DHCP IPs that the router provide you.  
To save, press Ctrl+X key on keyboard and then ‘Y’ Enter to exit the text editor.  
  
5\. If you want to have access from outside, you should have a router with Dynamic DNS for example [http://www.no-ip.org](<http://www.no-ip.org/>). Check what your router for that. You'll also need to forward your external IP to your Raspi's IP address on your LAN (step 4). It depends on your router. Usually there's NAT, or Virtual server or Port forward. Use the port 80.  
  
6\. Change raspberry pi default password.  
Open terminal under the user you want to change the password. Don't forget there are 2 users (pi and root).  
Use the command **passwd** and you'll be prompted for the current password first and then the new password. You will see the following result if you successfully change the password. To change root's password, you must use the command:  

```bash
sudo su
```
  
Result after change the password:  
\--------------------------------------  
Changing password for pi.  
(current) UNIX password:  
Enter new UNIX password:  
Retype new UNIX password:  
passwd: password updated successfully  
\--------------------------------------   
  
7\. Raspnian uses 2GB of the SD card. Now you should mount (automatically) the rest GB to store your data (I used the directions described [here](<http://raspberrypi.stackexchange.com/questions/652/how-do-i-create-and-mount-a-partition-using-the-remainder-of-my-sd-card>)).  
First check the partitions:  
cat /proc/partitions   
  
You should see the result:  
major minor #blocks name  
  
179 0 7761920 mmcblk0  
179 1 57344 mmcblk0p1  
179 2 1832960 mmcblk0p2  
179 3 5867520 mmcblk0p3  
  
  
You can use fdisk to create the parititon. Use th following command and press the following letters:  

```bash
sudo fdisk /dev/mmcblk0p3
```

n  
p  
press enter  
press enter  
w   
  
Now format the partition:  

```bash
sudo mkfs.ext4 /dev/mmcblk0p3
```
  
Create a directory to mount the partition:  

```bash
sudo mkdir /media/data
```
  
Now add partition to fstab to automount everytime you reboot. sudo nano /etc/fstab  
  
# and add the following line  
/dev/mmcblk0p3 /media/data defaults 1 0   
  
8\. Now it's time to install transmission. I followed the turorial from [here](<http://www.megaleecher.net/Transmission_Torrent_Client_On_Raspberry_Pi>).  
  
First install transmission:  

```bash
sudo apt-get install transmission-daemon
```
  
Create 2 partitions for incomplete torrents and completed torrents:  

```bash
sudo mkdir -p /media/data/incomplete && sudo mkdir /media/data/complete
```
  
Configure proper permissions for transmission:  

```bash
sudo usermod -a -G debian-transmission pi
sudo chgrp debian-transmission /media/data/incomplete
sudo chgrp debian-transmission /media/data/complete
sudo chmod 770 /media/data/incomplete
sudo chmod 777 /media/data/complete
```
  
Now, reload transmission daemon sudo service transmission-daemon reload   
  
Now edit transmission **settings.json** file using:  

```bash
sudo nano /etc/transmission-daemon/settings.json
```
  
Here is the content of your file:  
{  
"alt-speed-down": 50,  
"alt-speed-enabled": false,  
"alt-speed-time-begin": 540,  
"alt-speed-time-day": 127,  
"alt-speed-time-enabled": false,  
"alt-speed-time-end": 1020,  
"alt-speed-up": 50,  
"bind-address-ipv4": "0.0.0.0",  
"bind-address-ipv6": "::",  
"blocklist-enabled": false,  
"blocklist-url": "http://www.example.com/blocklist",  
"cache-size-mb": 4,  
"dht-enabled": false,  
"download-dir": "/media/data/complete",  
"download-limit": 100,  
"download-limit-enabled": 0,  
"download-queue-enabled": true,  
"download-queue-size": 5,  
"encryption": 1,  
"idle-seeding-limit": 30,  
"idle-seeding-limit-enabled": false,  
"incomplete-dir": "/media/data/incomplete",  
"incomplete-dir-enabled": true,  
"lpd-enabled": false,  
"max-peers-global": 200,  
"message-level": 2,  
"peer-congestion-algorithm": "",  
"peer-limit-global": 91,  
"peer-limit-per-torrent": 150,  
"peer-port": 51413,  
"peer-port-random-high": 65535,  
"peer-port-random-low": 49152,  
"peer-port-random-on-start": false,  
"peer-socket-tos": "default",  
"pex-enabled": false,  
"port-forwarding-enabled": true,  
"preallocation": 1,  
"prefetch-enabled": 1,  
"queue-stalled-enabled": true,  
"queue-stalled-minutes": 30,  
"ratio-limit": 2,  
"ratio-limit-enabled": false,  
"rename-partial-files": true,  
"rpc-authentication-required": true,  
"rpc-bind-address": "0.0.0.0",  
"rpc-enabled": true,  
"rpc-password": "{2dc2c41724aab07ccc301e97f56360cb35f8ba1fGVVrdHDX",  
"rpc-port": 9091,  
"rpc-url": "/transmission/",  
"rpc-username": "transmission",  
"rpc-whitelist": "*.*.*.*",  
"rpc-whitelist-enabled": false,  
"scrape-paused-torrents-enabled": true,  
"script-torrent-done-enabled": false,  
"script-torrent-done-filename": "",  
"seed-queue-enabled": false,  
"seed-queue-size": 10,  
"speed-limit-down": 250,  
"speed-limit-down-enabled": true,  
"speed-limit-up": 0,  
"speed-limit-up-enabled": true,  
"start-added-torrents": true,  
"trash-original-torrent-files": false,  
"umask": 18,  
"upload-limit": 100,  
"upload-limit-enabled": 0,  
"upload-slots-per-torrent": 14,  
"utp-enabled": true  
}   
  
After saving the settings, reload and restart transmission daemon.  

```bash
sudo service transmission-daemon reload
sudo service transmission-daemon restart
```
  
You're done. All you have to do is to open your browser to **http://RASPI.IP.ADDRESS:9091/** and use the login/password (default for above config _transmission/transmission_) ![Transmission password prompt](/images/raspberry-pi/raspberry/torrent/password.png)  
  
![Transmission in action](/images/raspberry-pi/raspberry/torrent/epiphany.jpg)  
  
This setup worked fine for some time but resulted in frequent hangs if left running for longer periods. To solve the RaspberryPi Kernel panic issue when using transmission downloading make the following changes and reboot your RasPi:  
  
Edit **/boot/cmdline.txt** and add “**smsc95xx.turbo_mode=N** ” to it.  
Edit **/etc/sysctl.conf** and change “**vm.min_free_kbytes =16384** ″ (from 8MB to 16MB).  
  
9\. OK, you installed torrent server. How can you access the downloaded files from your computer? Well it's easy. Just install SAMBA. For that reason, I followed the tutorial [here](<http://www.megaleecher.net/Adding_External_USB_Disk_Drive_Storage_On_RasPi>).  
  
First of all, install SAMBA.  

```bash
sudo apt-get install samba samba-common-bin
```
  
Then all you have to do is to change SAMBA configuration file.  

```bash
sudo nano /etc/samba/smb.conf
```
  
Just add the following lines:  
[Seedbox]  
comment = Public Shares  
path = /media/data/complete  
writeable = Yes  
only guest = Yes  
create mask = 0777  
directory mask = 0777  
browseable = Yes  
public = yes   
  
You should restart SAMBA or you can reboot your Pi.  

```bash
sudo service samba restart
```
  
Now you can access your Pi from Nautilus ([check here how to do that](<http://www.cyberciti.biz/tips/browse-a-samba-or-ms-windows-share-in-nautilus.html>)).  
  
10\. Alternative, you can can use the script I found from [this site](<http://www.raspberrypiforums.com/forums/tutorials/article/23-set-up-a-seed-box-on-raspberry-pi/>):  
#!/usr/bin/env bash  
  
#  
#  
# Setting Up XBMC for Raspberry Pi Robbie Style  
#  
#  
#  
#  
echo "[+] Updating packages"  

```bash
sudo apt-get update
```
  
echo "[+] Installing Usefull Tools"  

```bash
sudo wget http://ftp.debian.org/debian/pool/non-free/u/unrar-nonfree/unrar_4.1.4-1_armhf.deb
sudo dpkg -i unrar_4.1.4-1_armhf.deb
sudo apt-get -y install libxml-dom-perL libxml-simple-perl uudeview cksfv build-essential git-core checkinstall libssl-dev rtmpdump locate
```
  
echo "[+] Installing Transmission packages"  

```bash
sudo apt-get -y install transmission-daemon avahi-daemon
```

echo "[+] Configuring Transmission"  

```bash
sudo service transmission-daemon stop
sudo sed -i -re 's/(rpc-authentication-required\":\ )([a-z]+)*/\1false/g' /etc/transmission-daemon/settings.json
sudo sed -i -re 's/(rpc-whitelist-enabled\":\ )([a-z]+)*/\1false/g' /etc/transmission-daemon/settings.json
sudo sed -i -re 's/(download-dir\":\ )([a-z]+)*(.*)/\1\"\/srv\/media\",/g' /etc/transmission-daemon/settings.json
sudo service transmission-daemon start
```

echo "[+] Setting up public Samba share"  

```bash
sudo apt-get -y install samba
sudo mkdir /srv/media
sudo chown debian-transmission /srv/media
sudo echo "[public]
```

comment = Public Shares  
browsable = yes  
path = /srv/media  
public = yes  
writable = yes  
guest ok = yes" >> /etc/samba/smb.conf  

```bash
sudo service samba restart
```

echo "[+] Finished.... hopefully all went well"   
  
**Android:**  
If you want to use it via android phone/tablet, you can use the program [Remote Transmission](<https://play.google.com/store/apps/details?id=com.neogb.rtac>)  
  
![Android's Remote Transmission](https://lh3.ggpht.com/_hZ3551L5UR_QgrVqPYLnW_Eno04O3aVb9EEW4kluP1V84sVnQ0Y1UvHksGNYdtKStM)  
  
**[FTP Server Install](<http://www.ronnutter.com/raspberry-pi-ftp-server-install/>)**  
Let's say that the file is i your pi disk. You're not at home. How can you check it? Maybe the easiest way is to setup an FTP server. Maybe the best program is vsftpd. You can install it:  

```bash
sudo apt-get install vsftpd
```
  
Now you should change few things:  

```bash
sudo nano /etc/vsftpd.conf
```
  
And uncomment:  
local_enable=YES  
write_enable=YES   
  
Restart the service and you're done:  

```bash
sudo service vsftpd restart
```
  
Personally I use the program [filezilla](<https://filezilla-project.org/>) but you can also use the Firefox addon [FireFTP](<https://addons.mozilla.org/el/firefox/addon/fireftp/>).
