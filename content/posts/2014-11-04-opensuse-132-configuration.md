---
title: "Πρώτες κινήσεις μετά την εγκατάσταση openSUSE 13.2 (#GNOME)"
date: 2014-11-04T12:45:00.001Z
lastmod: 2014-11-05T16:42:53.171Z
slug: "opensuse-132-configuration"
categories:
  - "opensuse-gr"
  - "13.2"
  - "3.14"
  - "Gnome"
  - "openSUSE"
featured_image: "https://extensions.gnome.org/static/extension-data/screenshots/screenshot_750.png"
author: "Efstathios Iosifidis"
---

Είδαμε πως να κάνουμε την εγκατάσταση της 13.2. Δεν τελειώσαμε εδώ. Πρέπει να εγκαταστήσουμε ορισμένα προγράμματα, ώστε να είναι πλήρως λειτουργικό το σύστημά μας.  
  
**1\. Αναβάθμιση-Ενημέρωση**  
  
Αρχικά κάντε μια ενημέρωση. Πως μπορείτε να το κάνετε αυτό; Ανοίξτε το YaST και πατήστε το εικονίδιο **Online Update**.  
Αν είστε του τερματικού, δώστε την εντολή:  
  
```bash
zypper up
```

**2\. Εγκατάσταση CODECS**  
  
Αυτό γίνεται εύκολα με το 1-click-install:  
  
<http://opensuse-community.org/codecs-gnome.ymp>  
  
Εάν ενδιαφέρεστε να το κάνετε χειροκίνητα, πρέπει να εκτελέσετε τις παρακάτω εντολές:  
  
```bash
zypper ar -f -n packman-essentials http://packman.inode.at/suse/openSUSE_13.2/Essentials/ packman-essentials
zypper ar -f -n packman-multimedia http://packman.inode.at/suse/openSUSE_13.2/Multimedia/ packman-multimedia
```
  
και στη συνέχεια:   

```bash
zypper install libxine2-codecs k3b-codecs ffmpeg lame gstreamer-plugins-bad gstreamer-plugins-ugly gstreamer-plugins-ugly-orig-addon gstreamer-plugins-libav gstreamer-0_10-plugins-bad gstreamer-0_10-plugins-ugly gstreamer-0_10-plugins-ugly-orig-addon gstreamer-0_10-plugins-ffmpeg libdvdcss2 w32codec-all
```

<!--more-->

  
**3\. Εγκατάσταση προγραμμάτων**  
  
Σε περίπτωση που θέλετε ένα πρόγραμμα που δεν μπορείτε να βρείτε στα αποθετήρια (YaST), επισκεφθείτε την σελίδα:  
  
<http://software.opensuse.org/find>  
Πληκτρολογήστε το πρόγραμμα που θέλετε και επιλέξτε την έκδοση openSUSE 13.2 και προτιμήστε να εγκαταστήσετε το πρόγραμμα με το **1-click-install**. Θα σας ζητήσει τον κωδικό σας και στη συνέχεια θα σας πληροφορήσει ποιά αποθετήρια θα προσθέσει, ποιά προγράμματα και απλά θα τα εγκαταστήσει (χωρίς κόπο).  
  
Κάποια ενδιαφέροντα προγράμματα τρίτων (δεν βρίσκονται στα αποθετήρια, οπότε πρέπει να τα κατεβάσετε από τις ιστοσελίδες τους) είναι:  
  
* [Skype](<http://www.skype.com/en/download-skype/skype-for-computer/>): Για 64bit συστήματα, εγκαταστήστε τα παρακάτω  
  
```bash
zypper install pulseaudio alsa-plugins-pulse alsa-plugins-pulse-32bit pavucontrol libv4l libv4l-32bit libv4l1-0 libv4l1-0-32bit libv4l2-0 libv4l2-0-32bit libv4lconvert0 libv4lconvert0-32bit libqt4 libqt4-x11 libqt4-dbus-1 libsigc++2 libpng12-0
```

και στη συνέχεια εγκαταστήστε το 32bit αρχείο που παρέχεται.  
  
* [Teamviewer](<http://www.teamviewer.com/el/download/linux.aspx>)  
* [SmartGithg](<http://www.syntevo.com/smartgithg/download>)  
* [Virtualbox](<https://www.virtualbox.org/wiki/Linux_Downloads>) (αν και παραπάνω έχω προσθέσει το GNOME BOXES, υπάρχουν περιπτώσεις που έχω ήδη εγκατεστημένο κάποιο εικονικό σύστημα. Μην ξεχάσετε να εγκαταστήσετε το [Extension Pack](<https://www.virtualbox.org/wiki/Downloads>) για να έχετε υποστήριξη USB).  
* [Google hangout](<https://www.google.com/chat/video>)  
* [Google Music Manager](<https://play.google.com/music/listen?u=0#/manager>) (εάν έχετε την υπηρεσία)  
* [Chromimum](<http://software.opensuse.org/package/chromium>) ή [Chrome](<https://tools.google.com/chrome>)  
* [Google Earth](<http://www.google.com/earth>)  
* [Rapidsvn](<http://software.opensuse.org/package/rapidsvn>)  
* [Yandex.disk](<https://disk.yandex.com/download/?referer=webinterface>) (εκτέλεση **yandex-disk setup**)  
* [Luckybackup](<http://software.opensuse.org/package/luckybackup>)  
  
  
Τα παρακάτω προγράμματα πιθανό τα χρησιμοποιώ προσωπικά. Πιθανό να μην σας χρειάζονται όλα. Οπότε πράξτε ανάλογα.  

```bash
zypper install pidgin audacity mc filezilla gtranslator gnome-subtitles powertop gparted meld git hplip youtube-dl smplayer easytag gnome-common dconf-editor gcc aria2 imagewriter gnome-boxes make sox htop pv gnome-weather gnome-gmail gnome-gmail-notifier simplescreenrecorder photorec
```

Για το πως μπορείτε να κάνετε εγκατάσταση προγραμμάτων, δείτε το βίντεο:  
  

<iframe width="560" height="315" src="//www.youtube.com/embed/27Xq9gnoeT0" frameborder="0" allowfullscreen></iframe>

  
  
**4\. Εγκατάσταση[EXTENSIONS ΤΟΥ GNOME](<http://extensions.gnome.org>)**  
  
[Weather](<https://extensions.gnome.org/extension/750/openweather/>). Mου αρέσει γενικά να βλέπω τον καιρό (παραπάνω έκανα εγκατάσταση το gnome-weather).  
  
![](https://extensions.gnome.org/static/extension-data/screenshots/screenshot_750.png)  
  
[Dash to Dock](<https://extensions.gnome.org/extension/307/dash-to-dock/>). Την μπάρα dash την εμφανίζει όταν έχετε σε πρώτο πλάνο το παράθυρο που δουλεύετε και μετακινήσετε το mouse στην άκρη. Επίσης όταν δεν έχετε ανοικτό κάποιο παράθυρο, εμφανίζει την μπάρα (σαν το Unity). Μπορείτε να την ρυθμίσετε βέβαια όπως θέλετε (μέγεθος κλπ).  
  
![](https://extensions.gnome.org/static/extension-data/screenshots/screenshot_307_5.png)  
  
Σε περίπτωση που δεν σας αρέσει στα αριστερά η μπάρα και την θέλετε πιο MAC OSX like, μπορείτε να την τοποθετήσετε στο κάτω μέρος με το πρόσθετο [Simple Dock](<https://extensions.gnome.org/extension/815/simple-dock/>).  
  
![](https://extensions.gnome.org/static/extension-data/screenshots/screenshot_815_2.png)  
  
[Drop Down Terminal](<https://extensions.gnome.org/extension/442/drop-down-terminal/>). Η χρήση του τερματικού είναι συχνή. Αρκετοί εκτελούν το guake. Στο GNOME μπορείτε να χρησιμοποιήσετε αυτό το extension. Ως προεπιλογή είναι του κουμπί επάνω από το tab (το ~). Μπορείτε να το αλλάξετε σε F12. Θα κατεβαίνει λοιπόν ένα παράθυρο από επάνω όπως στην εικόνα.  
  
![](https://extensions.gnome.org/static/extension-data/screenshots/screenshot_442_1.png)  
  
[TopIcons](<https://extensions.gnome.org/extension/495/topicons/>). Τοποθετεί τα εικονίδια (προγράμματα) από την μπάρα ειδοποιήσεων στην επάνω μπάρα. Με αυτό τον τρόπο είναι ορατά συνέχεια.  
  
![](https://extensions.gnome.org/static/extension-data/screenshots/screenshot_495.png)  
  
[TaskBar](<https://extensions.gnome.org/extension/584/taskbar/>). Τοποθετεί μια μπάρα δίπλα στις δραστηριότητες όπου μπορείτε να βάλετε εφαρμογές από το dash (favourites), εφαρμογές που εκτελούνται, εικονίδιο που εμφανίζει την επιφάνεια εργασίας κλπ.  
  
![](https://extensions.gnome.org/static/extension-data/screenshots/screenshot_584_23.png)  
  
  
[Application Menu](<https://extensions.gnome.org/extension/6/applications-menu/>): Τοποθετεί τις εφαρμογές αντί για το Δραστηριότητες. Μοιάζει λίγο με το μενού του Cinnamon.  
  
![](https://extensions.gnome.org/static/extension-data/screenshots/screenshot_6.png)  
  
  
[Διάλογος αναζήτησης στο Google (και όχι μόνο)](<https://extensions.gnome.org/extension/549/web-search-dialog/>). Με χρήση πλήκτρων, εμφανίζεται μια μπάρα που αναζητάτε ότι επιθυμείτε στο google αλλά και σε άλλες μηχανές.  
  
![](https://extensions.gnome.org/static/extension-data/screenshots/screenshot_549_1.png)  
  
  
[Τίτλος παραθύρου στην μπάρα](<https://extensions.gnome.org/extension/705/window-title-in-status-bar/>). Αρκετοί έχετε μικρή οθόνη και μια επιπλέον γραμμή, σας τρώει αρκετό χώρο. Ίσως αυτό να σας λύσει τα χέρια.  
  
![](https://extensions.gnome.org/static/extension-data/screenshots/screenshot_705_1.png)
