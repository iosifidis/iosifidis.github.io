---
title: "Ενεργοποίηση δικτύου μετά την εγκατάσταση της openSUSE 12.3"
date: 2013-03-23T21:27:00Z
lastmod: 2013-03-23T21:31:51.382Z
slug: "network-opensuse-12.3"
categories:
  - "opensuse-gr"
  - "12.3"
  - "δίκτυο"
  - "network"
  - "openSUSE"
featured_image: "http://dl.dropbox.com/u/20413076/owncloud/raspberry/opensuse.png"
author: "Efstathios Iosifidis"
---

[![](http://dl.dropbox.com/u/20413076/owncloud/raspberry/opensuse.png)](<http://www.opensuse.org/>)   
  
[Είδαμε σε προηγούμενο post](</2013/03/bugs-opensuse-123.html>) κάποια προβλήματα που εμφανίζονται στην έκδοση 12.3. Ένα ακόμα πιο σοβαρό (κατά τη γνώμη μου) πρόβλημα, είναι η απουσία δικτύου μετά την φρέσκια εγκατάσταση. Όμως και αυτό λύνεται με 2-3 εντολές.  
  
Πρώτα τερματίστε την υπηρεσία:  
  
**systemctl is-active network.service && \  

```bash
systemctl stop network.service**
```
  
Στη συνέχεια ενεργοποιείστε το NetworkManager  
  
**systemctl --force enable NetworkManager.service**  
  
Τέλος, ενεργοποιείστε την υπηρεσία.  
  
**systemctl start network.service**  
  
Και είστε έτοιμοι.
