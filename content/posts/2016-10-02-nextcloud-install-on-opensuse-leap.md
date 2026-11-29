---
title: "Install Nextcloud on openSUSE Leap (apache+mariadb)"
date: 2016-10-02T01:06:00Z
lastmod: 2017-06-07T07:57:37.829Z
slug: "nextcloud-install-on-opensuse-leap"
categories:
  - "nextcloud"
  - "mariadb"
  - "openSUSE Leap"
  - "nextcloud-en"
  - "42.1"
  - "opensuse-en"
  - "42.2"
  - "Apache"
featured_image: "https://www.dropbox.com/s/8ypvp3zjykfmztq/nextcloud.png?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/8ypvp3zjykfmztq/nextcloud.png?raw=1)  
I see the official documentation has full tutorial for [RHEL 6 or CentOS 6](<https://docs.nextcloud.com/server/10/admin_manual/installation/php_54_installation.html>) and [RHEL 7 or CentOS 7](<https://docs.nextcloud.com/server/10/admin_manual/installation/php_55_installation.html>). The main documentation covers [Ubuntu 14.04 LTS](<https://docs.nextcloud.com/server/10/admin_manual/installation/source_installation.html>)  
  
openSUSE already has the [Nextcloud client packaged in Tumbelweed and the Server is in the PHP extra repo!](<https://software.opensuse.org/search?utf8=%E2%9C%93&q=nextcloud&search_devel=false&search_unsupported=false&baseproject=openSUSE%3AFactory>) Personally, I prefer to install eveything from official repository, so when an update is available, I can have it without a glitch. This tutorial describes how to install Nextcloud using command line. I followed the official documentation of [Ubuntu 14.04 LTS installation](<https://docs.nextcloud.com/server/10/admin_manual/installation/source_installation.html>).  
  
Why choose [openSUSE Leap](<https://en.opensuse.org/Portal:Leap>)? openSUSE Leap is a brand new way of building openSUSE and is new type of hybrid Linux distribution. Leap uses source from [SUSE Linux Enterprise (SLE)](<https://www.suse.com/promo/sle/>), which gives Leap a level of stability unmatched by other Linux distributions, and combines that with community developments to give users, developers and sysadmins the best stable Linux experience available. Contributor and enterprise efforts for Leap bridge a gap between matured packages and newer packages found in openSUSE’s other distribution Tumbleweed. You can download openSUSE Leap from the site <https://software.opensuse.org/>.  

<!--more-->

  
Make sure that ssh (sshd) is enabled and also the firewall either is disabled or [make an exception to the apache and ssh services](<https://en.opensuse.org/SuSEfirewall2>). You can also set a static IP ([check out how](</2015/05/set-static-ip-on-your-opensuse-raspberry-pi.html>)).  
  
First of all, let's install the required and recommended modules for a typical Nextcloud installation, using Apache and MariaDB, by issuing the following commands in a terminal:  
  
```bash
zypper in apache2 mariadb apache2-mod_php5 php5-gd php5-json php5-fpm php5-mysql php5-curl php5-intl php5-mcrypt php5-zip php5-mbstring php5-zlib
```

**Create Database (optional since it'll create eveything automatically)**  
Next step, create a database. First of all start the service.  
  
```bash
systemctl start mysql.service
systemctl enable mysql.service
```
  
The root password is empty by default. That means that you can press enter and you can use your root user. That's not safe at all. So you can set a password using the command:  
  
mysqladmin -u root password newpass  
  
Where newpass is the password you want.  
  
Now you set the root password, create the database.  
  
mysql -u root -p  
#you'll be asked for your root password  
  
CREATE DATABASE nextcloudb;  
  
GRANT ALL ON nextcloudb.* TO ncuser@localhost IDENTIFIED BY 'dbpass';  
  
Database user: **ncuser**  
Database name: **nextcloudb**  
Database user password: **dbpass**  
  
You can change the above information accordingly.  
  
**PHP changes**  
Now you should edit the php.ini file.  
  
nano /etc/php5/apache2/php.ini  
change the values  
  
post_max_size = 50G  
upload_max_filesize = 25G  
max_file_uploads = 200  
max_input_time = 3600  
max_execution_time = 3600  
session.gc_maxlifetime = 3600  
memory_limit = 512M  
  
and finally enable the extensions.  
  
extension=php_gd2.dll  
extension=php_mbstring.dll  
  
**Apache Configuration**  
You should enable some modules. Some might be already enabled.  
  
a2enmod php5  
a2enmod rewrite  
a2enmod headers  
a2enmod env  
a2enmod dir  
a2enmod mime  
  
Now start the apache service.  
  
```bash
systemctl start apache2.service
systemctl enable apache2.service
```
  
  
**Install Nextcloud**  
Before the installation, create the data folder and give the right permissions (preferably outside the server directory for security reasons). I created a directory in the _/mnt_ directory. You can mount a USB disk, add it to fstab and save your data there. The commands are:  
  
```bash
mkdir /mnt/nextcloud_data
chmod -R 0770 /mnt/nextcloud_data
chown wwwrun /mnt/nextcloud_data
```
  
Now download Nextcloud (find the latest version at <https://nextcloud.com/install/>). Then unzip and move the folder to the server directory.  
  
```bash
wget https://download.nextcloud.com/server/releases/nextcloud-12.0.0.zip
```

unzip nextcloud-12.0.0.zip  
cp -r nextcloud /srv/www/  

```bash
chown -R wwwrun /srv/www/htdocs/nextcloud/
```
  
Make sure that everything is OK and then delete the folder nextcloud and nextcloud-12.0.0.zip from the root (user) directory.  
  
Now open your browser to the server IP/nextcloud  
  
![](https://www.dropbox.com/s/45s9l5te6ektb5s/nextcloud_install.png?raw=1)  
Set your administrator username and password.  
Your data directory is: /mnt/nextcloud_data  
Regarding database, use the following.  
Database user: **ncuser**  
Database name: **nextcloudb**  
Database user password: **dbpass**  
  
Wait until it ends the installation. The page you'll see is the following.  
  
![](https://www.dropbox.com/s/e0mbm5tdktilmsp/nextcloud_first_login.png?raw=1)  
For more configuration, you can follow the [official documentation](<https://docs.nextcloud.com/server/10/admin_manual/contents.html>). That was the basic installation on openSUSE Leap.  
  
For any changes, check the [github page](<https://github.com/iosifidis/nextcloud-opensuse-leap>).
