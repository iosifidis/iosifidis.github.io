---
title: "10GB χώρος από την Ρωσία με Αγάπη με Yandex.DISK στο Arch Linux"
date: 2013-10-12T08:28:00Z
lastmod: 2013-10-12T11:27:00.519Z
slug: "10gb-yandexdisk-arch-linux"
categories:
  - "cloud"
  - "arch linux"
  - "cloud computing"
  - "yandex"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/logos/yandex.png"
author: "Efstathios Iosifidis"
---

[![](https://dl.dropboxusercontent.com/u/20413076/logos/yandex.png)](<https://disk.yandex.com/invite/?hash=8CKSUBTG>)  
  
Τελευταία είναι της μόδας η αποθήκευση αρχείων σε υπηρεσίες όπως πχ το [Dropbox](<http://db.tt/qtDTu2p>) (σας επιτρέπει να αποθηκεύσετε 2GB δεδομένων) ή το [Ubuntu One](<https://one.ubuntu.com/referrals/referee/1361236/>) (σας επιτρέπει την αποθήκευση 5GB δεδομένων). Υπάρχουν βέβαια και άλλες υπηρεσίες παρόμοιες, ας το παραδεχτούμε όμως, ότι αυτές οι υπηρεσίες δεν είναι και ότι καλύτερο από θέμα "ασφάλειας" προσωπικών δεδομένων. Γι' αυτό αποθηκεύστε αρχεία χωρίς διαβάθμιση (απόρρητα κλπ). Αν έχετε δικό σας server, μπορείτε να στήσετε μια λύση [ownCloud](</categories/owncloud/>). Το ownCloud έχει δικό του client που μπορείτε να συνδεθείτε με τον server (το ίδιο που κάνετε με το [Dropbox](<http://db.tt/qtDTu2p>) και το [Ubuntu One](<https://one.ubuntu.com/referrals/referee/1361236/>)).  
  
Τελευταία προστέθηκε στην φαρέτρα του cloud computing (βασικά έγινε μόδα) και η υπηρεσία που προσφέρει η [Yandex.com](<https://disk.yandex.com/invite/?hash=8CKSUBTG>) (μας έρχεται από την Ρωσία). Μπορείτε κλασικά να έχετε το δικό σας mail αλλά και προσωπικό χώρο αποθήκευσης 10GB. Μπορείτε να έχετε πρόσβαση μέσω browser αλλά υπάρχουν και clients, αρχεία deb και rpm για Debianοειδή και Fedora αντίστοιχα. Όμως υπάρχει η λύση και για το Arch Linux. Συγκεκριμένα μπορείτε να τρέξετε έναν client και να δημιουργηθεί ο φάκελος όπου θα συγχρονίζει αυτόματα με το δίκτυο. Συγκεκριμένα ακολουθούμε τις οδηγίες από το [wiki](<https://wiki.archlinux.org/index.php/Yandex_Disk>).  
  
1\. Καταρχήν πρέπει να αποκτήσουμε λογαριασμό από το [Yandex](<https://disk.yandex.com/invite/?hash=8CKSUBTG>).  
  
2\. Κάντε εγκατάσταση (ως root):  
yaourt -S yandex-disk   
  
3\. Ως απλός χρήστης, δώστε στο τερματικό την εντολή:  
yandex-disk setup   
  
Θα χρειαστεί να βάλετε τα username/pass που αποκτήσατε στο βήμα 1. Θα σας ζητήσει να δώσετε τον φάκελο που θέλετε να αποθηκεύονται τα αρχεία (default είναι ο Yandex.Disk μέσα στο /home σας.  
  
Ότι αρχείο τοποθετείτε μέσα στον φάκελο, ανεβαίνει και στον server. Δυστυχώς δεν υπάρχει κάποιο οπτικό indicator για να δείτε πότε συγχρονίζεται ο φάκελος κλπ. Πιθανό να φτιαχτεί με το χρόνο.  
Για περισσότερες πληροφορίες δείτε στο [wiki](<https://wiki.archlinux.org/index.php/Yandex_Disk>).
