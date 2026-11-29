---
title: "Εγκατάσταση MATE σε openSUSE Tumbleweed"
date: 2015-04-30T08:58:00.001Z
lastmod: 2015-04-30T09:05:49.258Z
slug: "mate-opensuse-tumbleweed"
categories:
  - "opensuse-gr"
  - "εγκατάσταση"
  - "openSUSE"
  - "MATE"
  - "script"
featured_image: "http://paste.opensuse.org/images/20423431.jpg"
author: "Efstathios Iosifidis"
---

Πρόσφατα χρειάστηκε να εγκαταστήσω το MATE. Ενώ το είχα εγκατεστημένο, χρειάστηκε να αλλάξω δίσκο. Μια πρακτική είναι να χρησιμοποιήσω το [Clonezilla](<http://clonezilla.org/>) για να έχω ένα πανομοιότυπο υπολογιστή. Στην περίπτωσή μου δεν μπορούσα να κάνω κάτι τέτοιο, διότι ο νέος δίσκος ήταν μικρότερος. Έτσι αποφάσισα να ξεκινήσω από την αρχή. Όχι όλα όμως.  
  
Οι κινήσεις που κάνω αφορούν το δικό μου υπολογιστή. Μπορεί να διαφέρουν ελαφρώς στον δικό σας.  
  
1\. Κατεβάστε είτε το DVD ([64bit](<http://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-DVD-x86_64-Current.iso>) ή [32bit](<http://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-DVD-i586-Current.iso>)) είτε το NET Install ([64bit](<http://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-NET-x86_64-Current.iso>) ή [32bit](<http://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-NET-i586-Current.iso>)) ISO. Προτιμήστε το 2ο γιατί θα σας κατεβάσει τις τελευταίες εκδόσεις των προγραμμάτων και δεν θα χρειαστεί να κάνετε αναβάθμιση. Λογικά, εάν κάνετε εγκατάσταση σε δημόσιο χώρο, θα έχετε πρόσβαση μόνο στο ασύρματο δίκτυο. Να έχετε στο νου σας ότι μπορείτε να κάνετε teathering με το κινητό σας ή με το tablet σας. Έτσι μπορεί να συνδεθεί με το δίκτυο.  
  
Η διαδικασία εγκατάστασης είναι ίδια με την 13.2 (αλλά και προηγούμενες εκδόσεις). Τα σημεία προσοχής είναι τα εξής:  
  
* Ξεκινάτε την εγκατάσταση στην Αγγλική γλώσσα. Τα Ελληνικά θα τα προσθέσετε αργότερα.  
* Όταν φτάσετε στο σημείο των κατατμήσεων, θα σας προτείνει για root να χρησιμοποιήσετε Btrfs και ως /home να χρησιμοποιήσετε XFS ως συστήματα αρχείων. Εάν έχετε SSD, προτιμήστε και στις δυο κατατμήσεις το XFS. Εάν έχετε μηχανικό δίσκο χρησιμοποιήστε το προτεινόμενο. Για να το προτείνουν έχει σταθεροποιηθεί. Εάν πάλι δεν είστε σίγουρος, αλλάξτε σε ext4. Απλά να γνωρίζετε επειδή εγκαθιστάτε Tumbleweed, θεωρητικά δεν θα ξανακάνετε format, οπότε θα μείνετε με το σύστημα που τοποθετήσατε.  

<!--more-->

  
2\. Εγκατάσταση ΜΑΤΕ με το script (αν και μπορεί να γίνει κατά τη [διάρκεια της εγκατάστασης](</2014/11/install-mate-on-opensuse-132-using-net.html>) εγώ προτιμώ το script που έχω φτιάξει)  
  
Κατεβάστε το script  
  
```bash
wget </files/opensuse/mate/script/mate.sh>
```
  
Μετατρέψτε το σε εκτελέσιμο  
  
```bash
chmod +x mate.sh
```
  
και εκτελέστε το script  
  
./mate.sh  
  
Αυτό που θα κάνει θα είναι να εγκαταστήσει τα  
  
```bash
sudo zypper in gnome-main-menu mate-backgrounds mate-control-center mate-dialogs caja mate-icon-theme mate-notification-daemon mate-polkit marco mate-session-manager mate-settings-daemon mate-desktop mate-panel caja-image-converter caja-open-terminal caja-sendto caja-share dconf-editor mate-dictionary mate-disk-usage-analyzer mate-icon-theme-faenza mate-netspeed mate-screenshot mate-search-tool mate-sensors-applet mate-system-log mate-user-share mozo python-caja atril engrampa eom gucharmap mate-applets mate-calc mate-power-manager mate-media mate-screensaver mate-system-monitor mate-terminal mate-themes mate-menus atril-caja caja-engrampa marco-themes mate-common mate-icon-theme-faenza-dark mate-icon-theme-faenza-gray mate-indicator-applet patterns-openSUSE-mate_basis pluma lightdm git
```

και να γράψει το displaymanager για να μπείτε με lightdm.  
  
3\. Ενημέρωση. Εάν χρησιμοποιήσατε το DVD, θα χρειαστείτε μια ενημέρωση. Πως μπορείτε να το κάνετε αυτό; Ανοίξτε το YaST και πατήστε το εικονίδιο **Online Update**.  
Αν είστε του τερματικού, δώστε την εντολή:  
  
```bash
zypper up
```

4\. Εγκατάσταση Ελληνικού περιβάλλοντος.  
  
Αυτό γίνεται μέσα από το YaST. Όμως καλύτερα να το κάνετε τελευταίο, ώστε να γυρίσουν στα Ελληνικά, όλα τα προγράμματα που έχετε εγκαταστήσει.  
  
5\. Εγκατάσταση CODECS  
  
Αυτό γίνεται εύκολα με το 1-click-install:  
  
<http://opensuse-community.org/codecs-gnome.ymp>  
  
6\. Εγκατάσταση κλειστών προγραμμάτων  
  
Κάποια ενδιαφέροντα προγράμματα τρίτων (δεν βρίσκονται στα αποθετήρια, οπότε πρέπει να τα κατεβάσετε από τις ιστοσελίδες τους) είναι:  
  
\- [Viber](<https://www.viber.com/en/products/linux>): Είναι το γνωστό πρόγραμμα από τα κινητά. Κατεβάστε το [rpm](<http://download.cdn.viber.com/desktop/Linux/viber.rpm>). Είναι μόνο για 64bit.  
  
Σε περίπτωση 32bit ακολουθούμε τα εξής βήματα:  
  
```bash
sudo zypper install wine
```
  
```bash
wget http://download.cdn.viber.com/cdn/desktop/windows/ViberSetup.exe
```
  
wine ViberSetup.exe  
\- [Skype](<http://www.skype.com/en/download-skype/skype-for-computer/>): Για 64bit συστήματα, εγκαταστήστε τα παρακάτω  
  
```bash
sudo zypper install pulseaudio alsa-plugins-pulse alsa-plugins-pulse-32bit pavucontrol libv4l libv4l-32bit libv4l1-0 libv4l1-0-32bit libv4l2-0 libv4l2-0-32bit libv4lconvert0 libv4lconvert0-32bit libqt4 libqt4-x11 libqt4-dbus-1 libsigc++2 libpng12-0
```

και στη συνέχεια εγκαταστήστε το 32bit αρχείο που παρέχεται.  
  
\- [Teamviewer](<http://www.teamviewer.com/el/download/linux.aspx>): Για απομακρυσμένη πρόσβαση σε άλλους υπολογιστές.  
  
Το Teamviewer τρέχει μια υπηρεσία μόνιμα. Επειδή δεν χρειάζεται, μπορείτε να την απενεργοποιήσετε με την εντολή:  
  
```bash
sudo systemctl disable teamviewerd
```

Την εντολή αυτήν, θα την προσθέσουμε στο bashrc μας (θα δείτε παρακάτω). Πριν τρέξετε το Teamviewer, θα εκτελέσετε το alias που έχετε εισάγει στο bashrc και μετά θα εκτελείτε το Teamviewer.  
  
\- [Popcorntime](<https://popcorntime.io/>) ([32bit](<https://get.popcorntime.io/build/Popcorn-Time-0.3.7.2-Linux32.tar.xz>) ή [64bit](<https://get.popcorntime.io/build/Popcorn-Time-0.3.7.2-Linux64.tar.xz>)): είναι το γνωστό πρόγραμμα προβολής έργων-σειρών που παίζονται στην τηλεόραση.  
\- [SmartGithg](<http://www.syntevo.com/smartgithg/download>): Για γραφική πρόσβαση σε αποθετήρια GIT αλλά και SVN.  
\- [Virtualbox](<https://www.virtualbox.org/wiki/Linux_Downloads>) (Μην ξεχάσετε να εγκαταστήσετε το [Extension Pack](<https://www.virtualbox.org/wiki/Downloads>) για να έχετε υποστήριξη USB).  
\- [Google hangout](<https://www.google.com/chat/video>): Για ομιλία μεταξύ ατόμων στο Google Hangout.  
\- [Google Music Manager](<https://play.google.com/music/listen?u=0#/manager>) (εάν έχετε την υπηρεσία)  
\- [Spotify](</2014/11/spotify-opensuse.html>): Εάν ακούτε μουσική είναι ίσως μια από τις καλύτερες υπηρεσίες. Επειδή όμως είναι λίγο μανίκι η εγκατάστασή του στο openSUSE, ακολουθήστε τον οδηγό μου.  
\- [Chromimum](<http://software.opensuse.org/package/chromium>) ή [Chrome](<https://tools.google.com/chrome>)  
\- [Yandex.disk](<https://disk.yandex.com/download/?referer=webinterface>) (εκτέλεση **yandex-disk setup**)  
  
7\. Διάφορα από το obs και όχι μόνο (σημειώστε ότι το σύστημα φαίνεται ομορφότερο αλλά μερικές φορές βαραίνει σε μνήμη).  
  
Μπορείτε να βρείτε λογισμικό από τα αποθετήρια μέσω της αναζήτησης:  
  
<http://software.opensuse.org/find>  
  
Από εδώ γίνονται τα πάντα εγκατάσταση με την τεχνολογία 1 click install, όπου θα ανοίξει αυτόματα το YaST και θα σας ενημερώσει τι θα εγκαταστήσει. Εφόσον εισάγετε τον κωδικό σας, είστε σίγουροι ότι θέλετε να εγκατασταθεί.  
  
\- Megatools (εργαλεία συγχρονισμού στο [MEGA](<https://mega.co.nz/>))  
  
Θα τα εγκαταστήσετε από την διεύθυνση:  
  
<https://software.opensuse.org/package/megatools>  
  
Για λίγες οδηγίες πως να τα χρησιμοποιήσετε, δείτε στο άρθρο  
[http://eiosifidis.blogspot.gr/2014/09/megaconz-megatools.html](</2014/09/megaconz-megatools.html>)  
  
Παρακάτω θα δείτε ότι έχω εισάγει στο alias: mega, την εντολή να συγχρονίζει τον τοπικό μου φάκελο _megatools_ με τον απομακρυσμένο _/Root/Uploads_.  
  
Προσωπικά χρησιμοποιώ [ownCloud](</categories/owncloud/>). Αυτό το έχω βάλει μόνο για διαμοιρασμό εγγράφων της σχολής μου.  
  
\- Εικονίδια VAMOX MATE (αλλαγή μέσα από Ρυθμίσεις XFCE>Εμφάνιση)  
  
![](http://paste.opensuse.org/images/20423431.jpg)  
Τα τοποθετώ από [το αποθετήριο](<http://software.opensuse.org/download.html?project=home%3Adiamond_gr&package=vamox-mate>).  
  
Για άλλα χρώματα σε έκδοση VAMOX, [δείτε το άρθρο](</2015/03/vamox-opensuse-arch-linux-fedora.html>).  
  
8\. Εγκατάσταση προγραμμάτων από τα αποθετήρια  
  
Τα παρακάτω προγράμματα τα χρησιμοποιώ προσωπικά. Πιθανό να μην σας χρειάζονται όλα. Οπότε πράξτε ανάλογα.  
  
```bash
sudo zypper install pidgin audacity mc filezilla gtranslator gnome-subtitles powertop gparted meld git youtube-dl smplayer smtube easytag dconf-editor gcc aria2 imagewriter make sox htop pv simplescreenrecorder photorec epiphany nano
```

Επειδή κατά καιρούς έχω βάλει πολλά προγράμματα, αλλά και επειδή το MATE έτσι όπως εγκαταστάθηκε λείπουν αρκετά βασικά προγράμματα όπως είναι το LibreOffice, εγώ ακολουθώ τον εξής δρόμο:  
  
Έχω ανεβάσει κάποια αρχεία στο [github](<https://github.com/iosifidis/dot-files>).  
Αυτό που μας ενδιαφέρει είναι το αρχείο [MATE-installed-software.bak](<https://github.com/iosifidis/dot-files/blob/master/openSUSE/MATE-installed-software.bak>). Αυτό το αρχείο το έχω λάβει από εγκατεστημένο-λειτουργικό σύστημα με την εντολή:  
  
rpm -qa > ΜΑΤΕ-installed-software.bak  
Και εγκαθιστώ τα προγράμματα με την εντολή:  
  
```bash
sudo zypper install $(cat MATE-installed-software.bak)
```

9\. Επεξεργασία του bashrc  
  
Δώστε την εντολή:  
  
nano .bashrc  
Και μετά επικολλήστε στο τέλος τα παρακάτω (αυτά χρησιμοποιώ εγώ. [Trim είναι για δίσκους SSD αλλά μπορεί να μπει και στο fstab](</2013/08/ssd.html>)):  
  
#opensuse aliases  
alias trim="trimroot && trimhome"  
alias update="sudo zypper up"  
alias upgrade="sudo zypper dup"  
alias search="sudo zypper se"  
alias install="sudo zypper in"  
alias trimroot="sudo /usr/sbin/fstrim -v /"  
alias trimhome="sudo /usr/sbin/fstrim -v /home"  
alias team="sudo systemctl start teamviewerd"  
alias mega="megasync --local megatools --remote /Root/Uploads"  
alias ar="sudo zypper ar -f -n"  
alias shutdown="sudo shutdown -h now"
