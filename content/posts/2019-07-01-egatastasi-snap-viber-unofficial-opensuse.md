---
title: "Πως να εγκαταστήσετε το viber-unofficial στο openSUSE"
date: 2019-07-01T10:57:00Z
lastmod: 2019-07-01T10:57:20.797Z
slug: "egatastasi-snap-viber-unofficial-opensuse"
categories:
  - "openSUSE"
  - "opensuse-gr"
  - "viber"
  - "snap"
featured_image: "/images/opensuse/openSUSE-round.png"
author: "Efstathios Iosifidis"
---

![openSUSE](/images/opensuse/openSUSE-round.png)  
Η εγκατάσταση του [Viber στο openSUSE](</2015/11/opensuse-leap.html>) έχει αναφερθεί και στο παρελθόν και είναι προβληματική.  
  
Μια πολύ καλή λύση για την εγκατάστασή του είναι το appimage ή το snap. Τα πακέτα Snaps είναι εφαρμογές που είναι συσκευασμένες με όλες τις εξαρτήσεις τους για να τρέχουν σε όλες τις δημοφιλέστερες διανομές Linux από μια ενιαία έκδοση. Ενημερώνονται αυτόματα.  
  
Πριν προχωρήσετε να διαβάζετε και να εφαρμόζετε τις οδηγίες, το πακέτο προσφέρεται από μη επίσημη πηγή, οπότε είστε υπεύθυνοι για την εγκατάστασή του.  
  
**1\. Ενεργοποίηση snapd**  
  
Το Snap μπορεί να εγκατασταθεί από τη γραμμή εντολών στο openSUSE Leap 15 και Tumbleweed.  
  
Πρέπει πρώτα να προσθέσετε το εύχρηστο αποθετήριο από το τερματικό. Οι άλλοι 15 χρήστες, για παράδειγμα, μπορούν να το κάνουν με την ακόλουθη εντολή:  
  
**Για openSUSE Leap 15.1 (μια γραμμή)**  

```bash
sudo zypper addrepo --refresh https://download.opensuse.org/repositories/system:/snappy/openSUSE_Leap_15.1 snappy
```
  
**Για openSUSE Tumbleweed (μια γραμμή)**  

```bash
sudo zypper addrepo --refresh https://download.opensuse.org/repositories/system:/snappy/openSUSE_Tumbleweed/ snappy
```
  
Με το αποθετήριο, εισαγάγετε το κλειδί GPG:  
  
```bash
sudo zypper --gpg-auto-import-keys refresh
```
  
Τέλος, αναβαθμίστε την προσωρινή μνήμη του πακέτου για να συμπεριλάβετε το νέο αποθετήριο _snappy_ :  
  
```bash
sudo zypper dup --from snappy
```
  
Το Snap μπορεί τώρα να εγκατασταθεί με τα εξής:  
  
```bash
sudo zypper install snapd
```
  
Στη συνέχεια, χρειάζεται είτε να κάνετε επανεκκίνηση, αποσύνδεση/σύνδεση ή _source /etc/profile_ για να προσθέσετε _/snap/bin_ στο PATH. Επιπλέον, ενεργοποιήστε και ξεκινήστε τις υπηρεσίες _snapd_ και _snapd.apparmor_ με τις ακόλουθες εντολές:  
  
```bash
sudo systemctl enable snapd
sudo systemctl start snapd
```
  
Οι χρήστες Tumbleweed πρέπει επίσης να εκτελέσουν τα εξής:  
  
```bash
sudo systemctl enable snapd.apparmor
sudo systemctl start snapd.apparmor
```
  
**2\. Εγκατάσταση viber-unofficial**  
  
Για να εγκαταστήσετε το viber-unofficial, απλά χρησιμοποιήστε την ακόλουθη εντολή:  
  
```bash
sudo snap install viber-unofficial
```
  
  
Πηγή:  
<https://snapcraft.io/install/viber-unofficial/opensuse>
