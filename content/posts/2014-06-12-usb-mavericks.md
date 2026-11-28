---
title: "Δημιουργία ενός USB εγκατάστασης με το Mavericks"
date: 2014-06-12T10:28:00Z
lastmod: 2014-06-12T11:28:31.142Z
slug: "usb-mavericks"
categories:
  - "MAC OSX"
  - "Diskmaker X"
  - "bootable USB"
  - "10.9"
  - "Mavericks"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/mav.png"
author: "Efstathios Iosifidis"
---

![Εγκατάσταση Maveriks](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/mav.png)  
Η τελευταία αναβάθμιση που είχα, έγεινε σε Mavericks από το App Store. Οι χρήστες Mac OSX ας με συγχωρέσουν γιατί δεν το χρησιμοποιώ όπως ένας γνήσιος MAC User. Μέσα έχω προγράμματα ανοικτού λογισμικού κυρίως.  
  
Πως μπορώ να έχω σε μορφή εγκατάστασης το Mavericks; Είναι η ίδια λογική που κάνουν τελευταία και στα windows που τα έχουν κάπου μέσα στο νέο laptop. Εάν εσύ θέλεις να κάνεις εκ νέου εγκατάσταση, πως θα κάνεις; Πως θα έχεις το λειτουργικό;  
  
Στο Mac OSX λοιπόν υπάρχουν 2-3 τρόποι που βρήκα. Θα παραθέσω τους πιο εύκολους.  
  
1\. Αρχικά όταν σας προτείνει αναβάθμιση, κάντε λήψη του Mavericks αλλά ΜΗΝ το εγκαταστήσετε. Σε περίπτωση που το εγκαταστήσατε, μπορείτε να το κατεβάσετε ξανά (εγώ αυτό έκανα).  
  
2\. Παράλληλα, κατεβάστε το πρόγραμμα [Diskmaker X](<http://diskmakerx.com/>). Εγκαταστήστε το πολύ εύκολα. Το πρόγραμμα είναι δωρεάν αλλά δέχεται δωρεές.  
  
![Diskmaker X](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/diskx.png)  
3\. Όταν κατέβει και το Maveriks, θα έχετε την παρακάτω εικόνα:  
  
![Εφαρμογές](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/application.png)

<!--more-->

  
4\. Ανοίξτε το Diskmaker X και θα σας εμφανίσει το πρώτο παράθυρο. Σας ρωτάει ποιά έκδοση θέλετε να κάνετε USB. Επιλέξτε Mavericks 10.9.  
  
![Diskmaker X 1](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/1.png)  
5\. Θα βρεί τα απαραίτητα αρχεία μέσα στο Applications.  
  
![Diskmaker X 2](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/2.png)  
6\. Σας ρωτάει σε τι μέσο θέλετε να αντιγράψετε τα αρχεία εγκατάστασης. Εγώ επέλεξα ένα USB 8GB.  
  
![Diskmaker X 3](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/3.png)  
7\. Επιλέγετε το USB.  
  
![Diskmaker X 4](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/4.png)  
Και σας ενημερώνε ότι θα διαγράψει όλα τα δεδομένα του USB.  
  
![Diskmaker X 5](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/5.png)  
8\. Σας ενημερώνει ότι θα χρειαστεί να εισάγετε το συνθηματικό του διαχειριστή.  
  
![Diskmaker X 6](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/6.png)  
9\. Περιμένετε...  
  
![Diskmaker X 7](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/7.png)  
10\. Τελείωσε η διαδικασία. Το πρόγραμμα αν και είναι δωρεάν, καλό θα είναι να κάνετε μια δωρεά.  
  
![Diskmaker X 8](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/8.png)  
11\. Δείτε ότι περιέχει και τα startup utilities.  
  
![Diskmaker X 9](https://dl.dropboxusercontent.com/u/20413076/macosx/maverics_usb/9.png)  
Για να ξεκινήσετε με το USB, πατήστε το πλήκτρο alt και θα σας βγουν οι επιλογές.  
  
**ΤΕΡΜΑΤΙΚΟ**  
  
Ένας πιο σύντομος τρόπος είναι να δώσετε στο τερματικό την εντολή:  
  
sudo /Applications/Install\ OS\ X\ Mavericks.app/Contents/Resources/createinstallmedia --volume /Volumes/Untitled --applicationpath /Applications/Install\ OS\ X\ Mavericks.app --nointeraction  
  
Αφού δώσετε το συνθηματικό σας, θα περιμένετε μέχρι να γραφτεί στο USB.
