---
title: "Τρόποι σύνδεσης από Linux, σε εικονική μηχανή Windows στην υπηρεσία ~okeanos"
date: 2022-03-10T10:00:00.006Z
lastmod: 2022-03-12T09:57:45.982Z
slug: "linux-sindesi-rdp-okeanos"
categories:
  - "vinagre"
  - "Remote Desktop Protocol"
  - "remmina"
  - "Gnome"
  - "okeanos"
  - "rdp"
  - "rdesktop"
  - "GNOME connections"
featured_image: "https://blogger.googleusercontent.com/img/a/AVvXsEi5JEgszBZQvKyDhdMZGltGd0zp-lS79fXDQskkyvOSmyXdCOaJNduMaJN7xPL7I18wmwghexfm-qdAMiKasNGj4mipZxMfNLIX82gxzV74RRMewr9YOOFwz-4jmm5VQ-t3ZLOeMkGKgTu9CYsBjhIFpLOdKkgfZc3SocZx5toxkIWT9Eyy18c1WiJMug=s600"
author: "Efstathios Iosifidis"
---

[![](https://blogger.googleusercontent.com/img/a/AVvXsEi5JEgszBZQvKyDhdMZGltGd0zp-lS79fXDQskkyvOSmyXdCOaJNduMaJN7xPL7I18wmwghexfm-qdAMiKasNGj4mipZxMfNLIX82gxzV74RRMewr9YOOFwz-4jmm5VQ-t3ZLOeMkGKgTu9CYsBjhIFpLOdKkgfZc3SocZx5toxkIWT9Eyy18c1WiJMug=s600)](<https://blogger.googleusercontent.com/img/a/AVvXsEi5JEgszBZQvKyDhdMZGltGd0zp-lS79fXDQskkyvOSmyXdCOaJNduMaJN7xPL7I18wmwghexfm-qdAMiKasNGj4mipZxMfNLIX82gxzV74RRMewr9YOOFwz-4jmm5VQ-t3ZLOeMkGKgTu9CYsBjhIFpLOdKkgfZc3SocZx5toxkIWT9Eyy18c1WiJMug=s640>)   
Η υπηρεσία [~okeanos](<https://okeanos.grnet.gr/>) είναι υπηρεσία που καλείται Synnefo. Το [Synnefo](<http://www.synnefo.org/>) είναι λογισμικό ανοιχτού κώδικα cloud, που σχεδιάστηκε και αναπτύχθηκε από το ΕΔΕΤ. Χρησιμοποιεί το [Google Ganeti](<http://code.google.com/p/ganeti/>) και άλλο λογισμικό ανοιχτού κώδικα τρίτων. Είχε σχεδιαστεί ως IaaS για παροχή εικονικού server σε όλους τους φοιτητές, ώστε να βοηθήσει την εκπαιδευτική διαδικασία. Στην πορεία των χρόνων, αυτό άλλαξε. Λόγω της μεγάλης ζήτησης, η υπηρεσία περιορίστηκε σε [διαφορετικά projects](<https://accounts.okeanos.grnet.gr/ui/projects>) όπου φιλοξενούν διάφορες εικονικές μηχανές.  
  
Αν και οι περισσότεροι servers στο διαδίκτυο είναι βασισμένοι σε Linux, παρόλα αυτά, υπάρχουν και μερικά μηχανήματα με Windows. Για το λόγο αυτό οι φοιτητές πρέπει να γνωρίζουν την χρήση τους ώστε να μπορούν να προσφέρουν τις υπηρεσίες τους, σε περίπτωση που κληθούν να διαχειριστούν τέτοιους servers. Γι'αυτό και στον ~okeanos θα βρούμε και την επιλογή για δημιουργία εικονικού server με Windows.  
  
Όταν δημιουργηθεί, πρέπει να συνδεθεί ο χρήστης με κάποιον τρόπο. Η επιλογή που δίνει η υπηρεσία είναι ένα αρχείο τύπου rdp ([Remote Desktop Protocol](<https://en.wikipedia.org/wiki/Remote_Desktop_Protocol>), ΣΗΜΕΙΩΣΗ: χρήση **port 3389**). Σε Windows 10, με διπλό κλικ και ζητάει να εισάγετε το συνθηματικό (που σας υπέδειξε κατά τη δημιουργία ο ~okeanos). Εισάγοντάς το, μπορείτε να διαχειριστείτε το περιβάλλον. Επίσης είναι **γνωστή η IP** που θα έχει ο εικονικός διακομιστής windows και ο χρήστης που δημιουργείται από προεπιλογή, είναι ο **Administrator**.  

## Όμως τι γίνεται εάν έχετε Linux;

Υπάρχουν κάποιες λύσεις τόσο γραφικά όσο και μέσω τερματικού. 

### Τερματικό

Στο τερματικό χρησιμοποιήστε το πρόγραμμα [rdesktop](<http://www.rdesktop.org/>).  
  
**ΕΓΚΑΤΑΣΤΑΣΗ** Η εγκατάσταση, ανάλογα με τη διανομή που έχετε, γίνεται με τον παρακάτω τρόπο:  
# zypper install rdesktop [σε openSUSE]  
# pacman -S rdesktop [σε Arch Linux]  
# yum install rdesktop [σε Fedora]  
# dnf install rdesktop [σε Fedora]  
# apt install rdesktop [σε Debian/Ubuntu]   
Στη συνέχεια, το μόνο που έχετε να κάνετε είναι να δώστε την εντολή:  
rdesktop -g 1024x768 -u Administrator IP   
* -g 1024x768 είναι η ανάλυση που θέλετε να έχετε.  
* **Administrator** είναι ο προεπιλεγμένος χρήστης  
* Όπου IP θα βάλετε την IP που πήρατε από την σελίδα του ~okeanos.  
  
**ΣΗΜΕΙΩΣΗ:** Επειδή οι επιθέσεις γίνονται πάνω στον χρήστη με το όνομα Administrator, καλό θα είναι να δημιουργήσετε έναν χρήστη με άλλο όνομα και δικαιώματα administrator. Με αυτό τον τρόπο θα είναι λίγο δύσκολο να βρουν τον χρήστη. Επίσης μην ξεχνάτε να εισάγετε ένα δύσκολο συνθηματικό.  
  
![Εισαγωγή συνθηματικού](https://blogger.googleusercontent.com/img/a/AVvXsEiOWcQoUf2fr2mb_YIKylYGK6gPLV8UZVcVgpCWHI-JnlJjZHSJwwcroHDCMi8G70yL1nf4gqD85hV4gZ8uoX93Y25WSs0N6BCkbyrklhgBkYsxU-TgrNxDww0cOaQzU4GzW31gjQQtfz51OmRd7tWwjBw1_bIoGjbGPDwPneqHP-ddfQz9APtk2o4O7w) Αφού εισάγετε το συνθηματικό, θα ανοίξει η επιφάνεια εργασίας, όπου μπορείτε να δουλέψετε...  
![Απομακρυσμένη επιφάνεια εργασίας Windows](https://blogger.googleusercontent.com/img/a/AVvXsEhw1FoQmli8iRsV1RwgHqnhWohEkTd8W6KxdLf17WUCFdJlBthQX2yDOjjhYqDE8EbC6OfBR82_5zfedihhWn-yvJQKqw8nxVbkVz-uXqFZHvaudfRlPS6gQf17Hx0AYybUpBCtSpvTYHdImLjAci6qn8SadYkAAyo9623c5L4i90xajYWBSluF7eoUaw)

## Γραφικό

Εδώ θα δούμε 3 τρόπους.  
  

### Gnome Connections

Παλιά συνδεόμουν με SSH με το GNOME Boxes. Τώρα νομίζω το έχουν αλλάξει και έχουν φτιάξει το [GNOME Connections](<https://wiki.gnome.org/Apps/Connections>). Το τελευταίο έχει συνδέσεις με το RDP και VNC.  
  
**ΕΓΚΑΤΑΣΤΑΣΗ**  
  
Η εγκατάσταση, ανάλογα με τη διανομή που έχετε, γίνεται με τον παρακάτω τρόπο:  
# zypper in gnome-connections [σε openSUSE]  
# pacman -S gnome-connections [σε Arch Linux]   
**Flatpak**  
Για όλες τις διανομές.  
Αν δεν έχετε εγκατεστημένο το flatpak:  

```bash
flatpak remote-add --user --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
```
  
```bash
flatpak install org.gnome.Connections
```

**Χρήση**  
Από την υπηρεσία ~okeanos, έχουμε λάβει μια IP που ακούει το εικονικό μηχάνημα, ξέρουμε την πόρτα που ακούει, την _3389_ (αν και δεν θα χρειαστεί εδώ), ξέρουμε τον χρήστη που είναι ο **Administrator** καθώς και το συνθηματικό που μας έδωσε κατά την εγκατάσταση.  
  
Ανοίγουμε το GNOME Connections και εισάγουμε την IP με επιλεγμένο το RDP.  
![GNOME Connections νέα σύνδεση](https://blogger.googleusercontent.com/img/a/AVvXsEgmiFr5vKeo7O-ZNKE7f-MjIqR8CUWj0u3MY7-PGo6D9fX1U9YBmmWzAvt0h-GM95jHzMjNfHiujCewwxEGKIMt8sG9-6Soae5yqrgyT5i4yZJo51li_buQJX1Sry-FHJTCuNWvZQFxcBCIRCbFFwhAkTo17JwJ7vzo6jb9VshhY4VqPQHOPOnrtDtv2g) Στη συνέχεια θα ζητήσει να εισάγετε τον χρήστη (Administrator) και το συνθηματικό.  
![GNOME Connections εισαγωγή συνθηματικού](https://blogger.googleusercontent.com/img/a/AVvXsEjwMm7Z8LrIlFNCExQ6wNeQBxHKVJXH-A5GCikT9MdnGJmDPkK1lR-YdwQmBB7kSjhfm4UottB51NVo2iq23RFKkwi3iAbeP3SXAV6j3PFprdNSDd6vmoXv-H8cq3wog8_kNaCYwJAJWbs9QNZuJdtUlcb8o_Qcm0wMueKKL2f51iwVWRnHsBpMoghtUA) Αφού τα εισάγετε, περιμένετε να συνδεθεί.  
![GNOME Connections αναμονή για είσοδο στα Windows](https://blogger.googleusercontent.com/img/a/AVvXsEjIXp-4EUwVcUYJIurqLF47WA8lIqVN9w-x8LV8upnRFy2eMFoeKvhjTRXTvEiG7_kEUNd52_hQB5s5OpCYSC636mg9WlZrKTCyVrkWzCetSsygvMLa2NkTWx_IN1UQ4ABWsETfcGHGw_djC6vzUb4dr20CD8QC7IBqoEBmgg2emOiEMZfz6Ziijcl0bw) Και αφού εισέλθετε στα Windows, μπορείτε να χρησιμοποιήσετε κανονικά το σύστημα.  
![GNOME Connections επιφάνεια εργασίας Windows](https://blogger.googleusercontent.com/img/a/AVvXsEgmC0BVNPmEw2vapWFUPsmGQwfsDmntEQse4j4TBYcG6nvsVnQaIY0DGZtYHCrmys8wXCs0yBBQIdbR_Miaq-OAluwq7478DIZA7fYx9Z2yUNUqUmZ5vVZwW4MYbleQzsGgx7xMlE8sBh4O2Rr2TB_sMfKQt5NYMFllzWCvdwZyjpArA9SFu52IpoOIXg)

### Remmina

Το λογισμικό [Remmina](<https://remmina.org/>) χρησιμοποιείται για απομακρυσμένη σύνδεση, είτε με VNC, είτε με SSH αλλά και με RDP.   
  
**ΕΓΚΑΤΑΣΤΑΣΗ**  
  
Η εγκατάσταση, ανάλογα με τη διανομή που έχετε, γίνεται με τον παρακάτω τρόπο:  
# zypper in remmina remmina-plugin-rdp remmina-plugin-vnc remmina-plugin-www [σε openSUSE]  
# pacman -S remmina libvncserver freerdp [σε Arch Linux]   
**Flapak**  
Για όλες τις διανομές.  
Αν δεν έχετε εγκατεστημένο το flatpak:  

```bash
flatpak remote-add --user --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
```
  
# Για να έχετε τα codecs H.264 flatpak install org.freedesktop.Platform  

```bash
flatpak install org.freedesktop.Platform.openh264
flatpak install --user flathub org.remmina.Remmina
flatpak run --user org.remmina.Remmina
```

**Snap**  
Για διανομές Ubuntu based ή που χρησιμοποιούν snap.  
# sudo snap install remmina   
**Χρήση**  
Η υπηρεσία ~okeanos μας έχει δώσει ένα αρχείο .rdp. Πατώντας διπλό κλικ επάνω του, ανοίγει το πρόγραμμα Remmina. Θα χρειαστεί να εισάγουμε αρχικά το συνθηματικό (το έχουμε λάβει και αυτό κατά την δημιουργία).  
![Remmina: Προτροπή για συνθηματικό](https://blogger.googleusercontent.com/img/a/AVvXsEhxKxioOrCzPBeTw_PaxxruniO4ZK61fT1xZIVG9xVQ2fQBctGPWgTy2DmgWE7w2CnY3iXuHoM4zO3p1L3kj97kV1mh7NKmSOZXB3CDQdqq1jY641oDzut8XMtKDEn7sULxVLkflK1cJZTxONdKUyCLzZuxjlkwV9wR1ULy0UHdWxdUZl4Nfe26tQn31w) Αφού εισάγουμε το συνθηματικό, θα περιμένουμε να μπει.  
![Remmina: Συνδέθηκε στα windows](https://blogger.googleusercontent.com/img/a/AVvXsEhzN5y02zPyBNpbsR9FaUvh3ZmhHWJmfPrNRpM__cFl2rHfZnuxxoW4pU24m2fQyZPjqWIst-xtR0NtpyVetjzAnBfFjNhgXULXz0aiAuUtUh7kLVJFRQpu_haN48uy1rF6elU2hQf3A7Pg902EXXBNMXNOq07dMhx7RUGxo53utUt318q3qqBNrN370w) Δυστυχώς δεν βρήκα πως μπορώ να φτιάξω την ανάλυση (ο υπολογιστής μου δεν έχει και την καλύτερη κάρτα γραφικών). Πιθανό να μπορώ να το κάνω στις ρυθμίσεις του Remmina αλλιώς μπορώ να αλλάξω την ανάλυση από τα windows. Η εικόνα έχει ληφθεί από το πρόγραμμα Remmina.  
![Remmina: Απομακρυσμένη επιφάνεια εργασίας Windows](https://blogger.googleusercontent.com/img/a/AVvXsEh5TqjlYb0_VQhH3uGIO56ahzxy-rKV0PP9kLPfVhNoNI3gv3273TfGyuh00nRLys46nXcqB-BAFtcdWY5B2cRRDOtppCujqudsKjdnBAyfXAl0TDM4hQjcRHgKxnNejpPbcEUQYVMJ-gL7ytZ80M0Of47cyvtQ7SCggobe1HBhXdT_DELURSi0sF-_7w)   

### Vinagre

Το πρόγραμμα [Vinagre](<https://wiki.gnome.org/Apps/Vinagre>) είναι προεγκατεστημένο στο GNOME. Εδώ πρέπει να εισάγουμε τα στοιχεία για να συνδεθούμε. Πρέπει να εισάγουμε την IP που έχουμε λάβει από την υπηρεσία ~okeanos, τον Administrator.  
  
![Vinagre: Eισαγωγή στοιχείων σύνδεσης](https://blogger.googleusercontent.com/img/a/AVvXsEg27GUBF9gHRqL9sHuEA7Lk2UV0-nz7XFUdfeG91GAPNJEBqmQBWrB6C_2sjgB-j7wCguhdK3eo3Yb71_gKvnVghvMUqSYYbjnKHNYkFjRL5tjXXdTgI_EyUNMBfMw-w8zcCnkoSb3azJipVxRrknPqaPi1VtH1AiuA-sdpucIOSEfreTe5gK9S11kFJw) Με την σύνδεση, θα σταλεί το πιστοποιητικό το οποίο πρέπει να αποδεχτούμε.  
![Vinagre: αποδοχή πιστοποιητικού](https://blogger.googleusercontent.com/img/a/AVvXsEg6lajVKC9TaUMYGOg0UBjaEiesoIhZMbgYPENOFc2R0tsgkUK8qLYmVdKkEdwmeRwu85dhHzdrnPzxsUOlzl-GZq7tGbO7QsMupqW6Fmmp6lMvjJmpXTx3apTbiTR6KQKdYaKNfDS7RkTV9hd99DwHYykWPbWi185MFDxYfSSKt2zqjT0w6TAOFzosWw) Και τέλος θα μας ζητηθεί να εισάγουμε το συνθηματικό μας.  
![Vinagre: Εισαγωγή συνθηματικού](https://blogger.googleusercontent.com/img/a/AVvXsEiLNLMS5rBqO_Brgs0ThqZCSosdtHwpocvxbnADg8OdKHJIJ4MydCKdxmX3dcl313p4SsHJR9IeGbx2B5-zI_RDglD1o13-1W0-rBWz4O2et9JbN5XT40ifhphl8MZUubSWACzTXf7_sIFUKEgzT7XN9ENAl3KxFb8S9MvoSegjtFrsyidOk5eGdFl4Nw) Αν έχετε καταφέρει να συνδεθείτε με άλλο πρόγραμμα, αφήστε ένα μήνυμα για να συμπεριληφθεί και αυτό στο άρθρο ώστε να είναι πιο πλήρες.
