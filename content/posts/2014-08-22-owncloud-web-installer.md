---
title: "Very easy and fast way to install ownCloud 7"
date: 2014-08-22T14:00:00Z
lastmod: 2014-08-22T14:41:32.797Z
slug: "owncloud-web-installer"
categories:
  - "web installer"
  - "owncloud-en"
  - "owncloud"
  - "owncloud 7"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/owncloud/7/setup-owncloud-php/1.png"
author: "Efstathios Iosifidis"
---

Right after [ownCloud 7 release](<http://owncloud.org/seven/>), I started to test it on my Raspberry Pi. Here are some [tutorials about how to install it](</categories/owncloud-en/>). Unfortunately, it's not that fast and it doesn't give me the full experience of ownCloud so I'll try to enter [Banana Pi](<https://owncloud.org/blog/owncloud-7-review-contest-win-a-banana-pi/>) competition.  
  
The reason of this post, is to show everyone that it's way too easy to install ownCloud.  
  
1\. Download the file [setup-owncloud.php](<https://download.owncloud.com/download/community/setup-owncloud.php>) and place it in the server folder. You can create one folder eg owncloud and put it there.  
  
2\. Open your browser to the address   
**http://serverIPaddress/owncloud/setup-owncloud.php**  
  
![Web Installer](https://dl.dropboxusercontent.com/u/20413076/owncloud/7/setup-owncloud-php/1.png)

<!--more-->

  
3\. The installation proposes you to install ownCloud in the directory ownCloud. So when you open it, it'll be like http://serverIPadress/owncloud/owncloud, something that you don't want it. So if you type a dot (.), it'll install it inside the parent folder (http://serverIPadress/owncloud).  
  
![Web Installer](https://dl.dropboxusercontent.com/u/20413076/owncloud/7/setup-owncloud-php/2.png)  
4\. If everything went OK, it'll return you the result.  
  
![Web Installer](https://dl.dropboxusercontent.com/u/20413076/owncloud/7/setup-owncloud-php/3.png)  
5\. Now you're ready to create the administrator user and password. Also at Storage/Database, you better put the data file outside the installation folder due to security reasons.  
  
![Web Installer](https://dl.dropboxusercontent.com/u/20413076/owncloud/7/setup-owncloud-php/4.png)  
WARNING: If you have many users, DON'T use SQLite (default). Hit Storage/Database and change it there.
