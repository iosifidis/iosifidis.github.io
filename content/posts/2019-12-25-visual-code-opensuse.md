---
title: "Εγκατάσταση του Visual Studio Code σε openSUSE"
date: 2019-12-25T10:43:00.001Z
lastmod: 2021-08-22T11:50:39.687Z
slug: "visual-code-opensuse"
categories:
  - "openSUSE"
  - "προγραμματισμός"
  - "opensuse-gr"
  - "Visual Code"
  - "openSUSE Leap"
  - "tumbleweed"
featured_image: "/images/opensuse/opensuse-visual_studio_code.png"
author: "Efstathios Iosifidis"
---

![Visual Studio Code installation on openSUSE](/images/opensuse/opensuse-visual_studio_code.png)  
Φίλε προγραμματιστή, εάν δεν μπορείς να βγεις από το Vim, τότε υπάρχει λύση για εσένα και ονομάζεται [Visual Studio Code](<https://code.visualstudio.com/>). Αρκετοί υπέρμαχοι του ελεύθερου λογισμικού (πχ εγώ) θα ξινίσουν λίγο επειδή το εργαλείο αυτό έχει την σφραγίδα Microsoft από κάτω. Προγραμματιστής που φτιάχνει το λογισμικό του για ένα λειτουργικό σύστημα, προφανώς δεν θεωρείται επιτυχημένος. Το λογισμικό πρέπει να έχει την ίδια λειτουργία στα πιο γνωστά λειτουργικά συστήματα (Windows, Linux, MAC OSX).   
  

## **ΕΓΚΑΤΑΣΤΑΣΗ**

  
Η εγκατάσταση γίνεται σε 3 βήματα.  
  
Πρώτα κάνετε εισαγωγή του κλειδιού.  
  
```bash
sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
```
  
Στη συνέχεια εισάγετε το αποθετήριο από όπου θα κατεβάσετε το πρόγραμμα (και θα κάνετε τις αναβαθμίσεις κάθε φορά που βγαίνει νέα έκδοση).  
  
```bash
sudo sh -c 'echo -e "[code]\nname=Visual Studio Code\nbaseurl=https://packages.microsoft.com/yumrepos/vscode\nenabled=1\ntype=rpm-md\ngpgcheck=1\ngpgkey=https://packages.microsoft.com/keys/microsoft.asc" > /etc/zypp/repos.d/vscode.repo'
```
  
Κάνετε ανανέωση των αποθετηρίων και μετά εγκατάσταση του προγράμματος.  
  
```bash
sudo zypper refresh
sudo zypper install code
```
  
Εναλλακτικά, μπορείτε να μεταβείτε στην διεύθυνση <https://code.visualstudio.com/Download> όπου μπορείτε να κατεβάσετε το rpm  
  
[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjZT3bDwN3E50C_vdOsxut2NivMGsH-xacWobupSOoxno1ZXVzvVcCL9NZRxvPgIlgM23arzY88J2OaqoD3lok5l38j26MOv5KZwAj_Ftj5U2xCDWucNuXsR1H2KZz2q0uyIAiUVXIcmstN/s320/%25CE%25BB%25CE%25AE%25CF%2588%25CE%25B7.png)](<https://code.visualstudio.com/docs/?dv=linux64_rpm>)  
Όσοι χρησιμοποιείτε snaps, υπάρχει στο [snap store](<https://snapcraft.io/code>).  
  
Δείτε ένα βίντεο πως μπορεί να γίνει εγκατάσταση   
  

<iframe width="560" height="315" src="https://www.youtube.com/embed/qPU0y8BwqBc" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

  
  
Εάν σας βοήθησε το άρθρο διαμοιραστείτε το με άλλους προγραμματιστές.
