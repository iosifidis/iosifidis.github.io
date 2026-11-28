---
title: "#openSUSE 11.4: Πως γυρνάμε σε #Evergreen"
date: 2013-09-09T20:22:00Z
lastmod: 2013-09-18T23:09:03.696Z
slug: "opensuse-114-evergreen"
categories:
  - "opensuse-gr"
  - "11.4"
  - "13.1"
  - "evergreen"
  - "Firefox"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/opensuse/11_4_evergreen/terminal.png"
author: "Efstathios Iosifidis"
---

Το [project Evergreen](<http://en.opensuse.org/openSUSE:Evergreen>) είναι ένα project της κοινότητας openSUSE που σκοπό έχει να διατηρήσει ζωντανές εκδόσεις openSUSE που έχει σταματήσει η επίσημη υποστήριξη. Η λογική είναι ίδια με τις εκδόσεις LTS του Ubuntu και συγκεκριμένα την μακρά υποστήριξη για τους servers (όχι τόσο για desktops). Προς το παρόν οι εκδόσεις που διατηρούνται είναι η 11.2 (λήγει το Νοέμβριο 2013) και η 11.4 (λήγει τον Ιούνιο 2014). [Ανακοινώθηκε ότι η επόμενη έκδοση 13.1](</2013/08/opensuse-opensuse-131-evergreen.html>), θα έχει επίσημη υποστήριξη μέχρι τον Μάιο 2015 ενώ θα συνεχιστεί η κοινοτική υποστήριξη μέχρι το Νοέμβριο 2016.  
  
Ας δούμε λοιπόν, πως μπορούμε να μετατρέψουμε την 11.4 έκδοση που έχουμε εγκατεστημένη, σε έκδοση evergreen. Υπάρχουν 2 τρόποι. Ένας μέσω τερματικού και μέσω γραφικού.  
  
**ΤΕΡΜΑΤΙΚΟ**  
  
Ίσως είναι ο πιο εύκολος τρόπος. Ανοίξτε τερματικό και δώστε την εντολή:  
sudo zypper ar --refresh -r http://download.opensuse.org/evergreen/11.4/openSUSE:Evergreen:11.4.repo   
  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/11_4_evergreen/terminal.png)  
  

<!--more-->

Η επόμενη αναβάθμιση, θα γίνει από το evergreen. Εσείς μπορείτε ανά τακτά χρονικά διαστήματα να ενημερώνετε το σύστημά σας ως root στο τερματικό:  
zypper patch   
  
**ΜΕΣΩ YaST**  
  
Αυτός είναι ο τρόπος για όσους δεν τους αρέσει το τερματικό. Προσθέστε το αποθετήριο  
http://download.opensuse.org/evergreen/11.4/   
  
όπως δείχνει η εικόνα:  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/11_4_evergreen/yast.png)  
  
Αφού προστεθεί, πρέπει να βλέπετε τα αποθετήριά σας:  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/11_4_evergreen/evergreen-repo.png)  
  
Εδώ αξίζει να πούμε ότι τα αποθετήρια που πρέπει να είναι ενεργοποιημένα είναι τα openSUSE 11.4 oss, non-oss, packman και Evergreen. Οτιδήποτε άλλο, μπορεί να μην είναι σταθερό για το σύστημά σας.  
  
Πατήστε λοιπόν OK για να συνεχίσετε. Αποδέχεστε το κλειδί.  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/11_4_evergreen/evergreen-trust.png)  
  
Και προχωρήστε στην αναβάθμιση.  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/11_4_evergreen/update.png)  
  
Αφού αναβαθμιστούν όλα, θα χρειαστείτε επανεκκίνηση.  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/11_4_evergreen/terminal-kernel.png)  
  
Όπως βλέπετε, η έκδοση έχει **GNOME 2.32.1** και πυρήνα **3.0.80-52**.  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/11_4_evergreen/system-monitor.png)  
  
Τέλος βλέπουμε **Firefox 23**.  
![](https://dl.dropboxusercontent.com/u/20413076/opensuse/11_4_evergreen/firefox.png)
