---
title: "Σύνδεση Raspberry Pi από HDMI σε VGA (στην οθόνη του υπολογιστή μου)"
date: 2013-01-16T10:34:00Z
lastmod: 2013-02-07T01:05:15.067Z
slug: "raspberry-pi-hdmi-vga"
categories:
  - "hdmi"
  - "raspberry"
  - "vga"
  - "convert"
  - "raspberry pi"
featured_image: "/images/raspberry-pi/raspberry/hdmi2vga/hdmi2vga.jpg"
author: "Efstathios Iosifidis"
---

Το ρητό όσο ζεις, μαθαίνεις; Ισχύει 100%. Μέχρι τώρα λοιπόν, για να έχω εικόνα από το Raspberry Pi, χρησιμοποιούσα το RCA σε είσοδο SCART στην παλιά μου τηλεόραση. Μετά από αρκετό ψάξιμο, είδα ότι μπορεί να συνδεθεί το HDMI σε VGA. Πως έγινε αυτό;  
  
Καταρχήν είχα αγοράσει ένα καλώδιο (σε μαύρο χρώμα):  
![](/images/raspberry-pi/raspberry/hdmi2vga/hdmi2vga.jpg)   
  
Δοκίμαζα, δοκίμαζα αλλά τίποτα. Δεν έδινε σήμα. Είχα απελπιστεί. Άλλα πόσα χρήματα χαμένα.  

<!--more-->

Άρχισα να ψάχνω την σύνδεση HDMI σε DVI. Δεν θυμάμαι ακριβώς τι διάβασα, πάντως μου έκατσε στο μυαλό ότι είναι ευκολότερη αυτή η σύνδεση λόγω ψηφιακών-αναλογικών σημάτων. Ψάχνοντάς το λοιπόν, πέφτω στην διεύθυνση [RPiconfig](<http://elinux.org/RPi_config.txt>) όπου μέσες άκρες λέει ότι αν θέλεις να συνδέσεις σε HDMI αλλά και σε VGA το Raspberry Pi, πρέπει να κάνεις κάποιες αλλαγές που θα βρεις στο αρχείο **/boot/config.txt**. Αυτές οι αλλαγές πρέπει να γίνουν από το Linux.  
  
Συγκεκριμένα έπρεπε να προσθέσω τις παρακάτω παραμέτρους:  
hdmi_group=1 hdmi_mode=1   
  
Στην περίπτωσή μου, δοκίμασα στην κάρτα SD με την διανομή [Bodhi Linux](<http://www.bodhilinux.com/downloads_mobile.php>). Προσάρτησα το partition με το αρχείο config.txt και για καλή μου τύχη, ήταν έτοιμο. Απλά έλεγε να βγάλω το # για να εκκινήσει με την χρήση αυτών των παραμέτρων.  
  
![](/images/raspberry-pi/raspberry/hdmi2vga/hdmi2vga.png)   
  
Χρησιμοποίησα τις τιμές 1 και 1 (όπως παρακάτω):  
hdmi_group=1 hdmi_mode=1   
  
Εκκίνησα το Raspberry Pi και είδα την εικόνα:  
  
![](/images/raspberry-pi/raspberry/hdmi2vga/vgabodhi.jpg)   
  
Τα γραφικά φαίνονται χάλια βέβαια. Αλλά θα συνεχίσω να παίζω ώστε να βρω την κατάλληλη ανάλυση για την οθόνη μου.
