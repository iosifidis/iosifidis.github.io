---
title: "Προσθήκη Repositories (Fedora 13)"
date: 2010-08-16T14:14:00Z
lastmod: 2012-09-10T19:42:42.185Z
slug: "repositories-fedora-13"
categories:
  - "repositories"
  - "fedora"
author: "Efstathios Iosifidis"
---

Τα επίσημα repositories δεν παρέχουν όλο το software που χρειαζόμαστε. Ευτυχώς υπάρχουν τα repositories τρίτων για την έκδοση Fedora 13.  
  
Καταρχήν ανοίξτε ενα τερματικό.  
Γίνετε root δίνοντας:  
su  
στη συνέχεια τρέξτε την εντολή:  
rpm -Uvh http://download1.rpmfusion.org/free/fedora/rpmfusion-free-release-stable.noarch.rpm http://download1.rpmfusion.org/nonfree/fedora/rpmfusion-nonfree-release-stable.noarch.rpm  
  
rpm -Uvh http://download1.rpmfusion.org/free/fedora/rpmfusion-free-release-stable.noarch.rpm http://download1.rpmfusion.org/nonfree/fedora/rpmfusion-nonfree-release-stable.noarch.rpm  
  
Αυτό προσθέτει το repository [RPM Fusion](<http://rpmfusion.org/>) ([Dribble](<http://dribble.org.uk/>), [Freshrpms](<http://freshrpms.net/>), και [rpm.livna.org](<http://rpm.livna.org/>)).  
  
Ακολουθεί το repository της Adobe που μας δίνει το Flash player και το Adobe Reader:  
  
>rpm -Uvh http://linuxdownload.adobe.com/adobe-release/adobe-release-i386-1.0-1.noarch.rpm  
  
Μετά ακολουθεί το repository του Skype. Επειδή δεν υπάρχει rpm, πρέπει να το προσθέσουμε χειροκίνητα. Στο τερματικό (είμαστε root θυμάστε) δίνουμε:  
  
gedit /etc/yum.repos.d/skype.repo  
  
και στο gedit που ανοίγει, επικολήστε το κείμενο:  
  
[skype]  
name=Skype Repository  
baseurl=http://download.skype.com/linux/repos/fedora/updates/i586/  
gpgkey=http://www.skype.com/products/skype/linux/rpm-public-key.asc  
enabled=1  
gpgcheck=0  
  
Προσθέστε και το Google repository (εαν θέλετε το Picasa). Σε τερματικό δώστε:  
  
gedit /etc/yum.repos.d/google.repo  
  
Και στο gedit που θα ανοίξει, προσθέστε:  
  
[Google]  
name=Google - i386  
baseurl=http://dl.google.com/linux/rpm/stable/i386  
enabled=1  
gpgcheck=0  
  
[GoogleTesting]  
name=Google Testing - i386  
baseurl=http://dl.google.com/linux/rpm/testing/i386  
enabled=1  
gpgcheck=0
