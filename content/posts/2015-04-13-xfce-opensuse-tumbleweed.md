---
title: "Εγκατάσταση και παραμετροποίηση XFCE στο openSUSE Tumbleweed"
date: 2015-04-13T22:20:00Z
lastmod: 2017-06-05T13:25:48.122Z
slug: "xfce-opensuse-tumbleweed"
categories:
  - "settings"
  - "bashrc"
  - "numix circle"
  - "VAMOX"
  - "megatools"
  - "numix"
  - "openSUSE"
  - "whiskermenu"
  - "opensuse-gr"
  - "XFCE"
  - "εγκατάσταση"
  - "tumbleweed"
featured_image: "https://www.dropbox.com/s/anhmgd91ylak9a8/geeko-head-black.png?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/anhmgd91ylak9a8/geeko-head-black.png?raw=1)  
Πιθανό να γνωρίζετε οι περισσότεροι ότι χρησιμοποιώ GNOME ως βασικό γραφικό περιβάλλον. Τελευταία μου έχουν τύχει αδύναμα μηχανήματα όπου αναγκαστικά χρησιμοποιώ γραφικά περιβάλλοντα που δεν απαιτούν μεγάλη μνήμη. Σε αυτούς τους υπολογιστές, φροντίζω να βρω μνήμες, για να δυναμώσουν κάπως. Στα περισσότερα είμαι με 1GB και σε αρκετά την αναβαθμίζω σε 2GB. Σε τέτοια μνήμη, μπορεί να εγκατασταθεί και GNOME, όμως το περιορίζει λίγο ο επεξεργαστής (ATOM) και ίσως και η κάρτα γραφικών.  
  
Έτσι οι επιλογές μου είναι MATE ή XFCE. Το MATE είναι πιο οικείο σε μένα λόγω GNOME 2. Όμως και το XFCE δεν πάει πίσω, διότι έχει τις ίδιες ρίζες. Εδώ θα δείξω από την αρχή πως εγκαθιστώ αλλά κυριότερα τι ρυθμίσεις κάνω μετά και τι προγράμματα χρησιμοποιώ.   
  
**1\. ΕΓΚΑΤΑΣΤΑΣΗ**  
  
Κατεβάστε είτε το DVD ([64bit](<http://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-DVD-x86_64-Current.iso>) ή [32bit](<http://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-DVD-i586-Current.iso>)) είτε το NET Install ([64bit](<http://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-NET-x86_64-Current.iso>) ή [32bit](<http://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-NET-i586-Current.iso>)) ISO. Προτιμήστε το 2ο γιατί θα σας κατεβάσει τις τελευταίες εκδόσεις των προγραμμάτων και δεν θα χρειαστεί να κάνετε αναβάθμιση. Λογικά, εάν κάνετε εγκατάσταση σε δημόσιο χώρο, θα έχετε πρόσβαση μόνο στο ασύρματο δίκτυο. Να έχετε στο νου σας ότι μπορείτε να κάνετε teathering με το κινητό σας ή με το tablet σας. Έτσι μπορεί να συνδεθεί με το δίκτυο.  
  
Η διαδικασία εγκατάστασης είναι ίδια με την 13.2 (αλλά και προηγούμενες εκδόσεις). Τα σημεία προσοχής είναι τα εξής:  
  
* Ξεκινάτε την εγκατάσταση στην Αγγλική γλώσσα. Τα Ελληνικά θα τα προσθέσετε αργότερα.  
* Όταν φτάσετε στο σημείο των κατατμήσεων, θα σας προτείνει για root να χρησιμοποιήσετε Btrfs και ως /home να χρησιμοποιήσετε XFS ως συστήματα αρχείων. Εάν έχετε SSD, προτιμήστε και στις δυο κατατμήσεις το XFS. Εάν έχετε μηχανικό δίσκο χρησιμοποιήστε το προτεινόμενο. Για να το προτείνουν έχει σταθεροποιηθεί. Εάν πάλι δεν είστε σίγουρος, αλλάξτε σε ext4. Απλά να γνωρίζετε επειδή εγκαθιστάτε Tumbleweed, θεωρητικά δεν θα ξανακάνετε format, οπότε θα μείνετε με το σύστημα που τοποθετήσατε.  
  
**2\. ΜΕΤΑ ΤΗΝ ΕΓΚΑΤΑΣΤΑΣΗ**  
  
* Εάν χρησιμοποιήσατε το DVD, θα χρειαστείτε μια ενημέρωση. Πως μπορείτε να το κάνετε αυτό; Ανοίξτε το YaST και πατήστε το εικονίδιο **Online Update**.  
Αν είστε του τερματικού, δώστε την εντολή:  
  
zypper up   
* Εγκατάσταση Ελληνικού περιβάλλοντος.  
  
Αυτό γίνεται μέσα από το YaST. Όμως καλύτερα να το κάνετε τελευταίο, ώστε να γυρίσουν στα Ελληνικά, όλα τα προγράμματα που έχετε εγκαταστήσει.  
  
* Εγκατάσταση CODECS  
  
Αυτό γίνεται εύκολα με το 1-click-install:  
  
<http://opensuse-community.org/codecs-gnome.ymp>  

<!--more-->

  
* Εγκατάσταση κλειστών προγραμμάτων  
  
Κάποια ενδιαφέροντα προγράμματα τρίτων (δεν βρίσκονται στα αποθετήρια, οπότε πρέπει να τα κατεβάσετε από τις ιστοσελίδες τους) είναι:  
  
\- [Viber](<https://www.viber.com/en/products/linux>): Είναι το γνωστό πρόγραμμα από τα κινητά. Κατεβάστε το [rpm](<http://download.cdn.viber.com/desktop/Linux/viber.rpm>). Είναι μόνο για 64bit.  
  
Σε περίπτωση 32bit ακολουθούμε τα εξής βήματα:  
  
sudo zypper install wine  
  
wget http://download.cdn.viber.com/cdn/desktop/windows/ViberSetup.exe  
  
wine ViberSetup.exe  
\- [Skype](<http://www.skype.com/en/download-skype/skype-for-computer/>): Για 64bit συστήματα, εγκαταστήστε τα παρακάτω  
  
zypper install pulseaudio alsa-plugins-pulse alsa-plugins-pulse-32bit pavucontrol libv4l libv4l-32bit libv4l1-0 libv4l1-0-32bit libv4l2-0 libv4l2-0-32bit libv4lconvert0 libv4lconvert0-32bit libqt4 libqt4-x11 libqt4-dbus-1 libsigc++2 libpng12-0  
και στη συνέχεια εγκαταστήστε το 32bit αρχείο που παρέχεται.  
  
\- [Teamviewer](<http://www.teamviewer.com/el/download/linux.aspx>): Για απομακρυσμένη πρόσβαση σε άλλους υπολογιστές.  
  
Το Teamviewer τρέχει μια υπηρεσία μόνιμα. Επειδή δεν χρειάζεται, μπορείτε να την απενεργοποιήσετε με την εντολή:  
  
sudo systemctl disable teamviewerd  
Την εντολή αυτήν, θα την προσθέσουμε στο bashrc μας (θα δείτε παρακάτω). Πριν τρέξετε το Teamviewer, θα εκτελέσετε το alias που έχετε εισάγει στο bashrc και μετά θα εκτελείτε το Teamviewer.  
  
\- [Popcorntime](<https://popcorntime.io/>) ([32bit](<https://get.popcorntime.io/build/Popcorn-Time-0.3.7.2-Linux32.tar.xz>) ή [64bit](<https://get.popcorntime.io/build/Popcorn-Time-0.3.7.2-Linux64.tar.xz>)): είναι το γνωστό πρόγραμμα προβολής έργων-σειρών που παίζονται στην τηλεόραση.  
\- [SmartGithg](<http://www.syntevo.com/smartgithg/download>): Για γραφική πρόσβαση σε αποθετήρια GIT αλλά και SVN.  
\- [Virtualbox](<https://www.virtualbox.org/wiki/Linux_Downloads>) (Μην ξεχάσετε να εγκαταστήσετε το [Extension Pack](<https://www.virtualbox.org/wiki/Downloads>) για να έχετε υποστήριξη USB).  
\- [Google hangout](<https://www.google.com/chat/video>): Για ομιλία μεταξύ ατόμων στο Google Hangout.  
\- [Google Music Manager](<https://play.google.com/music/listen?u=0#/manager>) (εάν έχετε την υπηρεσία)  
\- [Spotify](</2014/11/spotify-opensuse.html>): Εάν ακούτε μουσική είναι ίσως μια από τις καλύτερες υπηρεσίες. Επειδή όμως είναι λίγο μανίκι η εγκατάστασή του στο openSUSE, ακολουθήστε τον οδηγό μου.  
\- [Chromimum](<http://software.opensuse.org/package/chromium>) ή [Chrome](<https://tools.google.com/chrome>)  
\- [Yandex.disk](<https://disk.yandex.com/download/?referer=webinterface>) (εκτέλεση **yandex-disk setup**)  
  
* Εγκατάσταση προγραμμάτων από τα αποθετήρια  
  
Τα παρακάτω προγράμματα τα χρησιμοποιώ προσωπικά. Πιθανό να μην σας χρειάζονται όλα. Οπότε πράξτε ανάλογα.  
  
zypper install pidgin audacity mc filezilla gtranslator gnome-subtitles powertop gparted meld git youtube-dl smplayer smtube easytag dconf-editor gcc aria2 imagewriter make sox htop pv simplescreenrecorder photorec xfce4-panel-plugin-weather xfce4-panel-plugin-whiskermenu epiphany nano  
* Διάφορα από το obs και όχι μόνο (σημειώστε ότι το σύστημα φαίνεται ομορφότερο αλλά βαραίνει σε μνήμη).  
  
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
  
![](https://paste.opensuse.org/images/20423431.jpg)  
Τα τοποθετώ από [το αποθετήριο](<http://software.opensuse.org/download.html?project=home%3Adiamond_gr&package=vamox-mate>).  
  
Για άλλα χρώματα σε έκδοση VAMOX, [δείτε το άρθρο](</2015/03/vamox-opensuse-arch-linux-fedora.html>).  
  
\- Θέμα παραθύρων Numix (αλλαγή μέσα από Ρυθμίσεις XFCE>Εμφάνιση)  
  
_[numix-gtk-theme](<http://software.opensuse.org/ymp/X11:MATE:Next/openSUSE_Factory/numix-gtk-theme.ymp?base=openSUSE%3AFactory&query=numix-gtk-theme>)_  
<http://software.opensuse.org/package/numix-gtk-theme>  
  
Το εγκαθιστάτε με το 1 click install.  
  
Εάν θέλετε να εναρμονίσετε το Numix με τα ίδια εικονίδια, εγκαταστήστε το _[numix-icon-theme](<http://software.opensuse.org/ymp/X11:Cinnamon:Factory/openSUSE_Factory/numix-icon-theme.ymp?base=openSUSE%3AFactory&query=numix-icon-theme>)_  
  
<http://software.opensuse.org/package/numix-icon-theme>  
  
Η τελική εικόνα που θα έχετε θα είναι:  
  
![](https://www.dropbox.com/s/v182elkjf8k0aja/xfce.png?raw=1)  
Ή με τα κυκλικά _[numix-circle-icon-theme](<http://software.opensuse.org/ymp/X11:Cinnamon:Factory/openSUSE_Factory/numix-circle-icon-theme.ymp?base=openSUSE%3AFactory&query=numix-circle-icon-theme>)_  
<http://software.opensuse.org/package/numix-circle-icon-theme>  
  
\- Ταπετσαρία στο background  
  
Εγώ χρησιμοποιώ την παρακάτω.  
  
![](https://www.dropbox.com/s/7f4kv1tzakc878p/SUSE-Linux-Free-Download.jpg?raw=1)  
* Επεξεργασία του bashrc  
  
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
  
* Ρύθμιση του ταμπλό (panel). Σημείωση, ότι το σύστημα φαίνεται ομορφότερο αλλά βαραίνει σε μνήμη.  
  
Αρχικά βγάζω το όνομα χρήστη καθώς και τις επιφάνειες εργασίας (συνήθως δουλεύω σε μια). Οπότε κερδίζω λίγο χώρο.  
  
\- xfce4-panel-plugin-weather   
  
Επειδή μου αρέσει να βλέπω καιρό, βάζω το πρόσθετο του καιρού (το εγκατέστησα παραπάνω). Πατήστε δεξί πλήκτρο στην μπάρα>Ταμπλό>Προσθήκη νέων αντικειμένων.  
  
![](https://www.dropbox.com/s/wfwtbg2if3juik2/1.png?raw=1)  
Στη συνέχεια, ψάχνω για το μέρος που θέλω να δείχνει.  
  
![](https://www.dropbox.com/s/vam313pwo2pymcu/2.png?raw=1)  
Και αφού κάνω ρυθμίσεις ώστε να δείχνει μόνο την θερμοκρασία, το μετακινήσω πρώτο στην σειρά, έχω το παρακάτω αποτέλεσμα.  
  
![](https://www.dropbox.com/s/foic0dkhg04owha/3.png?raw=1)  
\- xfce4-panel-plugin-whiskermenu  
  
Αφαιρέστε το παλιό μενού και προσθέστε αυτό. Θα εμφανιστεί ένα μπλέ εικονίδιο ποντικιού στα δεξιά. Μετακινήστε το τέρμα αριστερά. Στη συνέχεια με δεξί πλήκτρο, εμφανίστε τις ιδιότητες και αλλάξτε το εικονίδιο. Μπορείτε να επιλέξετε ένα υπάρχον κεφάλι σαύρας ή να επιλέξετε το παραπάνω.  
  
\- Ελληνικό πληκτρολόγιο  
  
Μετά την εγκατάσταση, εμφανίζεται το EN δίπλα στο ρολογάκι. Εκεί πατήστε δεξί πλήκτρο>Preferences.  
  
![](https://www.dropbox.com/s/iohfwya5wt1coo7/1.png?raw=1)  
Στο IBUS Preferences, μετακινηθείτε στην 2η καρτέλα (Input Method). Πατήστε το Add.  
  
![](https://www.dropbox.com/s/31ft97ul11qtf71/2.png?raw=1)  
Αναζητήστε Greek. Πατήστε στο Greek που θα εμφανιστεί.  
  
![](https://www.dropbox.com/s/0upn4go25mmp2rq/3.png?raw=1)  
Στην συνέχεια επιλέξτε το Greek και πατήστε Add.  
  
![](https://www.dropbox.com/s/ievuh8a8w59kkob/4.png?raw=1)  
Προστέθηκε το πληκτρολόγιο.  
  
![](https://www.dropbox.com/s/6tjumim629l5ytc/5.png?raw=1)  
  
ΣΗΜΕΙΩΣΗ: Η προεπιλογή αλλαγής είναι το SUPER+Space. Αυτό το συναντάμε και στο GNOME αλλά και στα windows 8.1. Οπότε προς τα εκεί βαδίζουν όλοι και καλό θα ήταν να προσαρμοστείτε σε αυτά τα πλήκτρα.
