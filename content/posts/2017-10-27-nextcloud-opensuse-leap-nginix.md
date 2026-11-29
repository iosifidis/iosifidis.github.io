---
title: "Install and configure Nextcloud on openSUSE Leap (ngnix+mariadb)"
date: 2017-10-27T10:56:00Z
lastmod: 2017-10-27T10:56:02.638Z
draft: true
slug: "nextcloud-opensuse-leap-nginix"
categories:
  - "nextcloud"
  - "nextcloud-en"
  - "opensuse-en"
  - "openSUSE"
  - "nginix"
featured_image: "https://www.dropbox.com/s/8ypvp3zjykfmztq/nextcloud.png?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/8ypvp3zjykfmztq/nextcloud.png?raw=1)  
This tutorial explains how to install and configure the server side of [Nextcloud](<https://nextcloud.com/>) on openSUSE Leap using ngnix. You can see [how to install Nextcloud on apache+mariadb](</2016/10/nextcloud-install-on-opensuse-leap.html>).  
  
Never heard of Nextcloud before? [Try the demo](<https://demo.nextcloud.com/>) to get a feel for it, it’s really neat!  
  
Why [openSUSE Leap](<https://en.opensuse.org/Portal:Leap>)? Leap uses source from [SUSE Linux Enterprise (SLE)](<https://www.suse.com/promo/sle/>), which gives Leap a level of stability unmatched by other Linux distributions. There's no official documentation about installing Nextcloud on openSUSE Leap.  
  
For setting static IP, follow [this tutorial](</2015/05/set-static-ip-on-your-opensuse-raspberry-pi.html>) or [this](</2015/11/staticip-opensuse.html>).  
  
  
**Getting started**  
  
Before you stars, enable ssh.  
  
# systemctl start sshd  
# systemctl enable sshd  
  
First of all, install SuSEfirewall2. This is a script that generates iptables rules from configurations stored in _/etc/sysconfig/SuSEfirewall2_. Install it with zypper:  
  
# zypper in SuSEfirewall2  
  
There is also a YaST configuration module, but it doesn’t permit you to configure all firewall settings, so it’s necessary to manually edit the configuration file:  
  
# nano /etc/sysconfig/SuSEfirewall2  
  
In there, search for FW_SERVICES_EXT_TCP line and change as follow:  
  
FW_SERVICES_EXT_TCP="22 80 443"  
  
These are: **ssh** , **http** , and **https** ports. Save and exit.  
  
Next, start it and enable it to start at boot time:  
  
# /sbin/rcSuSEfirewall2 restart  
  
Restart sshd:  
  
# systemctl restart sshd  
  
now you can continue from remote computer.  
  
**Install NGINX**  
  
NGINX is also available on openSUSE repositories, so:  
  
# zypper in nginx  
  
Start and enable it:  
  
# systemctl start nginx  
# systemctl enable nginx  
  
Now create a index.html file in the _/srv/www/htdocs/_ web root.  
Copy and paste the following HTML code to this file.  
  
echo "This is Nginx OpenSUSE Leap" > /srv/www/htdocs/index.html  
  
Save and close the file. Now in your Web browser, type the IP address your OpenSUSE Leap machine  
  
**Installing MariaDB**  
  
MariaDB is also available as openSUSE package, so:  
  
# zypper in mariadb mariadb-client  
  
Next:  
  
# systemctl start mysql.service  
# systemctl enable mysql.service  
  
Configure its root account:  
  
mysql_secure_installation  
to set new password  
  
Now you set the root password, create the database.  
  
mysql -u root -p  
#you'll be asked for your root password  
  
CREATE DATABASE nextcloudb;  
  
GRANT ALL ON nextcloudb.* TO ncuser@localhost IDENTIFIED BY 'dbpass';  
Database user: **ncuser**  
Database name: **nextcloudb**  
Database user password: **dbpass**  
  
You can change the above information accordingly. Now MariaDB is correctly configured for Nextcloud.  
  
  
**Install PHP-FPM**  
  
Install PHP-FPM, which is a FastCGI alternative useful when handling sites with a lot of visitors. In this guide we’ll be using PHP7.  
Through zypper:  
  
# zypper in php7-fpm php7-gd php7-mysql php7-mcrypt php7-curl php7-pear php7-zip php7-json php7-ldap php7-mbstring  
  
Next, copy the default php-fpm configuration file, executing the following commands:  
  
# cd /etc/php7/fpm  
# cp php-fpm.conf.default php-fpm.conf  
  
Open that file with a text editor:  
  
# nano php-fpm.conf  
  
There, look for (and modify as follows) the following lines:  
  
#uncomment  
error_log = log/php-fpm.log  
  
Save and exit.  
  
Open  
  
# cp /etc/php7/fpm/php-fpm.d/www.conf.default /etc/php7/fpm/php-fpm.d/www.conf  
# nano /etc/php7/fpm/php-fpm.d/www.conf  
  
and change  
  
user = nginx  
group = nginx  
listen = /var/run/php-fpm.sock  
listen.owner = nginx  
listen.group = nginx  
listen.mode = 0660  
  
  
Now, modify php.ini:  
  
# cp /etc/php7/cli/php.ini /etc/php7/fpm/  
# nano /etc/php7/fpm/php.ini  
  
Uncomment line and change its value:  
  
cgi.fix_pathinfo=0  
  
Save, exit and copy this file to conf.d:  
  
# cp /etc/php7/cli/php.ini /etc/php7/conf.d/  
  
The PHP7 session directory is /var/lib/php7. Change its owner to nginx user:  
  
# chown -R nginx:nginx /var/lib/php7/  
  
Configure NGINX to work with PHP-FPM  
  
Create a new NGINX configuration file, making a backup of the old one:  
  
# cd /etc/nginx  
# cp nginx.conf nginx.conf.bk  
# nano nginx.conf  
  
Under the line  
  
_# pass the PHP scripts to FastCGI server listening on 127.0.0.1:9000_  
  
add the following configuration:  
  

    
    
    location ~ \.php$ {
                    root /srv/www/htdocs;
                    try_files $uri =404;
                    include /etc/nginx/fastcgi_params;
                    fastcgi_pass unix:/var/run/php-fpm.sock;
                    fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
           }
    

  
Save, exit and test nginx:  
  
# nginx -t  
  
You should read the following lines:  
  
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok  
nginx: configuration file /etc/nginx/nginx.conf test is successful  
  
At the end:  
  
# systemctl start php-fpm  
# systemctl enable php-fpm  
# systemctl restart nginx  
  
**Generate a Self-signed SSL Certificate for Nextcloud**  
  
In this tutorial, I will run nextcloud with a https connection for the client. You can use free SSL such as let's encrypt or create self signed SSL certificate. I will create my own self-signed SSL certificate file with the OpenSSL command.  
  
Create a new directory for the SSL file.  
  
```bash
mkdir -p /etc/nginx/cert/
```
  
And generate a new SSL certificate file with the the openssl command below.  
  
openssl req -new -x509 -days 365 -nodes -out /etc/nginx/cert/nextcloud.crt -keyout /etc/nginx/cert/nextcloud.key  
  
Finally, change the permission of all certificate files to 600 with chmod.  
  
```bash
chmod 700 /etc/nginx/cert
chmod 600 /etc/nginx/cert/*
```
  
**Install Nextcloud**  
  
Go to the web root directory, which is **/srv/www/htdocs** , and download Nextcloud (find the latest version at <https://nextcloud.com/install/>)  
  
# cd /srv/www/htdocs  
# wget https://download.nextcloud.com/server/releases/nextcloud-12.0.3.zip  
  
Extract the archive:  
  
# unzip nextcloud-12.0.3.zip  
  
Create a new data directory, and change its owner to nginx user:  
  
# mkdir /mnt/nextcloud_data  
# chown -R nginx:nginx /mnt/nextcloud_data  
  
Do the same for the Nextcloud folder:  
  
# chown -R nginx:nginx nextcloud/  
  
  
**Configure a Virtual Host for Nextcloud**  
  
Next step is to configure a Virtual Host in NGINX for Nextcloud.  
  
# mkdir /etc/nginx/vhosts.d && cd /etc/nginx/vhosts.d  
  
There, create a new file:  
  
# nano nextcloud.conf  
  
Paste the following content in that file:  
  

    
    
    upstream php-handler {
      #server 127.0.0.1:9000;
      server unix:/var/run/php-fpm.sock;
    }
    
    server {
      **listen 80** ; 
      # If you have a SSL certificate (Recommended), change this line with "listen 443 ssl;" and add certificate lines;
      server_name storage.mydomain.com;
    
      # Path to the root of your installation
      root /srv/www/nextcloud/;
      # set max upload size
      client_max_body_size 10G;
      fastcgi_buffers 64 4K;
    
      # Disable gzip to avoid the removal of the ETag header
      gzip off;
    
      # Uncomment if your server is build with the ngx_pagespeed module
      # This module is currently not supported.
      #pagespeed off;
    
      rewrite ^/caldav(.*)$ /remote.php/caldav$1 redirect;
      rewrite ^/carddav(.*)$ /remote.php/carddav$1 redirect;
      rewrite ^/webdav(.*)$ /remote.php/webdav$1 redirect;
    
      index index.php;
      error_page 403 /core/templates/403.php;
      error_page 404 /core/templates/404.php;
    
      location = /robots.txt {
        allow all;
        log_not_found off;
        access_log off;
      }
    
      location ~ ^/(?:\.htaccess|data|config|db_structure\.xml|README){
        deny all;
      }
    
      location / {
        # The following 2 rules are only needed with webfinger
        rewrite ^/.well-known/host-meta /public.php?service=host-meta last;
        rewrite ^/.well-known/host-meta.json /public.php?service=host-meta-json last;
    
        rewrite ^/.well-known/carddav /remote.php/carddav/ redirect;
        rewrite ^/.well-known/caldav /remote.php/caldav/ redirect;
    
        rewrite ^(/core/doc/[^\/]+/)$ $1/index.html;
    
        try_files $uri $uri/ =404;
      }
    
      location ~ \.php(?:$|/) {
        fastcgi_split_path_info ^(.+\.php)(/.+)$;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        fastcgi_param PATH_INFO $fastcgi_path_info;
        fastcgi_param HTTPS on;
        fastcgi_pass php-handler;
        fastcgi_intercept_errors on;
      }
    
      # Adding the cache control header for js and css files
      # Make sure it is BELOW the location ~ \.php(?:$|/) { block
      location ~* \.(?:css|js)$ {
        add_header Cache-Control "public, max-age=7200";
        # Add headers to serve security related headers
        add_header Strict-Transport-Security "max-age=15768000; includeSubDomains; preload;";
        add_header X-Content-Type-Options nosniff;
        add_header X-Frame-Options "SAMEORIGIN";
        add_header X-XSS-Protection "1; mode=block";
        add_header X-Robots-Tag none;
        # Optional: Don't log access to assets
        access_log off;
      }
    
      # Optional: Don't log access to other assets
      location ~* \.(?:jpg|jpeg|gif|bmp|ico|png|swf)$ {
        access_log off;
      }
    }
    

  
Save, exit and restart services:  
  
# systemctl restart nginx  
# systemctl restart php-fpm  
# systemctl restart mysql  
  
The server side is now well configured. The last step is to go with a web browser to: http://IP and finish a graphical configuration.  
  
![](https://www.dropbox.com/s/45s9l5te6ektb5s/nextcloud_install.png?raw=1)  
Set your administrator username and password.  
Your data directory is: /mnt/nextcloud_data  
Regarding database, use the following.  
Database user: **ncuser**  
Database name: **nextcloudb**  
Database user password: **dbpass**  
  
Wait until it ends the installation.
