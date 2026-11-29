---
title: "My Banana Pi Nextcloud setup"
date: 2020-01-19T19:50:00Z
lastmod: 2020-01-19T19:50:24.526Z
draft: true
slug: "my-banana-pi-nextcloud-setup"
featured_image: "https://www.dropbox.com/s/7on7hnd2o6x81v3/burn1.jpg?raw=1"
author: "Efstathios Iosifidis"
---

1\. Installation and some tweaks of the OS  
2\. Docker install  
  
**1\. Installation and some tweaks of the OS**  
  
I tried many distros and versions of distros. The one that worked fine was [ARMBIAN Debian Jessie 8](<http://forum.banana-pi.org/t/bpi-m3-new-image-debian-8-jessie-lite-bpi-m3-sd-emmc-img-2016-5-15/1698>) (the file decompress as -. So I renamed as _bpi-m3-new-image-debian-8-jessie.img_). Not sure if it's pure debian or something mixed. It's the only distro that worked. My board is a testing board. Here I will tell you what tweaks I made to run the OS.  
  
As you probably know, banana pi M3 has an emmc chip. This is a chip on board that is quite fast. It means to install the OS on board to be faster. This procedure isn't very difficult. You can find more [here](<https://bananapi.gitbooks.io/bpi-m3/content/zh/howtoburnlinuximagetoemmc.html>).  
  
First of all copy the image on an SD card. Boot the M3 with the SD card and login using ssh (_ssh root@IP_. When it prompts for a password, it's _bananapi_).   
  
Run the command to see the path of the EMMC (it's on "**/dev/mmcblk1** ")  
  
fdisk -l  
![](https://www.dropbox.com/s/7on7hnd2o6x81v3/burn1.jpg?raw=1)  
/dev/mmcblk1  
Switch to the path of images (copy the 7GB image to a USB. Plug it and mount it), and run the command  
  
```bash
sudo dd if=bpi-m3-new-image-debian-8-jessie.img of=/dev/mmcblk1 bs=10MB
```

When finish burning, remove the SD card and restart the BPI-M3. Check if the system starts normally on the EMMC flash boot.  
  
Now update and upgrade the system  
  
```bash
apt-get update && apt-get upgrade
```

**SYSTEMD**  
  
Something that bothered me was the fact that didn't' have systemd installed so I installed it myself. Some people hate it, I personally can use it easier than the systemv-init.  
  
```bash
apt-get install systemd systemd-sysv
```

reboot  
![](https://www.dropbox.com/s/nbop876wxx0idnq/bananapim3-terminal.png?raw=1)  
It's Banana Pi M3 ;-)  
**ADD STORAGE TO FSTAB**  
  
Next step, I mounted a USB as storage for seedbox and save some files. I prefer NTFS as system files.  
  
```bash
apt-get install ntfs-3g
mkdir /media/sd
```

Then I edit fstab (_nano /etc/fstab_) and add the USB (named as sd) to mount it automatically after reboot.   
  
# [file system] [dir] [type] [options] [dump] [pass]  
/dev/sdb1 /media/sd ntfs-3g defaults 0 0  
  
(be careful of the alignment)  
  
**STATIC IP**  
  
Edit the interfaces file  
  
nano /etc/network/interfaces  
and commend the line _iface eth0 inet dhcp_ and add the following (be careful he alignment)  
  
iface eth0 inet static  
address 192.168.1.100  
netmask 255.255.255.0  
gateway 192.168.1.1  
  
and reboot.  
  
**ADD NEW USER**  
  
This will be user for running znc and as security measure when we'll disable ssh for root (see [some info here](<https://www.digitalocean.com/community/tutorials/how-to-add-delete-and-grant-sudo-privileges-to-users-on-a-debian-vps>)).  
  
adduser eiosifidis  
the system will ask you for some information. Most important is to set the password.  
  
Finally, grant user Administrative Privileges   
  
visudo  
and add the last line  
  
# User privilege specification  
root ALL=(ALL:ALL) ALL  
eiosifidis ALL=(ALL:ALL) ALL  
**DISABLE SSH FOR ROOT**  
  
As security measure, disable ssh for root. When you ssh the system use the user (see some [info here](<https://mediatemple.net/community/products/dv/204643810/how-do-i-disable-ssh-login-for-the-root-user>)).  
  
To disable root SSH login, edit _/etc/ssh/sshd_config_ with your favorite text editor.   
  
nano /etc/ssh/sshd_config  
Change this line:  
  
#PermitRootLogin yes  
Edit to this:  
  
PermitRootLogin no  
Restart the service  
  
```bash
systemctl restart sshd
```
  
**2\. Docker install**  
  
Install docker.  

```bash
curl -sSL https://get.docker.com | sh
```

Add permission to User to run Docker Commands  

```bash
sudo usermod -aG docker pi
```

Reboot here or run the next commands with a sudo  
  
Test Docker installation  

```bash
docker run hello-world
```

IMPORTANT! Install proper dependencies  

```bash
sudo apt-get install libffi-dev libssl-dev
```
  
```bash
sudo apt-get install -y python3 python3-pip python3-dev
```
  
```bash
sudo apt-get remove python-configparser
```

Install Docker Compose  

```bash
sudo pip3 install docker-compose
```
