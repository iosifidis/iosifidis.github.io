---
title: "Πώς μπορώ να δημιουργήσω δικά μου screenshots-capture video"
date: 2009-08-18T20:19:00Z
lastmod: 2012-09-10T19:41:16.694Z
slug: "screenshots-capture-video"
categories:
  - "multimedia"
featured_image: "/images/misc/thumbnails/eftixismenoi.jpg"
author: "Efstathios Iosifidis"
---

Πώς μπορώ να δημιουργήσω δικά μου screenshots/capture video  
  
ΓΙΑ ΤΕΡΜΑΤΙΚΟ:  
  
1\. Κατεβάζετε το πρόγραμμα Movie Thumbnailer από την διεύθυνση:  
<http://linux.softpedia.com/get/Multimedia/Video/Movie-Thumbnailer-Starl1te-42641.shtml> και το σώζετε σε ένα κατάλογο (το link για το πρόγραμμα είναι: <http://cli-apps.org/CONTENT/content-files/74676-shot.sh>. Το μετονομάζετε σε shot.sh (δεν είναι απαραίτητο να μετονομαστεί. Απλά για να μην γράφετε νούμερα).  
  
2\. Το Movie Thumbnailer εξαρτάται από τα προγράμματα MPlayer και ImageMagick. Για να τα εγκαταστήσετε σε debian (Ubuntu) γράψτε:  
  
```bash
sudo apt-get install mplayer imagemagick
```
  
3\. Μετατρέψτε σε εκτελέσιμο το αρχείο shot.sh με την εντολή:  
  
```bash
chmod +x shot.sh
```
  
4\. Μπορείτε να φτιάξετε το πολλαπλό screenshot με την εντολή:  
  
./shot.sh -n 20 -r 35% tainia.avi  
  
Όπου  
* -n - ο αριθμός των screenshots που θα παρθούν  
* -r - αλλάξτε το μέγεθος του αρχείου που θα δημιουργηθεί  
  
ΠΡΟΣΟΧΗ: Το αρχείο θα πρέπει να είναι στον ίδιο φάκελο με το shot.sh. Αλλοιώς πριν το όνομα της ταινίας μπορείτε να βάλετε την διαδρομή που βρίσκεται η ταινία. Επίσης εγώ το δούλεψα με όνομα ταινίας χωρίς κενά.  
  
Για περισσότερες πληροφορίες μπορείτε να γράψετε:  
  
./shot.sh -h  
  
ΣΗΜΕΙΩΣΗ:  
Μερικές φορές το πρόγραμμα λέει ότι είναι χαλασμένη η ταινία και να δώσετε μια εντολή για να διορθωθεί. Η εντολή που δίνετε είναι:  
  
mencoder -ovc copy -oac copy -forceidx -o onoma_tainias_pou_grafetai.avi onoma_tainias_pigis.avi  
  
Προσοχή το extention της ταινίας πρέπει να είναι το ίδιο.  
  
ΠΑΡΑΔΕΙΓΜΑ:  
![Movie Thumbnailer](/images/misc/thumbnails/eftixismenoi.jpg)  
  
***********************************************************************************************************  
  
ΓΙΑ ΓΡΑΦΙΚΟ ΠΕΡΙΒΑΛΛΟΝ:  
  
1\. Κατεβάστε το πρόγραμμα GframeCatcher από την διεύθυνση <http://www.gnomefiles.org/app.php/GFrameCatcher>  
Υπάρχουν 2 αρχεία. Για τους χρήστες debian (Ubuntu) κατεβάστε και εγκαταστήστε το αρχείο <http://download.berlios.de/gframecatcher/gframecatcher_1.2-1_all.deb>.  
  
2\. Όταν το εγκαταστήσετε, θα βρείτε τον εκκινητή του στο Εφαρμογές>Ήχος και βίντεο>GframeCatcher. Ανοίξτε το.  
  
3\. Πατήστε το εικονίδιο ΑΝΟΙΓΜΑ και βρείτε την ταινία που θέλετε να φτιάξετε screenshots.  
  
4\. Μόλις την εισάγει, πατήστε Extract>Extract to file και σώστε την με το όνομα που θέλετε.  
  
ΠΑΡΑΔΕΙΓΜΑ  
![GframeCatcher](/images/misc/thumbnails/gframe.jpg)
