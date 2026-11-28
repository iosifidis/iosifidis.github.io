---
title: "Triple boot. Έχασα το Grub. Πως το επαναφέρω."
date: 2010-06-29T12:31:00Z
lastmod: 2013-12-30T11:24:47.081Z
slug: "triple-boot-grub"
categories:
  - "grub"
  - "triple boot"
  - "pclinuxos"
featured_image: "/images/000webhost/pclinuxos2010/grub/1.png"
author: "Efstathios Iosifidis"
---

Πρόσφατα, έβαλα στο λαπτοπ 3 λειτουργικά.  
Είχε εγκατεστημένο Windows 7. Έβαλα σε ενα διαμέρισμα πρώτα το PCLinuxOS 2010 και μετά έβαλα το Fedora 13.  
Σαν Grub είχε το Fedora και αναγνώρισε μόνο Fedora και Windows. Πρόσθεσα PCLinuxOS αλλά έβγαζε το μήνυμα:  
  
Error 13: Invalid or unsupported executable format  
  
Αυτό που έκανα ήταν:  
  
1\. Άνοιξα τον υπολογιστή με ενα LiveCD του PCLinuxOS.  
2\. Στο Συστημα>Διαχείριση Συστήματος υπάρχει ενα εργαλείο που λέγεται επαναφορά MBR (Restore MBR). Πατώντας αυτό, θα σας ζητήσει να βάλετε τον κωδικό του root (ο κωδικός είναι root).  
3\. Στην οθόνη που εμφανίζεται, πατήστε OK.  
  
![](/images/000webhost/pclinuxos2010/grub/1.png)  
  
4\. Στην επόμενη οθόνη, βρίσκει ότι έχετε και άλλα συστήματα εγκατεστημένα, πατήστε Yes.  
  
![](/images/000webhost/pclinuxos2010/grub/2.png)  
  
5\. Στην οθόνη αυτή, μας εμφανίζει το grub στο οποίο μπορούμε να επέμβουμε αν θέλουμε.  
  
![](/images/000webhost/pclinuxos2010/grub/3.png)  
  
Πιθανό να μην σας αναγνωρίσει τα windows. Για καλό και για κακό, προσθέστε μια γραμμή:  
title Windows  
rootnoverify (hd0,0)  
chainloader +1  
  
  
Όπου hd0,0 είναι ο δίσκος που είναι εγκατεστημένα τα windows. Μπορεί να διαφέρει στο δικό σας.  
  
Σώστε το και κλείστε το.  
  
6\. Στο τέλος πατήστε Yes.  
  
![](/images/000webhost/pclinuxos2010/grub/4.png)  
  
Επανεκκινήστε και είστε έτοιμοι.
