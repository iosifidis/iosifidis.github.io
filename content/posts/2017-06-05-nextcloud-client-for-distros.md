---
title: "Install Nextcloud client for openSUSE, Arch Linux, Fedora, Ubuntu based, Debian, Android, iOS"
date: 2017-06-05T17:52:00.002Z
lastmod: 2022-10-26T15:45:56.878Z
slug: "nextcloud-client-for-distros"
categories:
  - "nextcloud"
  - "Ubuntu"
  - "arch linux"
  - "android"
  - "nextcloud-en"
  - "iOS"
  - "Debian"
  - "openSUSE"
  - "fedora"
  - "client"
  - "fedora-en"
  - "opensuse-en"
  - "Gnome"
featured_image: "https://www.dropbox.com/s/3fw18an2vpttlpz/gnome-online.png?raw=1"
author: "Efstathios Iosifidis"
---

You have your Nextcloud instance installed. But how can you sync files from your computer to your server? You need a client on your desktop-laptop. We will see how your can install desktop client for openSUSE, Arch Linux, Fedora, Ubuntu based distros and of course you can see the links to mobile clients.   
  
**ANDROID/iOS**  
Let's start with the easy ones, the mobile clients.  
Download for [Android](<https://play.google.com/store/apps/details?id=com.nextcloud.client>) or for [iOS](<https://itunes.apple.com/us/app/nextcloud/id1125420102?mt=8>) (iOS costs $0.99).  
  
**GNOME**  
You don't need to install anything if you have GNOME version 3.24. You can go to **SYSTEM SETTINGS >ONLINE ACCOUNTS** and you'll see Nextcloud option.  
  
![](https://www.dropbox.com/s/3fw18an2vpttlpz/gnome-online.png?raw=1)  
You add your server and username/password.  
  
![](https://www.dropbox.com/s/8mlz7d4id1tp9b9/gnome-online-server.png?raw=1)  
And you can see a bookmark on Nautilus (Files). This option doesn't save anything on your local disk. It uploads the files to your instance. So it might be a little slow (depends on your bandwith).  
  
If you have older version of GNOME, you can use ownCloud option. It works fine with your Nextcloud instance.  
  
**openSUSE**  
openSUSE has nextcloud client in the repositories.  
  
![](https://www.dropbox.com/s/f6mbn1yhu0xrokr/zypper-search-nextcloud.png?raw=1)  
If you cannot find the files, you can search for the [packages here](<https://software.opensuse.org/search?utf8=%E2%9C%93&q=nextcloud>) and use 1 click install.  
  
Here is how you can install the client  
  
# If you have GNOME  
zypper in nautilus-extension-nextcloud nextcloud-client  
  
# If you have MATE  
zypper in caja-extension-nextcloud nextcloud-client  
  
# If you have Cinnamon  
zypper in nemo-extension-nextcloud nextcloud-client  
  
# If you have KDE  
zypper in nextcloud-client-dolphin nextcloud-client  
  
**Arch Linux**  
The client package is in [AUR repository](<https://aur.archlinux.org/packages/nextcloud-client/>). You can read [Arch Wiki](<https://wiki.archlinux.org/index.php/Nextcloud#Desktop>) for more information.  
  
yaourt -S nextcloud-client  
  
**Fedora**  
The client is available for all versions and architectures. You can find more about the package here:  
  
<https://apps.fedoraproject.org/packages/nextcloud-client/>  
  
You can install it using the command  
  
dnf install nextcloud-client  
  
or download the rpm and install it.  
  
**Ubuntu based distros**  
The client is available in [Launchpad](<https://launchpad.net/~nextcloud-devs/+archive/ubuntu/client>).  
  
To install it, open your terminal and use the following commands:  
  
sudo -s  
add-apt-repository ppa:nextcloud-devs/client  
apt update  
apt install nextcloud-client  
  
**Debian**  
You need to add to sources.list (**nano /etc/apt/sources.list**) one of the source lines below corresponding to your Debian version:  
  
deb http://download.opensuse.org/repositories/home:/ivaradi/Debian_9.0_update/ /  
deb http://download.opensuse.org/repositories/home:/ivaradi/Debian_9.0/ /  
deb http://download.opensuse.org/repositories/home:/ivaradi/Debian_8.0/ /  
deb http://download.opensuse.org/repositories/home:/ivaradi/Debian_7.0/ /  
  
Before installing, you also need to add the respository's key to the list of trusted APT keys with a command line:  
  
wget -q -O - /Release.key | apt-key add -y  
  
For example (as root):  
  
echo 'deb http://download.opensuse.org/repositories/home:/ivaradi/Debian_9.0/ /' > /etc/apt/sources.list.d/nextcloud-client.list  
wget -q -O - http://download.opensuse.org/repositories/home:/ivaradi/Debian_9.0/Release.key | apt-key add -  
apt-get update  
apt-get install nextcloud-client  
  
**SETUP THE CLIENT**  
Next step is to configure the client. It's very easy.  
  
First of all enter the URL for your instance.  
![](https://www.dropbox.com/s/f14jmthf4o6o7hf/client-server.png?raw=1)  
Then enter username and password.  
![](https://www.dropbox.com/s/4uvu8smn4mz21lf/client-username-pass.png?raw=1)  
Then configure what to be synced. Press connect.  
![](https://www.dropbox.com/s/yt63g7398p8qpyt/client-sync.png?raw=1)  
And when everything is OK press Finish.  
![](https://www.dropbox.com/s/isyaxncdjrgqlur/client-finish.png?raw=1)  
If you want to check the client properties, click on the cloud icon. There, you can add a second account, maybe from another Nextcloud instance.  
![](https://www.dropbox.com/s/i21khr4fj4ls5xr/client-properties.png?raw=1)
