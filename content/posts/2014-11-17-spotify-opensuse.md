---
title: "Εγκατάσταση Spotify σε openSUSE"
date: 2014-11-17T16:51:00Z
lastmod: 2018-02-23T22:17:02.916Z
slug: "spotify-opensuse"
categories:
  - "Spotify"
  - "opensuse-gr"
featured_image: "https://www.dropbox.com/s/lr1t3lutgtfa2e8/spotify13-2.png?raw=1"
author: "Efstathios Iosifidis"
---

Πρόσφατα έψαχνα να βρώ πως μπορώ να εγκαταστήσω το [Spotify](<https://www.spotify.com/gr/>) στο openSUSE. Δυστυχώς υπήρχε μόνο σε πακέτο deb. Βρήκα τον τρόπο της [MargueriteSu](<https://forums.opensuse.org/content.php/137-install-spotify-under-openssue-the-easy-way>) ο οποίος δεν μου δούλεψε.  
Στη συνέχεια, δοκίμασα να το εγκαταστήσω με το Playonlinux αλλά και εκεί χωρίς τύχη. Σταματούσε στο σημείο ολοκλήρωσης εγκατάστασης. Βρήκα σε κάποιο post ότι έπρεπε να σταματήσεις το Spotify που εκτελείται στο παρασκήνιο. Το έπραξα, αλλά δεν άνοιγε.  
  
Όσον αφορά την 13.2, δοκίμασα έναν πολύ απλό τρόπο.  
  
1\. Αρχικά εγκαταστήστε ως διαχειριστές το εξής:  
  
zypper in spotify-installer  
  
2\. Εγκαταστήστε libgcrypt.so.11 και libudev.so.0 (1 click install):  
  
<http://software.opensuse.org/package/libgcrypt11>  
  
<http://software.opensuse.org/package/libudev0>  
  
3\. Στη συνέχεια τρέξτε το σκριπτάκι.  
  
install-spotify  
  
και περιμένετε μέχρι να ολοκληρωθεί η εγκατάσταση.  
  
![](https://www.dropbox.com/s/lr1t3lutgtfa2e8/spotify13-2.png?raw=1)

<!--more-->

  
Πιθανό ο παραπάνω τρόπος να δουλεύει και σε 13.1. Μετά από αρκετό ψάξιμο και δοκιμές, κατέληξα στις παρακάτω ενέργειες.   
  
1\. Αρχικά εγκαταστήστε το [Alien](<http://software.opensuse.org/package/alien>). Είναι εργαλείο μετατροπής από deb σε rpm αρχεία. Για την 13.1, προτιμήστε το [1 click install](<http://software.opensuse.org/ymp/system:packagemanager/openSUSE_13.1/alien.ymp>).  
  
2\. Κατεβάστε το deb αρχείο.  
  
Για 64bit  
[spotify-client_0.9.11.27.g2b1a638.81-1_amd64.deb](<https://www.dropbox.com/s/hlf4gnq2zu6l0pz/spotify-client_0.9.11.27.g2b1a638.81-1_amd64.deb?raw=1>)  
  
Για 32bit  
[spotify-client_0.9.4.183.g644e24e.428-1_i386.deb](<https://www.dropbox.com/s/nopk0ryag2fi968/spotify-installer-0.9.11.27.g2b1a638.81-3.1.x86_64.rpm?raw=1>)  
  
Εδώ θα αναφερθώ στην 64bit. Για την 32bit απλά αλλάζουν τα ονόματα αρχείων. Κατά τα άλλα, είναι ίδιος τρόπος.  
  
3\. Στο τερματικό, ως διαχειριστές (su), εκτελέστε την εντολή:  
  
zypper in rpm-build  
  
4\. Στη συνέχεια, μετατρέψτε το αρχείο deb σε rpm.  
  
alien -r spotify-client_0.9.11.27.g2b1a638.81-1_amd64.deb  
  
5\. Το Spotify απαιτεί κάποια extra για το openssl (και όχι μόνο).  
  
zypper in libxmlsec1-openssl-devel nss-compat-openssl-devel xmlsec1-openssl-devel libxmlsec1-openssl1 libudev0  
  
6\. Εκτελέστε την εντολή ως διαχειριστές (su):  
  
rpm -ivh spotify-client-0.9.11.27.g2b1a638.81-2.x86_64.rpm --nodeps  
  
Εάν δεν βάζατε το --nodeps θα σας εμφάνιζε τα παρακάτω:  
  
error: Failed dependencies:  
libcrypto.so.1.0.0(OPENSSL_1.0.0)(64bit) is needed by spotify-client-0.9.11.27.g2b1a638.81-2.x86_64  
libgcrypt.so.11()(64bit) is needed by spotify-client-0.9.11.27.g2b1a638.81-2.x86_64  
libgcrypt.so.11(GCRYPT_1.2)(64bit) is needed by spotify-client-0.9.11.27.g2b1a638.81-2.x86_64  
libssl.so.1.0.0(OPENSSL_1.0.0)(64bit) is needed by spotify-client-0.9.11.27.g2b1a638.81-2.x86_64  
  
7\. Εκτελώντας την εντολή **spotify** στο τερματικό σας, θα ανοίξει κανονικά το spotify.  
  
![](https://www.dropbox.com/s/uqvm1j8dzt3cowp/1.png?raw=1)  
![](https://www.dropbox.com/s/0e4ekavqzp6398g/2.png?raw=1)  
8\. Ανοίξτε το alacarte (ή καλύτερα το menulibre). Και τα 2 υπάρχουν στα αποθετήρια. Δημιουργήστε μια νέα καταχώρηση με το spotify για να το βρίσκετε ευκολότερα (χωρίς να ανοίγετε το τερματικό).
