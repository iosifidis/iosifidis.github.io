---
title: "Επαναφορά ρυθμίσεων-ROM στο Alcatel One Touch Firefox OS"
date: 2015-11-29T14:03:00Z
lastmod: 2017-09-20T08:25:48.727Z
slug: "alcatel-one-touch-firefox-os"
categories:
  - "αναβάθμιση"
  - "restore"
  - "mexmod"
  - "mozilla"
  - "firefox os"
  - "hamachi"
  - "flash"
featured_image: "https://www.dropbox.com/s/2savd2sdrnfhrq9/onetouch-fire.jpg?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/2savd2sdrnfhrq9/onetouch-fire.jpg?raw=1)  
Έχω γράψει πως να αλλάζετε την [ROM στο Alcatel One Touch Firefox OS](</2015/02/firefox-os-roms-alcatel-one-touch-fire.html>).  
  
Πρόσφατα, ήθελα να επαναφέρω στις εργοστασιακές ρυθμίσεις το τηλέφωνο. Προσπάθησα να το κάνω μέσα από το τηλέφωνο. Είχα εγκατεστημένη την έκδοση 3. Έκανε επανεκκίνηση και κόλλησε στην splash screen. Ξεκίνησα το ψάξιμο λοιπόν.  
  
  
![](https://www.dropbox.com/s/zsja9lq3an890dr/alcatel_one_touch_fire_4012.jpg?raw=1)  
  
**1\. Hard Reset σε CMW Recovery Menu**  
  
Πατήστε το κουμπί της αύξησης της έντασης (+) και μετά το κουμπί του ρεύματος.  
  
Εκεί προσπάθησα να κάνω επαναφορά στις εργοστασιακές ρυθμίσεις, έσβησα cache αλλά με την επανεκκίνηση, κόλλησε στο ίδιο σημείο.  
  
**ΠΡΟΣΟΧΗ:** Μπήκα ξανά στο ίδιο και κατάφερα να κάνω format το /system. ΜΗΝ το κάνετε. Κολλούσε σε προηγούμενο σημείο, στο λογότυπο της alcatel. Δεν είχε καν σύστημα να ξεκινήσει.  
  
**2\. Κατάσταση Fastboot**  
  
Πατήστε το κουμπί της μείωσης της έντασης (-) και μετά το κουμπί του ρεύματος.  
Θα ανοίξει η οθόνη με το λογότυπο της alcatel. Στο σημείο αυτό, συνδέστε τον υπολογιστή σας στο τηλέφωνο.  
  
Κατεβάστε μια [ROM για το Alcatel One Touch Firefox OS](</2015/02/firefox-os-roms-alcatel-one-touch-fire.html>) και αποσυμπιέστε την. Στη συνέχεια ανοίξτε τερματικό στον κατάλογο αυτό.  
  
Ως sudo δώστε τις εντολές  
  
#Για να δείτε αν αναγνωρίζει την συσκευή. Αν σας βγάλει αποτέλεσμα, τότε συνεχίστε.  
./fastboot devices   
  
./fastboot flash boot boot.img  
./fastboot flash userdata userdata.img  
./fastboot flash system system.img  
./fastboot erase cache  
./fastboot reboot  
Στην περίπτωσή μου, έδωσα πρώτα την εντολή **./fastboot flash system system.img** , επειδή είχα κάνει format τον κατάλογο /system. Στην συνέχεια το έκανα όλο από την αρχή. Για να κάνετε το παραπάνω, σιγουρευτείτε ότι έχετε τα αρχεία _boot.img, userdata.img, system.img_.  
  
Μετά την επανεκκίνηση, το σύστημα επανήλθε. Στην περίπτωσή μου αργούσε λίγο αλλά νομίζω είναι η ROM που επέλεξα.
