---
title: "[Sabayon] Επαναφορά Grub"
date: 2012-03-24T20:33:00Z
lastmod: 2012-09-10T20:33:58.555Z
slug: "sabayon-grub"
categories:
  - "grub"
  - "sabayon"
  - "επαναφορά"
featured_image: "https://static.sabayon.org/logo/sabayon-wiki-logo.png"
author: "Efstathios Iosifidis"
---

![Sabayon](https://static.sabayon.org/logo/sabayon-wiki-logo.png)  
  
Μερικές φορές τυχαίνει να σπάει το Grub. Εμένα μου έτυχε να βάλω την openSUSE με την εγκατάσταση του Sabayon. Το αναγνώρισα κανονικά αλλά όταν προσπάθησα να μπω στο Sabayon έβγαζε κάτι που δεν κατάλαβα.  
Προσπάθησα λοιπόν να κάνω επαναφορά του Grub. Πολύ απλή διαδικασία τελικά.  
  
1\. Εκκινήστε τον υπολογιστή με ένα LiveMedia (cd-usb) του Sabayon.  
  
2\. Ανοίξτε τερματικό και δώστε τις εντολές (ως υπερχρήστης).  
  
`# mkdir -p /mnt/sabayon/  
# mount /dev/sda1 /mnt/sabayon/boot  
# grub2-install --root-directory=/mnt/sabayon /dev/sda`  
  
Όπου /dev/sda1 είναι το partition όπου έχετε εγκατεστημένο το root.  
  
ΠΗΓΗ  
[HOWTO: Restore Grub2](<http://wiki.sabayon.org/index.php?title=HOWTO:_Restore_Grub2>)
