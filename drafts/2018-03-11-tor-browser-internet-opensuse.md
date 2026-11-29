---
title: "Εγκαταστήστε τον Tor Browser για περιήγηση στο Internet σε openSUSE Leap/Tumbleweed"
date: 2018-03-11T09:02:00Z
lastmod: 2018-03-11T09:02:56.031Z
draft: true
slug: "tor-browser-internet-opensuse"
featured_image: "https://www.dropbox.com/s/31608hwtdwselje/opensuse.png?raw=1"
author: "Efstathios Iosifidis"
---

![openSUSE](https://www.dropbox.com/s/31608hwtdwselje/opensuse.png?raw=1)  
Με την default εγκατάσταση του openSUSE (αλλά και σχεδόν όλων των διανομών), έχουμε εγκατεστημένο το Firefox στον υπολογιστή μας. Γιατί να εγκαταστήσουμε και άλλον browser; Η λογική λέει αν θέλετε να κάνετε συναλλαγές με τράπεζες ή άλλα ιδρύματα, χρησιμοποιήστε ένα browser που δεν χρησιμοποιείτε καθημερινά. Για όλες τις άλλες δουλειές, χρησιμοποιήστε τον default.  
  
Το λογισμικό του έργου Tor σας προστατεύει από την προβολή της σύνδεσής σας σε τρίτους. Δεν βλέπουν ποιες ιστοσελίδες επισκεφθήκατε, από ποια IP και ποια φυσική τοποθεσία και σας επιτρέπει να εισέρχεστε σε ιστοσελίδες που είναι μπλοκαρισμένες.  
  
Ο Tor Browser σας επιτρέπει να χρησιμοποιήσετε το δίκτυο Tor σε Microsoft Windows, Apple MacOS, ή διανομή GNU/Linux χωρίς να χρειάζεται να εγκαταστήσετε κάποιο άλλο λογισμικό. Μπορεί να εκτελεστεί από USB flash drive, και έρχεται προρυθμισμένο ώστε να προστατέψει την ανωνυμία σας και είναι portable.  
  

### 1 Εγκαταστήστε το torbrowser-launcher

  
Εγκαταστήστε το πακέτο torbrowser-launcher  
  
```bash
sudo zypper -n in torbrowser-launcher
```
  
Εάν εκτελέσετε το Tor Browser Launcher θα σας βγάλει το σφάλμα "[SIGNATURE VERIFICATION FAILED](<https://github.com/micahflee/torbrowser-launcher/issues/263>)". Θα πρέπει να εισάγετε χειροκίνητα το κλειδί GPG για να αποφύγετε αυτό το σφάλμα. Αυτό το σφάλμα ίσως διορθωθεί στον τελευταίο Tor Browser Launcher. When wget is failed, please change VERSION.  
> mkdir -p ~/.local/share/torbrowser/gnupg_homedir  
> chmod 700 ~/.local/share/torbrowser/gnupg_homedir  
> VERSION=7.0.5  
> URL=https://dist.torproject.org/torbrowser/${VERSION}  
> wget -q ${URL}/tor-browser-linux64-${VERSION}_en-US.tar.xz  
> wget -q ${URL}/tor-browser-linux64-${VERSION}_en-US.tar.xz.asc  
> id=$(LANG=C gpg --homedir ~/.local/share/torbrowser/gnupg_homedir \  
\--keyserver pool.sks-keyservers.net \  
\--verify tor-browser-linux64-${VERSION}_en-US.tar.xz.asc 2>&1 | \  
grep ID | \  
sed -e 's/.* ID //g')  
> gpg --homedir ~/.local/share/torbrowser/gnupg_homedir \  
\--keyserver pool.sks-keyservers.net \  
\--recv-key "${id}"  
> rm -f tor-browser-linux64-${VERSION}_en-US.tar.xz \  
tor-browser-linux64-${VERSION}_en-US.tar.xz.asc  
2 Run torbrowser-launcher  
Run torbrowser-launcher.  
> torbrowser-launcher  
Tor Browser installation will be started at the first boot. After installation, network setting is displayed. Pressing connect runs Tor Browser.
