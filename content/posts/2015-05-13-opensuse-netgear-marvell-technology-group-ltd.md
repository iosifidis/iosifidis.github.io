---
title: "Εγκατάσταση Netgear (Marvell Technology Group Ltd. 88w8335) σε openSUSE"
date: 2015-05-13T10:33:00Z
lastmod: 2015-05-13T10:36:44.362Z
slug: "opensuse-netgear-marvell-technology-group-ltd"
categories:
  - "opensuse-gr"
  - "Netgear"
  - "marvell"
author: "Efstathios Iosifidis"
---

Πρόσφατα ήρθα αντιμέτωπος με την εγκατάσταση της ασύρματης κάρτας  
  
07:00.0 Ethernet controller [0200]: Marvell Technology Group Ltd. 88w8335 [Libertas] 802.11b/g Wireless [11ab:1faa] (rev 03)  
Η διαδικασία εγκατάστασης είναι η εξής:  
  
1\. Εγκαταστήστε το [ndiswrapper](<https://software.opensuse.org/package/ndiswrapper>).  
  
2\. Κατεβάστε το αρχείο  
  
wget <https://dl.dropboxusercontent.com/u/20413076/opensuse/netgear-marvell/wg311v3_1_0.zip>  
3\. Αποσυμπιέστε το αρχείο και μετακινηθείτε στον κατάλογο Windows XP (δεξί πλήκτρο>άνοιγμα τερματικού εδώ) και δείτε εάν έχετε τα αρχεία cat,sys και inf (με την εντολή ls).  
  
4\. Ως διαχειριστές, δώστε την εντολή  
  
ndiswrapper -i WG311v3.INF  
5\. Για να δείτε εάν εγκαταστάθηκε, δώστε την εντολή  
  
ndiswrapper -l  
6\. Η εντολή που θα εγγράψει το alias της συσκευής είναι η  
  
ndiswrapper -ma  
7\. Μετά δώστε την εντολή  
  
modprobe ndiswrapper  
  
Σε περίπτωση που δεν σας φορτώνει στις επανεκκινήσεις, καλό θα ήταν να εισάγετε την εντολή στο **/etc/init.d/boot.local**
