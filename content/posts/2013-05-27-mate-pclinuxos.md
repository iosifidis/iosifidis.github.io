---
title: "Εγκατάσταση MATE στο PCLinuxOS"
date: 2013-05-27T19:38:00Z
lastmod: 2013-12-30T11:24:46.131Z
slug: "mate-pclinuxos"
categories:
  - "pclinuxos"
  - "MATE"
  - "livecd"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/pclos/logos/pclos_c.jpg"
author: "Efstathios Iosifidis"
---

![PCLinuxOS.gr](https://dl.dropboxusercontent.com/u/20413076/pclos/logos/pclos_c.jpg)  
  
Όπως πιθανό να γνωρίζετε, το PCLinuxOS είναι μια διανομή που συντηρεί το KDE περισσότερο από όλα τα άλλα γραφικά περιβάλλοντα. Αν και υπάρχει σελίδα αφιερωμένη στο GNOME (λέγεται [Linux Gator](<http://linuxgator.org/>)), δείχνει να έχει μείνει πίσω. Εδώ και αρκετό καιρό δοκιμάζεται το GNOME 3 ενώ ακόμα χρησιμοποιείται το GNOME 2.32. Μπορείτε να κατεβάσετε το [GNOME ZEN Mini](<http://ge.tt/93lE3L8?c>) ώστε να δοκιμάσετε το GNOME, αλλά όπως μπορείτε να δείτε, είναι πάνω από ένα χρόνο παλιό (Ιανουάριος 2012). Έτσι εάν θέλετε να κατεβάσετε και να εγκαταστήσετε το GNOME, πρέπει να αλλάξετε και τα [αποθετήρια όπως περιγράψαμε](<http://www.pclinuxos.gr/2013/05/blog-post.html>). Από την άλλη, υπάρχει το MATE στο οποίο υπάρχουν πολλές διορθώσεις αλλά και νέα χαρακτηριστικά. Οπότε συνίσταται να το εγκαταστήσετε και να το δοκιμάσετε.  
  
Εάν δεν έχετε εγκατεστημένο το PCLinuxOS, μπορείτε να κατεβάσετε την έκδοση GNOME ή να κατεβάσετε κάποια έκδοση MINI από την ιστοσελίδα <http://www.pclinuxos.com> (πχ το LXDE, να το κατεβάσετε από ένα [Φιλανδικό διακομιστή](<http://pclinuxos.fi/pub/isos/>)).  
  
Μετά που θα κάνετε όλες τις αναβαθμίσεις, προσθέστε το αποθετήριο:  
  
rpm http://repo.pclinuxos.su/rulinuxos/apt/ etc/i586 mate   
  
Πως θα το κάνετε αυτό; Ο πιο εύκολος τρόπος είναι να ανοίξετε το **Synaptic** και να το προσθέσετε εκεί, όπως δείχνει η εικόνα:  
  
![Προσθήκη αποθετηρίου](https://dl.dropboxusercontent.com/u/20413076/pclos/mate/pclos_repo_MATE.jpg)  
  
Επαναφορτώστε όλα τα αποθετήρια και αναζητήστε για **mate** (ή **task-mate**). Σημειώστε το για εγκατάσταση και πατήστε το πλήκτρο εφαρμογή. Μετά την εγκατάσταση, αποσυνδεθείτε και κατά την επανασύνδεση επιλέξτε ως συνεδρία σας το MATE. Από εδώ και πέρα θα βλέπετε την εικόνα:  
  
![PCLinuxOS MATE](https://dl.dropboxusercontent.com/u/20413076/pclos/mate/MATE-mini.jpg)  
  
**Εναλλακτικά:**  
Υπάρχουν και πακέτα rpm που μπορείτε να εγκαταστήσετε:  
  
1\. <http://repo.pclinuxos.su/rulinuxos/apt/etc/i586/RPMS.mate/task-mate-minimal-1.4.0-2pclos2013.noarch.rpm>  
  
2\. <http://repo.pclinuxos.su/rulinuxos/apt/etc/i586/RPMS.mate/task-mate-1.4.0-2pclos2013.noarch.rpm>  
  
Επίσης μπορείτε να κατεβάσετε και το [ISO](<http://repo.pclinuxos.su/rulinuxos/live-cd/pclinuxos-mate-2013.04-rus-office.iso>).  
  
Υπάρχει και το MATE Mini 201305, το οποίο περιέχει μόνο τα βασικά. Εγκαθιστάτε ότι νομίζετε ότι θα σας χρειαστεί.   
  
Κατεβάστε το [**Live ISO**](<http://goo.gl/M6MTv>)  
  
Οι κωδικοί που θα σας χρειαστούν είναι:  
  
Username: **guest**  
Password: **guest**  
  
Username: **root**  
Password: **root**  
  
Αν θέλετε, μπορείτε να αφήσετε κάποιο σχόλιο για βελτίωση του συγκεκριμένου ISO.  
![PCLinuxOS Splash MATE](https://dl.dropboxusercontent.com/u/20413076/pclos/mate/splash.jpg)  
  
![PCLinuxOS MATE Login Screen](https://dl.dropboxusercontent.com/u/20413076/pclos/mate/login.jpg)  
  
![PCLinuxOS MATE htop](https://dl.dropboxusercontent.com/u/20413076/pclos/mate/htop.jpg)  
  
Πηγή:  
[MATE-desktop для PCLinuxOS](<http://pclinuxos.su/index.php/novosti/203-mate-desktop-dlya-pclinuxos>)
