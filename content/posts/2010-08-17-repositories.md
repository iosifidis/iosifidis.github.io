---
title: "Προσθήκη repositories για την έκδοση 11.3"
date: 2010-08-17T16:08:00Z
lastmod: 2011-01-05T20:30:11.383Z
slug: "repositories"
categories:
  - "opensuse-gr"
  - "repositories"
  - "openSUSE"
featured_image: "/images/opensuse/suse/repo/repo1_thumb.png"
author: "Efstathios Iosifidis"
---

Η διαδικασία είναι ίδια για όλες τις εκδόσεις.  
  
1\. Ανοίξτε το yast (Σύστημα>Σύστημα>Yast).  
  
2\. Στη συνέχεια πατήστε στις πηγές λογισμικού.  
  
![](/images/opensuse/suse/repo/repo1_thumb.png)  
  
3\. Στη συνέχεια επιλέξτε προσθήκη.  
  
![](/images/opensuse/suse/repo/repo2_thumb.png)  
  
4\. Πατήστε Επόμενο (Καθορισμός URL)  
  
![](/images/opensuse/suse/repo/repo3_thumb.png)  
  
5\. Από την λίστα που ακολουθεί, γράψτε το όνομα και δώστε την σωστή διεύθυνση. Πατήστε επόμενο.  
  
![](/images/opensuse/suse/repo/repo4_thumb.png)  
  
6\. Αφού μπεί στην λίστα, πατήστε ΟΚ.  
  
![](/images/opensuse/suse/repo/repo5_thumb.png)  
  
7\. Θα σας ζητήσει να βάλει το κλειδί ασφαλείας. Επιλέξτε Εισαγωγή.  
  
![](/images/opensuse/suse/repo/repo7_thumb.png)  
  
Και είστε έτοιμοι.  
  
Μπορείτε να βρείτε μια λίστα με repositories [εδώ](<http://en.opensuse.org/Additional_package_repositories>).  
  
Αυτά που θα χρειαστούμε για την 11.3 είναι:  
  
Packman  
Germany: http://packman.jacobs-university.de/suse/11.3/  
Germany Factory: http://packman.jacobs-university.de/suse/factory/  
  
ή απλά δώστε την εντολή:  
  
```bash
zypper ar -r http://r.opensu.se/packman.repo
```
  

<!--more-->

  
Για audio-video codecs δώστε την εντολή:  
  
```bash
zypper in libxine1 libxine1-codecs win32codecs
```
  
**VLC VideoLan client**  
http://download.videolan.org/pub/vlc/SuSE/11.3  
  
**NVIDIA drivers**  
Δείτε πως μπορείτε να περάσετε τον driver [εδώ](<http://en.opensuse.org/SDB:NVIDIA>).  
  
http://download.nvidia.com/opensuse/11.3/  
  
**Games**  
http://download.opensuse.org/repositories/games/openSUSE_11.3/  
  
Για παιχνίδια υπάρχει και η διεύθυνση: <http://gamestore.gk2.sk/>
