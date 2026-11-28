---
title: "[Arch Linux] Βασική εγκατάσταση"
date: 2012-06-09T20:34:00Z
lastmod: 2017-09-22T09:14:51.624Z
slug: "arch-linux"
aliases:
  - "/2012/05/arch-linux.html"
categories:
  - "arch linux"
  - "εγκατάσταση"
  - "Gnome"
featured_image: "https://upload.wikimedia.org/wikipedia/commons/7/74/Arch_Linux_logo.svg"
author: "Efstathios Iosifidis"
---

![](https://upload.wikimedia.org/wikipedia/commons/7/74/Arch_Linux_logo.svg)  
Πολλοί λένε ότι για εγκατάσταση του Arch Linux θα πρέπει να προετοιμαστείς κατάλληλα με χάπια, καφέ κλπ.  
Με το παρόν άρθρο θα δούμε ότι κάνουν λάθος. Δεν μπορούμε να πούμε ότι είναι το ίδιο εύκολο όσο πχ το openSUSE, αλλά ακολουθώντας 10 βηματάκια, είμαστε έτοιμοι με ότι νέο κυκλοφορεί.  
Πάμε λοιπόν.  
  
Καταρχήν, κατεβάστε το [Netinstall Image](<http://www.archlinux.org/download/>).  
  
1\. Αφού ξεκινήσετε τον υπολογιστή σας με το ISO, θα δείτε την εικόνα:  
  
![](https://www.dropbox.com/s/0sadhlw710kmjjt/1.jpg?raw=1)  
2\. Αφού εκκινήσει ο υπολογιστής, θα δείτε την παρακάτω εικόνα:  
  
![](https://www.dropbox.com/s/pb83rqwum9iucie/2.jpg?raw=1)

<!--more-->

  
Εδώ σας προτρέπει να εκτελέσετε την εντολή:  
  
**/arch/setup**  
  
3\. Και ξεκινάει η εγκατάσταση:  
  
![](https://www.dropbox.com/s/ghyljofy3bner3b/3.jpg?raw=1)  
4\. Τα τρία πρώτα βήματα είναι να επιλέξετε την πηγή (επιλέξτε ntua αφού είναι ενημερωμένο).  
  
![](https://www.dropbox.com/s/hn4rrl58s41d0qx/4.jpg?raw=1)  
![](https://www.dropbox.com/s/uafh9b75ghx2qhy/5.jpg?raw=1)  
![](https://www.dropbox.com/s/sxehqqh5eksa4lt/6.jpg?raw=1)  
![](https://www.dropbox.com/s/h5vsev0noqackjs/7.jpg?raw=1)  
Στη συνέχεια θα ενεργοποιήσετε το δίκτυο.  
  
![](https://www.dropbox.com/s/lwyeh863kbpofhx/8.jpg?raw=1)  
![](https://www.dropbox.com/s/gwok0g39cydypnt/9.jpg?raw=1)  
![](https://www.dropbox.com/s/0uhv062xpuj3hwg/10.jpg?raw=1)  
4\. Στο επόμενο βήμα θα επιλέξετε ποιον επεξεργαστή θέλετε να χρησιμοποιήσετε. Επιλέξτε το nano γιατί είναι εύκολο στον χειρισμό. Με Control+O, αποθηκεύετε και Control+X, τερματίζετε.  
  
![](https://www.dropbox.com/s/s6p7znvdbx4kh5q/11.jpg?raw=1)  
5\. Επιλέξτε την ζώνη ώρας και θέστε το ρολόι σωστά.  
  
![](https://www.dropbox.com/s/6qvb28tejwkwkoe/12.jpg?raw=1)  
6\. Το σημείο αυτό, ίσως να είναι το πιο δύσκολο. Πρέπει να επεξεργαστείτε τους σκληρούς δίσκους.  
  
![](https://www.dropbox.com/s/peasgoonymxepja/13.jpg?raw=1)  
Επιλέγουμε από το μενού Prepare Hard Drive.   
  
![](https://www.dropbox.com/s/u1jneojd13gwwyd/14.jpg?raw=1)  
Εδώ έχουμε δύο επιλογές την Auto-Prepare που τα κάνει όλα μόνη της αλλά θα μας καταστρέψει τυχόν υπάρχοντα partition και την Partition Hard Drives. Με την πρώτη επιλογή δημιουργούνται αυτόματα τα βασικά partitions από το σύστημα:  
  
* 32 MB ext2 /boot partition  
* 256 MB swap partition  
* 7.5 GB root partition  
* /home partition with the remaining space  
  
![](https://www.dropbox.com/s/kidnpjg4ee8fudf/15.jpg?raw=1)  
Με την δεύτερη επιλέγουμε τον δίσκο και οδηγούμαστε στο πρόγραμμα cfdisk. Δημιουργούμε τα partition που θα φιλοξενήσουν την διανομή μας (υποχρεωτικά το / swap αν δεν υπάρχει ήδη και /home ανάλογα με τις συνήθειες μας). Επιλέγουμε Quit και Done.   
  
Το / το ορίζουμε ως bootable.  
  
![](https://www.dropbox.com/s/0afwqfp4dyo2a2t/17.jpg?raw=1)  
![](https://www.dropbox.com/s/rr6gnozx1cz0vd0/18.jpg?raw=1)  
Από το μενού Filesystem Mountpoints θα επιλέξουμε κατά σειρά πρώτα το swap partition και στη συνέχεια το / partition του συστήματός μας. Εάν έχουμε επιλέξει να φορτώνουμε οποιοδήποτε άλλο partition στην ερώτηση Select any additional partitions to mount … επιλέγουμε το partition που θέλουμε, το file system που θα έχει και μετά ορίζουμε που θα το να κάνει mount. Προσοχή χρειάζεται για τα υπάρχοντα partitions που περιέχουν αρχεία να επιλέξουμε το σωστό file system και για την διατήρησή τους να μην κάνει format τον συγκεκριμένο τομέα. Επιλέγουμε OK και μετά Return to Main Menu.  
  
![](https://www.dropbox.com/s/hio724grc5ef4e5/19.jpg?raw=1)  
![](https://www.dropbox.com/s/45mbptj02qbjs5w/20.jpg?raw=1)  
![](https://www.dropbox.com/s/22mzgh0ivyloyl7/21.jpg?raw=1)  
Επειδή δεν έχουμε ορίσει σαν ξεχωριστό /boot μας ρωτάει. Δεν είναι απαραίτητο να είναι ξεχωριστό, εκτός εάν θέλετε να δημιουργήσετε δίσκο LVM. Πατήστε ignore.  
  
![](https://www.dropbox.com/s/bvl9m0oeeut3ut7/22.jpg?raw=1)  
Στο επόμενο σημείο διαλέξτε πακέτα. Επιλέξτε το base. Μετά βάζετε ότι άλλο θέλετε.  
  
![](https://www.dropbox.com/s/pprb2bbiee8c0fu/23.jpg?raw=1)  
![](https://www.dropbox.com/s/btzs9q2bouw6mgb/24.jpg?raw=1)  
![](https://www.dropbox.com/s/xevg69v83ja462y/25.jpg?raw=1)  
Δημιουργήθηκαν επιτυχώς οι κατατμήσεις.  
  
Επιλέγουμε και GRUB.  
  
![](https://www.dropbox.com/s/pggq6f2s52nisis/26.jpg?raw=1)  
7\. Στο σημείο αυτό θα πρέπει να εγκαταστήσουμε πακέτα. Έχουν επιλεγεί ήδη τα base. Αργότερα προσθέστε και άλλα.  
  
![](https://www.dropbox.com/s/hf6e03kjj0qmx5z/27.jpg?raw=1)  
8\. Εγκαταστήστε τα πακέτα.  
  
![](https://www.dropbox.com/s/0hklkzgrkgn28ty/29.jpg?raw=1)  
![](https://www.dropbox.com/s/2xcz5sy8qi78ikb/30.jpg?raw=1)  
![](https://www.dropbox.com/s/get714l79s2e607/31.jpg?raw=1)  
9\. Λίγη ακόμα δυσκολία ίσως βρείτε σε αυτό το σημείο, στο να ρυθμίσετε το σύστημα. Δεν είναι όμως ιδιαίτερα δύσκολο.  
  
![](https://www.dropbox.com/s/bx5q3xh3d2ztz84/32.jpg?raw=1)  
Από την λίστα των αρχείων που μας παρουσιάζει αρχικά επιλέγουμε το αρχείο _/etc/rc.conf_  
  
Βρίσκουμε τον τομέα **LOCALIZATION** εντοπίζουμε τις παρακάτω γραμμές και τις διορθώνουμε όπως παρακάτω :  
  
**HARDWARECLOCK="localtime"  
TIMEZONE="Europe/Athens"  
USECOLOR="yes"**  
  
Αν θέλουμε ελληνικα στο σύστημα αλλάζουμε και τις παρακάτω γραμμές :  
  
**LOCALE="el_GR.utf8"  
KEYMAP="gr"**  
  
Πατάμε _Ctrl + O_ & Enter και _Ctrl + X_.  
  
![](https://www.dropbox.com/s/6nqojo0wyf4k70y/33.jpg?raw=1)  
Στην συνέχεια επιλέγουμε το αρχείο **/etc/locale.gen**  
Εντοπίζουμε τα σημεία και αφαιρούμε τη δίεση (#) από τις παρακάτω γραμμές:  
  
**el_GR.UTF-8 UTF-8  
el_GR ISO-8859-7  
en_US.UTF-8 UTF-8  
en_US ISO-8859-1**  
  
Προσθέτουμε επίσης την παρακάτω γραμμή για να έχουμε το σύμβολο του ευρώ:  
  
**el_GR@euro ISO-8859-7**  
  
Πατάμε _Ctrl + O_ & Enter και _Ctrl + X_.  
  
![](https://www.dropbox.com/s/dretzwe8w5emti9/36.jpg?raw=1)  
Επιλέγουμε root-Password και δίνουμε τον κωδικό που επιθυμούμε να έχει ο super user root.  
  
![](https://www.dropbox.com/s/97b3bxlo4m2h7m8/37.jpg?raw=1)  
Επιλέγουμε Done και Return to Main Menu.  
  
![](https://www.dropbox.com/s/fix79c3sw5gpe7x/38.jpg?raw=1)  
10\. Τώρα θα εγκαταστήσουμε τον bootloader.  
  
![](https://www.dropbox.com/s/mygrb676c21kwwd/39.jpg?raw=1)  
Δεν χρειάζεται κάποια αλλαγή, εκτός και αν έχουμε και άλλο λειτουργικό στον υπολογιστή μας.  
  
![](https://www.dropbox.com/s/w3x270lfc5xu5nu/40.jpg?raw=1)  
Πατάμε Ctrl + O και Ctrl + X.  
  
![](https://www.dropbox.com/s/l9niac2n4reo32c/41.jpg?raw=1)  
Και εδώ πατάμε OK (εκτός αν χρειαστεί να το αλλάξουμε).  
  
![](https://www.dropbox.com/s/s4kx6qiayi2b1qu/42.jpg?raw=1)  
11\. Πατάμε Exit Install και μετά δίνουμε την εντολή reboot για επανεκκίνηση και αφαιρούμε το cd εγκατάστασης.  
  
![](https://www.dropbox.com/s/oc45z5lqn9ovd77/43.jpg?raw=1)  
![](https://www.dropbox.com/s/6oad95n2palaj3e/44.jpg?raw=1)  
Μέχρι τώρα εγκαταστάθηκε το βασικό σύστημα. Τώρα πρέπει να στήσουμε το γραφικό και τον χρήστη κλπ...
