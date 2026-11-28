---
title: "Εγκατάσταση dual boot openSUSE και Windows 10 με UEFI"
date: 2017-03-29T10:55:00Z
lastmod: 2017-03-29T11:00:57.726Z
slug: "opensuse-windows-10"
categories:
  - "openSUSE Leap"
  - "opensuse-gr"
  - "dualboot"
  - "leap"
  - "windows 10"
  - "tumbleweed"
featured_image: "https://www.dropbox.com/s/31608hwtdwselje/opensuse.png?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/31608hwtdwselje/opensuse.png?raw=1)  
Θα έχετε δει πολλές αναρτήσεις με τον τρόπο εγκατάστασης του openSUSE. Ποτέ δεν είδαμε πως μπορούμε να εγκαταστήσουμε το openSUSE (είτε Leap είτε Tumbleweed) με UEFI αλλά ούτε πως μπορούμε να το εγκαταστήσουμε μαζί με Windows 10.  
  
**ΣΗΜΕΙΩΣΕΙΣ:**  
\- Αρχικά κρατήστε ένα αντίγραφο ασφαλείας του δίσκου πριν ξεκινήσετε.  
\- Εάν έχετε κάποια απορία, μπορείτε να επικοινωνήσετε στο [forum](<https://forums.opensuse.org/forumdisplay.php/877-%CE%95%CE%BB%CE%BB%CE%B7%CE%BD%CE%B9%CE%BA%CF%8C-\(Greek\)>) ή στο [facebook](<https://www.facebook.com/groups/opensuse.gr/>) για να το δουν περισσότερα μάτια και να σας απαντήσουν.  
\- Εάν ενδιαφέρεστε να κάνετε dual boot με legacy bios, [δείτε εδώ (αγγλικά)](<https://tweakhound.com/2013/03/18/dual-boot-opensuse-12-3-and-windows/>).  
  
**Ενδιαφέροντες σύνδεσμοι (στα αγγλικά)**  
[openSUSE:UEFI](<https://en.opensuse.org/openSUSE:UEFI>)  
[BCD System Store Settings for UEFI](<http://technet.microsoft.com/en-us/library/dn336950.aspx>)  
[Dual booting with Windows 8, not as painful as expected](<http://opensuseadventures.blogspot.com/2014/02/dual-booting-with-windows-8-not-as.html>).  
  
**Προετοιμασία**  
1 – Δημιουργία αντιγράφου ασφαλείας του δίσκου με το [clonezilla](</2009/08/clonezilla.html>).  
2 – Φτιάξτε ή αφήστε ελεύθερο χώρο σε κατάτμηση για να γίνει εγκατάσταση το openSUSE. (Ψάξτε πως γίνεται. Αυτό σίγουρα γίνεται και με το gparted.)  
3 – Φτιάξτε ένα UEFI boot usb flash drive με το [Rufus](<http://rufus.akeo.ie/>).  
  
**ΕΓΚΑΤΑΣΤΑΣΗ**  
Κατεβάστε το DVD ή το Net Install. Η εγκατάσταση είναι ίδια εδώ και πολλές εκδόσεις. Οπότε αυτό που ενδιαφέρει είναι οι κατατμήσεις.  
Καλό είναι το BTRFS αλλά συνήθως το χρησιμοποιώ όταν εγκαθιστώ μόνο του το λειτουργικό σύστημα. Δεν ξέρω πως θα συμπεριφερθεί με το dual boot και ειδικότερα με Windows. Οπότε για το παράδειγμα, πατήστε _Create Partition Setup…_ και κάντε αλλαγές.  
  
![](https://www.dropbox.com/s/q2pbx9xgbu190fu/uefidualboot_1.jpg?raw=1)  
Πατήστε Create Partition Setup…  
Επιλέξτε _Custom Partitioning (for experts)_ και πατήστε _Next_  
  
![](https://www.dropbox.com/s/4njqjyuzcf2j1hd/uefidualboot_2.jpg?raw=1)  
Πατήστε Custom Partitioning (for experts)  
Πατήστε δεξί κλικ στον δίσκο που θέλετε να εγκαταστήσετε το openSUSE και πατήστε _Add Partition_  
Φτιάξτε μια κατάτμηση swap, περίπου 2-4GB ανάλογα με τη μνήμη RAM που έχετε.  
  
![](https://www.dropbox.com/s/rkmu1ymemktj5jm/uefidualboot_3.jpg?raw=1)  
Add Partition  
Εάν πρόκειται για δίσκο SSD συνήθως χρησιμοποιώ σύστημα αρχείων ext4. Έχουν αναφερθεί περιπτώσεις ότι και το brtfs είναι ΟΚ.  
Στο παράδειγμα ο δίσκος έχει σύστημα αρχείων Ext4, και τις παραμέτρους για τον SSD   
  
**noatime, discard** * (=trim)   
  
Αυτές τις παραμέτρους μπορείτε να τις προσθέσετε στο _/etc/fstab_ αργότερα.  
  
![](https://www.dropbox.com/s/xp5zsefpe6ltsam/uefidualboot_4.jpg?raw=1)  
Επεξεργασία fstab  
**Το επόμενο βήμα είναι το πιο σημαντικό διότι χωρίς αυτό ΔΕΝ θα εκκινήσει ο υπολογιστής σας.**  
Πατήστε δεξί κλικ στην κατάτμηση **Windows EFI** κι επιλέξτε _Edit_  
  
![](https://www.dropbox.com/s/7dn3rhk8t8hfese/uefidualboot_5.jpg?raw=1)  
Επεξεργασία fstab  
Επιλέξτε **Mount partition**  
Επιλέξτε την κατάτμηση **/boot/efi**  
Πατήστε **Finish**  
  
![](https://www.dropbox.com/s/uawut4ffddj9ana/uefidualboot_6.jpg?raw=1)  
Επεξεργασία /boot/efi  
Αφού ολοκληρώσετε με τις κατατμήσεις πατήστε _Accept_. Δείτε μια περίληψη με τις αλλαγές στις κατατμήσεις του παραδείγματος.  
  
![](https://www.dropbox.com/s/72bcw40v0d73myq/uefidualboot_7.jpg?raw=1)  
Περίληψη αλλαγών κατατμήσεων  
Αυτές οι αλλαγές θα γίνουν στις κατατμήσεις. Πατώντας Next θα εφαρμοστούν οι αλλαγές.  
  
![](https://www.dropbox.com/s/z1trj734s3926vh/uefidualboot_8_.jpg?raw=1)  
Περίληψη αλλαγών κατατμήσεων  
Δεν χρησιμοποιούμε το _Secure Boot_. Απενεργοποιήστε το εδώ:  
  
![](https://www.dropbox.com/s/gbydth8jxtdowbu/uefidualboot_9.jpg?raw=1)  
Αλλάξτε το Secure Boot σε False  
Όταν τελειώσει η εγκατάσταση, θα κάνετε επανεκκίνηση και ανοίξτε με Windows.  
  
![](https://www.dropbox.com/s/c4ckmxoo38budc8/bootmenu.jpg?raw=1)  
Boot Menu  
Τα Windows θα προσπαθήσουν να εγκαταστήσουν το δικό τους bootloader οπότε δεν θα υπάρχει επιλογή να εκκινήσει ο υπολογιστής σας με openSUSE.  
  
Σε περιβάλλον Windows, ανοίξτε ένα [Elevated Command Prompt](<https://en.wikiversity.org/wiki/Command_Prompt/Elevated>) (ουσιαστικά cmd ως διαχειριστής) και επικολλήστε την παρακάτω εντολή:  
  
bcdedit /set {bootmgr} path \EFI\opensuse\shim.efi
