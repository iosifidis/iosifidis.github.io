---
title: "Εγκατάσταση broadcom σε Ubuntu 14.04"
date: 2014-10-12T17:58:00Z
lastmod: 2014-10-12T17:58:40.278Z
slug: "broadcom-ubuntu-1404"
categories:
  - "Ubuntu"
  - "Broadcom"
author: "Efstathios Iosifidis"
---

Πρόσφατα δούλεψα σε ένα laptop με την παρακάτω κάρτα:   
  
Broadcom Corporation BCM4311 802.11b/g WLAN [14e4:4311] (rev 01)  
  
Από τις διανομές που δοκίμασα, μόνο η διανομή Fedora 20 αναγνώρισε την κάρτα δικτύου από την αρχή.   
Σε openSUSE έπρεπε να εκτελέσω την εντολή που περιγράφω [εδώ](</2011/03/broadcom.html>).  
  
Στο Ubuntu, έπρεπε να εκτελέσω κάποιες εντολές επίσης. Την λύση την βρήκα [εδώ](<http://ubuntuforums.org/showthread.php?t=2005942>).  

<!--more-->

  
1\. Δείτε εάν έχετε εγκατεστημένο το dkms  

```bash
sudo apt-get install dkms
```
  
2\. Εάν έχετε εγκαταστήσει το πακέτο bcmwl-kernel-source, αφαιρέστε το.  

```bash
sudo apt-get purge bcmwl-kernel-source
```
  
3\. Εγκαταστήστε το πακέτο firmware-b43-installer.   

```bash
sudo apt-get install firmware-b43-installer
```
  
4\. Εγκαταστήστε το πακέτο b43-fwcutter (εμένα το είχε εγκατεστημένο).  

```bash
sudo apt-get install b43-fwcutter
```
  
5\. Μετά έδωσα την παρακάτω εντολή (μια σειρά):  
cat /etc/modprobe.d/* | egrep '8180|acx|at76|ath|b43|bcm|CX|eth|ipw|irmware|isl| lbtf|orinoco|ndiswrapper|NPE|p54|prism|rtl|rt2|rt3 |rt6|rt7|witch|wl'  
  
και πήρα αποτελέσματα  
# which ath5k cannot recover. To prevent this condition, stop  
blacklist ath_pci  
blacklist eth1394  
# replaced by p54pci  
blacklist prism54  
# replaced by b43 and ssb.  
blacklist bcm43xx  
blacklist uart6850  
blacklist twl4030_wdt   
  
6\. Επανεκκίνηση και είστε έτοιμοι!!!
