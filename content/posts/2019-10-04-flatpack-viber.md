---
title: "Εγκατάσταση του viber με την χρήση flatpak"
date: 2019-10-04T12:08:00.001Z
lastmod: 2019-10-04T12:12:34.136Z
slug: "flatpack-viber"
categories:
  - "Ubuntu"
  - "openSUSE"
  - "flatpak"
  - "opensuse-gr"
  - "viber"
  - "Gnome"
featured_image: "/images/opensuse/openSUSE-round.png"
author: "Efstathios Iosifidis"
---

![openSUSE](/images/opensuse/openSUSE-round.png)  
Είδαμε πως μπορούμε να [εγκαταστήσουμε το viber μέσω του snap](</2019/07/egatastasi-snap-viber-unofficial-opensuse.html>). Αυτό δεν θεωρείται επίσημος τρόπος για μια διανομή με βάση το GNOME. Πιο επίσημος θεωρείται ο τρόπος της εγκατάστασης του πακέτου flatpak. Πως μπορεί να γίνει αυτό;  
  
1\. Εγκατάσταση του flatpak.  
  
```bash
sudo zypper install flatpak
```
  
2\. Εισαγωγή του αποθετηρίου flatpak.  
  
```bash
sudo flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
```
  
3\. Επανεκκίνηση του συστήματος  
  
Για περισσότερες διανομές, μπορείτε να βρείτε [πληροφορίες εδώ](<https://flatpak.org/setup/>).  
  
4\. Η εγκατάσταση μπορεί να γίνει απευθείας από την διεύθυνση:  
  
<https://flathub.org/apps/details/com.viber.Viber>  
  
ή αν κάνετε μια αναζήτηση στο software center της διανομής σας.  
  
Εάν θέλετε να ψάξετε περισσότερα προγράμματα, μπορείτε να βρείτε μια λίστα εδώ:  
  
<https://flathub.org/>  
  
Στην διανομή openSUSE δυστυχώς το πακέτο rpm που κατεβάζουμε από την ιστοσελίδα του viber, δεν δουλεύει. Οπότε αυτός θεωρείται ίσως ο μοναδικός τρόπος για να έχετε viber στον υπολογιστή σας.
