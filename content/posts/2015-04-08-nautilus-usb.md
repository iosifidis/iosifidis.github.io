---
title: "Αλλαγή προεπιλεγμένου προγράμματος σε Nautilus μετά την προσάρτηση ενός USB"
date: 2015-04-08T07:36:00.001Z
lastmod: 2015-04-08T07:36:43.740Z
slug: "nautilus-usb"
categories:
  - "opensuse-gr"
  - "Gnome"
  - "GNOME 3.16 nautilus"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/opensuse/gnome3/disk_analyzer.jpg"
author: "Efstathios Iosifidis"
---

Μετά την αναβάθμιση σε GNOME 3.16, αντιμετώπιζα πρόβλημα κατά την προσάρτηση ενός USB. Το πρόγραμμα που άνοιγε ήταν το **disk usage analyzer**.  
  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/gnome3/disk_analyzer.jpg)  
Πως θα μπορούσατε να το διορθώσετε να ανοίγει με Nautilus; Εύκολα...  
  
Ανοίξτε το αρχείο:  
  
nano ~/.local/share/applications/mimeapps.list  
και προσθέστε (ή διορθώστε) το εξής:  
  
[Default Applications]  
inode/directory=org.gnome.Nautilus.desktop  
Πηγή  
[Primer bug de Gnome 3.14 ](<http://blog.valhue.es/entradas/2014/10/20/primer-bug-de-gnome_3.14/#.VSRQCFlnHIh>)
