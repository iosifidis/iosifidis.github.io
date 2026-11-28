---
title: "TrueType Fonts σε Fedora 13"
date: 2010-08-17T15:39:00Z
lastmod: 2012-09-10T19:42:42.177Z
slug: "truetype-fonts-fedora-13"
categories:
  - "fonts"
  - "fedora"
featured_image: "/images/000webhost/fedora13/38.png"
author: "Efstathios Iosifidis"
---

Ανοίξτε ενα τερματικό και να γίνετε διαχειριστές (root):  
  
su  
  
Τρέξτε τις εντολές:  
  
# cd /tmp/  
# wget http://corefonts.sourceforge.net/msttcorefonts-2.0-1.spec  
# yum -y install rpm-build cabextract ttmkfdir  
  
# rpmbuild -bb msttcorefonts-2.0-1.spec  
# rpm -ivh /root/rpmbuild/RPMS/noarch/msttcorefonts-2.0-1.noarch.rpm --nodeps  
  
Εαν θέλετε να ελέξετε, ανοίξτε το Open Office και θα βρείτε τις γραμματοσειρές εγκατεστημένες εκεί.  
  
![](/images/000webhost/fedora13/38.png)
