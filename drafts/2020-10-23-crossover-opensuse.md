---
title: "Εγκατάσταση Crossover σε openSUSE"
date: 2020-10-23T18:12:00Z
lastmod: 2020-10-23T18:12:20.584Z
draft: true
slug: "crossover-opensuse"
categories:
  - "crossover"
  - "openSUSE"
  - "opensuse-gr"
author: "Efstathios Iosifidis"
---

Αυτές οι οδηγίες προορίζονται ως οδηγός για όσους επιθυμούν να εγκαταστήσουν το Crossover στο [openSUSE](<https://www.opensuse.org/>) Leap 15.2. Αυτά τα βήματα ακολουθήθηκαν σε μια νέα εγκατάσταση του Leap χρησιμοποιώντας τη μέθοδο εγκατάστασης με DVD. 1\. Ενημερώστε το σύστημά σας:  
  
```bash
sudo zypper update
```
  
2\. Εγκαταστήστε το Crossover.  
  
```bash
sudo zypper install http://crossover.codeweavers.com/redirect/crossover.rpm
```
  
3\. Εγκαταστήστε μερικές εξαρτήσεις:  
  
```bash
sudo zypper install python-xml libcapi20-3-32bit fontconfig-32bit libgphoto2-6-32bit libgsm1-32bit liblcms2-2-32bit libopenal1-32bit libOSMesa9-32bit sane-backends-32bit libXcomposite1-32bit libXinerama1-32bit libxslt1-32bit libXxf86vm1-32bit
```
  
4\. Διορθώστε μερικά σφάλματα εξαρτήσεων.  
  

> [[MissingLibGnutls](<https://www.codeweavers.com/support/wiki/Diag/MissingLibGnutls>)]  
>  "Level"="Recommend"  
>  "Title"="Missing 32bit libgnutls.so library"  
>  "Description"="This is needed by applications that perform encryption or check online certificates."

  
  
```bash
sudo zypper install libgnutls28-32bit
sudo ln -s /usr/lib/libgnutls.so.28.30.6 /usr/lib/libgnutls.so
```
  

> [[MissingLibMpg123](<https://www.codeweavers.com/support/wiki/Diag/MissingLibMpg123>)]  
>  "Level"="Suggest"  
>  "Title"="Missing 32bit libmpg123.so.0 library"  
>  "Description"="Needed by some Windows applications to play MP3 files."

  
  
```bash
sudo zypper install http://download.opensuse.org/repositories/home:/giordanoboschetti/openSUSE_Tumbleweed/i586/libmpg123-0-1.22.1-4.7.i586.rpm
```
  
https://www.codeweavers.com/support/wiki/linux/faq/OpenSUSE
