---
title: "Εγκατάσταση Dropbox σε openSUSE 11.3"
date: 2010-10-18T12:34:00Z
lastmod: 2011-04-07T19:29:23.677Z
slug: "dropbox-opensuse-113"
categories:
  - "opensuse-gr"
  - "11.3"
  - "dropbox"
featured_image: "http://dl.dropbox.com/u/20413076/opensuse/dropbox/drop1.png"
author: "Efstathios Iosifidis"
---

Εδώ θα δούμε πως γίνεται σε gnome.  
  
1\. Καταρχήν πρέπει να εγκαταστήσετε το repository.  
  
για την 11.4  
  
http://download.opensuse.org/repositories/openSUSE:/11.4:/Contrib/standard/  
  
για την 11.3  
  
http://download.opensuse.org/repositories/openSUSE:/11.3:/Contrib/standard/  
  
για την 11.2 το αντίστοιχο είναι το   
  
http://download.opensuse.org/repositories/openSUSE:/11.2:/Contrib/standard/  
  
2\. Ανοίξτε το τερματικό και δώστε την εντολή ως root (su):  
  
zypper in dropbox nautilus-dropbox  
  
3\. Κλείστε το τερματικό ως root και μπείτε ξανά ως απλοί χρήστες:  
  
dropbox start -i  

<!--more-->

  
4\. Θα σας ανοίξει η παρακάτω εικόνα:  
  
![](http://dl.dropbox.com/u/20413076/opensuse/dropbox/drop1.png)  
  
Πατήστε ΟΚ.  
  
5\. Περιμένετε να το εγκαταστήσει:  
  
![](http://dl.dropbox.com/u/20413076/opensuse/dropbox/drop2.png)  
  
6\. Επιλέξτε εαν θέλετε να δημιουργήσετε ενα λογαριασμό ή αν έχετε ήδη:  
  
![](http://dl.dropbox.com/u/20413076/opensuse/dropbox/drop3.png)  
  
  
7\. Δώστε τα στοιχεία που ζητάει:  
  
![](http://dl.dropbox.com/u/20413076/opensuse/dropbox/drop4.png)  
  
8\. Βγείτε από το γραφικό και ξαναμπείτε (για να συγχρονιστεί με τον nautilus.  
  
ΠΗΓΗ:  
[How To Install Dropbox in openSUSE (Gnome)](<http://forums.opensuse.org/english/information-new-users/unreviewed-how-faq/446888-how-install-dropbox-gnome.html>)
