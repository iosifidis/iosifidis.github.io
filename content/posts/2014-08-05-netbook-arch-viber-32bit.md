---
title: "Αλλαγή δίσκου στο netbook με προεγκατεστημένο Arch και εγκατάσταση Viber σε 32bit"
date: 2014-08-05T17:05:00.002Z
lastmod: 2019-11-04T21:31:56.965Z
slug: "netbook-arch-viber-32bit"
categories:
  - "Arch Linux"
  - "viber"
  - "Broadcom"
  - "ssd"
featured_image: "/images/arch/Archlinux-logo.png"
author: "Efstathios Iosifidis"
---

![Arch Linux Logo](/images/arch/Archlinux-logo.png)  
Έχω ένα netbook HP 210-1100 στο οποίο ήθελα να αλλάξω τον δίσκο του από απλό μηχανικό σε έναν SSD που είχα. Στον SSD είχα εγκατεστημένο Arch 32bit. Οι διαφορές με το προηγούμενο σύστημα ήταν:  
  
1\. Διπύρηνο - Atom  
2\. 4GB μνήμη - 2GB μνήμη  
3\. AMD κάρτα γραφικών - Intel κάρτα γραφικών  
4\. Intel ασύρματη κάρτα - Broadcom ασύρματη κάρτα (Broadcom Corporation BCM4313 [14e4:4727])  
  
Όταν το άνοιξα, άνοιξε κανονικά (ίσως άργησε λιγουλάκι). Κάνω αναβάθμιση και έτοιμο. Μισό...  
  
Αν και δούλευε καμπάνα, κατά την έναρξη μου έβγαζε το παρακάτω μήνυμα:  
  
Support for cores revisions 0x17 and 0x18 disabled by module param allhwsupport=0. Try b43.allhwsupport=1  
  
Μετά από ψάξιμο (όχι στο [wiki](<https://wiki.archlinux.org/index.php/Kernel_modules#Setting_module_options>)), έκανα το εξής:  
  
nano /etc/modprobe.d/local-b43.conf  
  
πρόσθεσα το κείμενο  
  
# Activate experimental support for some hardware revisions  
options b43 allhwsupport=1  
  
και μετά έδωσα τις εντολές  
  
rmmod b43  
modprobe b43  
  
Το οποίο όμως δεν μου πέτυχε. Έβγαζε άλλο μήνυμα (περιείχε το **b43-phy0 ERROR: FOUND UNSUPPORTED PHY**)  
  
Tην λύση την βρήκα στο [forum](<https://bbs.archlinux.org/viewtopic.php?id=112766>).  
  
Αν και στο [post](<https://bbs.archlinux.org/viewtopic.php?pid=886464#p886464>) έλεγε να απεγκαταστήσω τον driver, εγώ δεν τον είχα εγκατεστημένο καν. Οπότε τον εγκατέστησα:  
  
```bash
yaourt -S broadcom-wl
```
  
Κάνω επανεκκίνηση και εξαφανίστηκαν τα μηνύματα.  
Σε όλη αυτή την περιπλάνηση, το ασύρματο δούλευε κανονικά.  
  
Επόμενη κίνηση που ήθελα να κάνω ήταν να εγκαταστήσω το viber. Υπάρχει στο AUR.  
  
```bash
yaourt -S viber
```
  
μου βγάζει σφάλμα όμως. Υπάρχει μόνο για συστήματα 64bit.  
  
Αυτό που έκανα είναι:  
  
1\. Εγκατάσταση του wine.  
  
```bash
pacman -S wine
```
  
2\. Κατέβασα το viber για windows.  
  
```bash
wget http://download.cdn.viber.com/cdn/desktop/windows/ViberSetup.exe
```
  
3\. Προσπάθησα να το εγκαταστήσω μέσω του wine  
  
wine ViberSetup.exe  
  
Προσοχή. Θα κατεβάσει και κάποιο wine mono. Θα το κάνει εγκατάσταση μέσα από το wine. Θα σας βγάλει σφάλμα εάν εγκαταστήσετε το viber προτού το wine mono. Μπορείτε να εκτελέσετε ξανά την παραπάνω εντολή για να εγκατασταθεί σωστά.
