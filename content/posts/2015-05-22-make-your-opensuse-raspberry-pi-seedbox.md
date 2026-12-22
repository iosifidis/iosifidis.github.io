---
title: "Make your openSUSE Raspberry Pi a seedbox"
date: 2015-05-22T12:00:00Z
lastmod: 2015-05-22T12:00:00.102Z
slug: "make-your-opensuse-raspberry-pi-seedbox"
categories:
  - "Raspberry Pi"
  - "transmission"
  - "openSUSE"
  - "vftpd"
  - "android"
  - "torrent"
  - "opensuse-en"
  - "SAMBA"
  - "seedbox"
featured_image: "https://lh3.ggpht.com/_hZ3551L5UR_QgrVqPYLnW_Eno04O3aVb9EEW4kluP1V84sVnQ0Y1UvHksGNYdtKStM"
author: "Efstathios Iosifidis"
---

Raspberry Pi is a quite slow ARM board, compared to other boards. Even if you compare Raspberry Pi B+ against Raspberry Pi 2. So maybe one of the best use of RasPi is to make it seedbox. Let's say you're at the office and a friend tells you to test a distro. You can login to your home Raspberry Pi seedbox and add the torrent file there.  
  
Here I will show you how to setup Transmission, vftpd and suggestions for Android programs.  
First of all, download and create the openSUSE SD card (resize your SD card to full size or you can mount the extra size as extra partition. Since it's not something important, then you can use full size of your SD card).  
Then setup the dynamic dns service (see previous posts).  
Finally set a static IP (to use it with port forward of your router).  
  
  
**INSTALL TRANSMISSION**  
First install transmission:  

```bash
$ zypper in transmission transmission-daemon   
```

Create 2 folders for incomplete torrents and completed torrents:  

```bash
$ mkdir -p /torrents/incomplete && mkdir /torrents/complete  
```

Configure proper permissions for transmission:  
```bash
$ chgrp transmission /torrents/incomplete  
$ chgrp transmission /torrents/complete  
$ chmod 770 /torrents/incomplete  
$ chmod 777 /torrents/complete   
```
<!--more-->

  
Now edit transmission **settings.json** file using:  
```bash
$ cp /var/lib/transmission/.config/transmission/settings.json /var/lib/transmission/.config/transmission/settings.json.old  
$ rm /var/lib/transmission/.config/transmission/settings.json  
  
and   
  
$ nano /var/lib/transmission/.config/transmission/settings.json   
```

Here is the content of your file:  
```bash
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
"download-dir": "/torrents/complete",  
"download-limit": 100,  
"download-limit-enabled": 0,  
"download-queue-enabled": true,  
"download-queue-size": 5,  
"encryption": 1,  
"idle-seeding-limit": 30,  
"idle-seeding-limit-enabled": false,  
"incomplete-dir": "/torrents/incomplete",  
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
```

```
Username: transmission  
Password: transmission  
Port: 9091  
```  

Start and enable the service.  

```bash  
$ systemctl start transmission-daemon  
$ systemctl enable transmission-daemon  
```

You're done. All you have to do is to open your browser to **http://RASPI.IP.ADDRESS:9091/** and use the login/password (default for above config _transmission/transmission_)  
  
**[INSTALL FTP SERVER](<http://www.unixmen.com/setup-ftp-server-opensuse-13-213-1/>)**  
Let's say that the file is i your pi disk. You're not at home. How can you check it? Maybe the easiest way is to setup an FTP server. Maybe the best program is vsftpd. You can install it:  
  
```bash
zypper in ftp vsftpd
```

Create a folder for ftp users (if it's not there).  
  
```bash
mkdir /srv/ftp
```

Create a group called ftp-users.  
  
groupadd ftp-users  
Create a sample user called seedbox with home directory /srv/ftp/, and assign the user to ftp-users group.  
  
useradd -g ftp-users -d /srv/ftp/ seedbox  
Set password for the new user.  
  
passwd seedbox  
  
Now you should change few things:  
```bash
nano /etc/vsftpd.conf   
```

And uncomment:  
```bash
local_enable=YES  
write_enable=YES   
```

Start the service and you're done:  
```bash
$ systemctl start vsftpd  
  
$ systemctl enable vsftpd  
```

Personally I use the program [filezilla](<https://filezilla-project.org/>) but you can also use the Firefox addon [FireFTP](<https://addons.mozilla.org/el/firefox/addon/fireftp/>).  
  
**INSTALL SAMBA**  
OK, you installed torrent server. How can you access the downloaded files from your computer? Well it's easy. Just install SAMBA. For that reason, I followed the tutorial [here](<http://www.megaleecher.net/Adding_External_USB_Disk_Drive_Storage_On_RasPi>).  
  
First of all, install SAMBA.  

```bash
zypper in samba
```

Then all you have to do is to change SAMBA configuration file.  
```bash
$ cp /etc/samba/smb.conf /etc/samba/smb.cnf  
$ nano /etc/samba/smb.cnf  
```  
  
Just add the following lines:  
```bash
[Seedbox]  
comment = Public Shares  
path = /torrents/complete  
writeable = Yes  
only guest = Yes  
create mask = 0777  
directory mask = 0777  
browseable = Yes  
public = yes   
```

You should restart SAMBA or you can reboot your Pi.  
```bash
$ systemctl start smb nmb  
  
$ systemctl enable smb nmb   
```
  
Now you can access your Pi from Nautilus ([check here how to do that](<http://www.cyberciti.biz/tips/browse-a-samba-or-ms-windows-share-in-nautilus.html>)).  
  
**Android**  
If you want to use it via android phone/tablet, you can use the program [Remote Transmission](<https://play.google.com/store/apps/details?id=com.neogb.rtac>)  
  
![Android's Remote Transmission](https://lh3.ggpht.com/_hZ3551L5UR_QgrVqPYLnW_Eno04O3aVb9EEW4kluP1V84sVnQ0Y1UvHksGNYdtKStM)  
  
More applications are [Transdrone](<https://play.google.com/store/apps/details?id=org.transdroid.lite>) and [TorrentToise](<https://play.google.com/store/apps/details?id=net.torrenttoise.free>).
