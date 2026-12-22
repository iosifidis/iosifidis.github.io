---
title: "Απενεργοποίηση ήχου κάμερας κατά την λήψη screenshot"
date: 2021-09-07T09:03:00.004Z
lastmod: 2021-09-07T09:03:44.141Z
slug: "apenergopoiisi-ixou-kameras-screenshot"
aliases:
  - "/2021/08/apenergopoiisi-ixou-kameras-screenshot.html"
  - "/apenergopoiisi-ixou-kameras-screenshot/"
categories:
  - "Ubuntu"
  - "Arch Linux"
  - "openSUSE"
  - "κάμερα"
  - "απενεργοποίηση"
  - "ήχος"
  - "στιγμιότυπο οθόνης"
  - "opensuse-gr"
  - "Linux Mint"
  - "prtscr"
featured_image: "/images/opensuse/camera.png"
author: "Efstathios Iosifidis"
---

![Camera](/images/opensuse/camera.png)

# ΠΡΟΒΛΗΜΑ

Σε συνέχεια του άρθρου [Ένωση πολλών εικόνων σε ένα .pdf](</2021/02/enosi-eikonon-se-pdf.html>), θα δουμε πως μπορούμε να απενεργοποιήσουμε τον ήχο κάμερας που κάνει ο υπολογιστής με το πάτημα του πλήκτρου **PrtScr**. Αν δεν βγάζετε πολλά στιγμιότυπα οθόνης, δεν θα σας πειράζει, αλλά αν τυχόν βγάζετε συχνά, θα δείτε ότι είναι ενοχλητικό.  
  

# ΛΥΣΗ

Όσο και να έψαξα κάποια ρύθμιση, δεν βρήκα κάτι. Η λύση δόθηκε με την «διαγραφή» του ήχου και αντικατάστασή του με ένα κενό ήχο. Πως γίνεται αυτό;  
  
Για αρχή μετονομάστε τον ήχο για να το έχετε σε περίπτωση που θέλετε να τον επαναφέρετε. Αυτό γίνεται με την εντολή (μία γραμμή):  

```bash
sudo mv /usr/share/sounds/freedesktop/stereo/camera-shutter.oga /usr/share/sounds/freedesktop/stereo/camera-shutter-backup.oga
```

Αντικαταστήστε το με ένα κενό ήχο (μία γραμμή).  

```bash
sudo ffmpeg -f lavfi -i anullsrc -t 0.5 -c:a libvorbis /usr/share/sounds/freedesktop/stereo/camera-shutter.oga
```

Σε περίπτωση που θέλετε να επαναφέρετε τον ήχο της κάμερας, απλά δώστε την εντολή (μία γραμμή):  

```bash
sudo mv /usr/share/sounds/freedesktop/stereo/camera-shutter-backup.oga /usr/share/sounds/freedesktop/stereo/camera-shutter.oga
```

Αν έχετε βρει κάποιον άλλο τρόπο, αφήστε τον στα σχόλια.
