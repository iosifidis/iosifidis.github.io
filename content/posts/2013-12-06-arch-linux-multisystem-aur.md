---
title: "[Arch Linux] Διόρθωση εγκατάστασης Multisystem από το AUR"
date: 2013-12-06T08:39:00Z
lastmod: 2014-01-05T16:00:12.559Z
slug: "arch-linux-multisystem-aur"
categories:
  - "multisystem"
  - "arch linux"
  - "liveusb"
  - "AUR"
featured_image: "http://liveusb.info/dotclear/themes/noviny/img/top-bg.jpg"
author: "Efstathios Iosifidis"
---

![](http://liveusb.info/dotclear/themes/noviny/img/top-bg.jpg)  
Το [Multisytem](<http://liveusb.info/dotclear/index.php>) είναι ένα πρόγραμμα με το οποίο μπορείτε να δημιουργήσετε ένα LiveUSB με πολλές (και διαφορετικές) διανομές. Γιατί να το κάνετε αυτό; Εάν έχετε ένα USB με μέγεθος 4GB, δεν θα θέλατε να "αχρηστεύσετε" 4GB για διανομή μεγέθους έως 1GB.  
  
Ο λόγος που γράφω το παρόν post είναι διότι πρόσφατα έκανα εγκατάσταση Arch Linux και στην προσπάθειά μου να εγκαταστήσω το Multisystem, μου επέστρεφε σφάλμα MD5sum. Έκανα μια αναζήτηση στο Internet για λύση. Αναφέρει την λύση της αλλαγής του MD5sum στην ιστοσελίδα του [AUR](<https://aur.archlinux.org/packages/multisystem/?setlang=de>). Δοκίμασα να αλλάξω το MD5sum στο PKGBUILD με αυτά που ανέφερε αλλά δεν εγκαταστάθηκε.  
  
Επόμενη κίνηση ήταν να κατεβάσω το αρχείο **multisystem.tar.bz2** από την διεύθυνση <http://liveusb.info/multisystem/multisystem.tar.bz2>. Αφού το κατέβασα, έδωσα την εντολή:  
md5sum multisystem.tar.bz2   
  
Και μου επέστρεψε το αποτέλεσμα:  
a29a6cd3ef2d4dba4674dd63699ba51d   
  
Οπότε αυτό το έβαλα στο PKGBUILD και τελικά έγινε η εγκατάσταση.
