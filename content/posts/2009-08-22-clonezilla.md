---
title: "Δημιουργία κλώνου σκληρού δίσκου με το Clonezilla"
date: 2009-08-22T16:17:00.012Z
lastmod: 2021-08-03T13:54:50.728Z
slug: "clonezilla"
categories:
  - "Software"
  - "Clone disk"
  - "Clonezilla"
  - "κλωνοποίηση"
featured_image: "/images/blogger/clonezilla.jpg"
author: "Efstathios Iosifidis"
---

![Clonezilla](/images/blogger/clonezilla.jpg)   
Έχετε εγκαταστήσει ένα υπολογιστή με το λειτουργικό σύστημα και θέλετε να κρατήσετε ένα image αρχείο σε περίπτωση που θέλετε να το επαναφέρετε σε περίπτωση που χαλάσει κάτι. Το εργαλείο λέγεται [Clonezilla](<http://www.clonezilla.org/>).  
  
Καταρχήν κατεβάστε το πρόγραμμα. Μπορείτε να το κατεβάσετε σε [LiveCD ή USB](<http://www.clonezilla.org/download/sourceforge/>). Η πιο εύκολη εγγραφή είναι αυτή του LiveCD. Κατεβάζετε το αρχείο [ISO](<http://www.clonezilla.org/download/sourceforge/alternative/iso-zip-files.php>) που είναι 110MB και το γράφετε σε ένα CD.  
  
Ξεκινήστε τον υπολογιστή σας με το LiveCD (αν δεν ξεκινάει από CD, μπείτε στο Bios και αλλάξτε την σειρά boot ή πατήστε το F12)  
  
![Boot](/images/blogger/ocs-00-boot-dev-priority-hotkey.png)   
  
Θα εμφανιστεί η οθόνη που παραπέμπει ποιά έκδοση θέλετε να ξεκινήσετε (επιλέξτε την 1η επιλογή):  
  
![Διαλέξτε την 1η επιλογή](/images/blogger/ocs-01-bootmenu.png)   
  
Περιμένετε να φορτώσει το σύστημα:  
  
![Φορτώνει](/images/blogger/ocs-02-booting.png)   
  
Στην επόμενη οθόνη θα ζητήσει τι γλώσσα θέλετε. Επιλέξτε Αγγλικά:  
  
![Γλώσσα](/images/blogger/ocs-03-lang.png)   
  
Στη συνέχεια θα μας ζητήσει για την διάταξη πληκτρολογίου. Επιλέξτε Don't touch keymap (όπως η φωτογραφία):  
  
![Πληκτρολόγιο](/images/blogger/ocs-04-keymap.png)   
  
Τώρα ξεκινάει το πρόγραμμα. Επιλέξτε Start Clonezilla.  
  
![Start Clonezilla](/images/blogger/ocs-05-start-clonezilla.png)   
  
\-------------------------------------------------------------------------------------------------------------------------  
  
ΑΝΤΙΓΡΑΦΗ ΔΙΣΚΟΥ Η PARTITIONS ΣΕ ΕΙΚΟΝΙΚΟ ΑΡΧΕΙΟ  
  
1\. Επιλέξτε την επιλογή όπως στην φωτογραφία:  
  
![Χρήση εικονικών δίσκων](/images/blogger/ocs-06-dev-img.png)   
  
2\. Επιλέξτε την επιλογή local_dev ώστε να αντιγραφεί το εικονικό αρχείο σε ένα USB δίσκο (εκτός αν είστε σίγουροι τί κάνετε με σώσιμο σε δίκτυο).  
  
![local_dev](/images/blogger/ocs-07-img-repo.png)   
  
2\. Θα σας ζητήσει να συνδέσετε ένα δίσκο USB ώστε να τον προσαρτήσει. Όταν τον προσαρτήσει, πατήστε Enter.  
  
![Συνδέστε τον δίσκο σε USB](/images/blogger/ocs-07-plug-and-play-dev-prompt.png)   
  
3\. Στο επόμενο βήμα θα σας ρωτήσει σε ποιο δίσκο θέλετε να σώσει το εικονικό αρχείο.  
  
![Που θα σώσει τον εικονικό δίσκο](/images/blogger/ocs-08-hdb1-as-img-repo.png)   
  
4\. Μετά θα σας ζητήσει σε ποιο κατάλογο θέλετε να σώσει το εικονικό αρχείο.  
  
![Σε ποιό κατάλογο να σώθεί το εικονικό αρχείο;](/images/blogger/ocs-08-hdb1-dir-list.png)   
  
Πατήστε Enter όταν σας το ζητήσει (δείτε φωτογραφία).  
  
![Πατήστε Enter](/images/blogger/ocs-08-img-repo-df.png)   
  
5\. Στο βήμα αυτό, επιλέξτε Beginner.  
  
![Beginner](/images/blogger/ocs-08-beginner-expert-mode.png)   
  
6\. Εδώ θα πρέπει να επιλέξετε την 1η επιλογή αν ξέρετε ότι ο δίσκος σας είναι 1 partition ή την 2η επιλογή αν ξέρετε αν ο δίσκος σας έχει παραπάνω από 1 partition. Αν δεν γνωρίζετε πόσα είναι, καλό θα είναι να επιλέξετε την 2η επιλογή.  
  
![Πόσα partition έχει ο δίσκος σας;](/images/blogger/ocs-08-save-img.png)   
  
7\. Μετά θα σας ζητήσει το όνομα που θέλετε να σώσει το εικονικό αρχείο.  
  
![Δώστε όνομα που θέλετε να σώσει το αρχείο](/images/blogger/ocs-10-img-name.png)   
  
8\. Στο βήμα αυτό θα σας ζητήσει ποιον δίσκο θέλετε να σώσετε σε εικονικό αρχείο.  
  
![Ποιό δίσκο θέλετε να σώσετε ως εικονικό;](/images/blogger/ocs-10-disk-selection.png)   
  
9\. Ανοίγει ένα "τερματικό" όπου χρειάζεται να πατήσετε Enter.  
  
![Πατήστε Enter](/images/blogger/ocs-10-img-save-command-prompt.png)   
  
10\. Μπορείτε ακόμα να σταματήσετε την αντιγραφή. Σε αυτό το βήμα αν είστε σίγουροι, πατήσετε y.  
  
![Πατήστε y](/images/blogger/ocs-10-img-save-confirm.png)   
  
11\. Ξεκινάει η αντιγραφή. Πρέπει να περιμένετε αρκετή ώρα.  
  
![Αντιγραφή](/images/blogger/ocs-11-save-progress.png)   
  
12\. Όταν τελειώσει, επιλέξτε 1 για να μείνετε στην κονσόλα, 2 για να βγείτε από το σύστημα.  
  
![Έξοδος](/images/blogger/ocs-11-img-save-done.png)   
  
13\. Πατώντας το 2 στην προηγούμεν οθόνη, βγαίνει η εξής οθόνη.  
  
![Έξοδος](/images/blogger/ocs-11-img-save-done-choose-poweroff.png)   
  
\-------------------------------------------------------------------------------------------------------------------------  
  
ΕΠΑΝΑΦΟΡΑ ΣΥΣΤΗΜΑΤΟΣ ΑΠΟ ΕΞΩΤΕΡΙΚΟ USB ΔΙΣΚΟ ΣΕ ΕΣΩΤΕΡΙΚΟ  
  
Ακολουθήστε την παραπάνω διαδικασία μέχρι το βήμα 6.  
  
6\. Επιλέξτε την 3 επιλογή αν γνωρίζετε ότι έχετε 1 partition ή την 4η επιλογή αν έχετε παραπάνω από 1 partition.  
  
![Επιλέξτε την 3η ή 4η επιλογή](/images/blogger/ocs-08-restoredisk.png)   
  
7\. Θα σας δείξει ποιο εικονικό αρχείο έχει βρεί στο δίσκο.  
  
![Ποιό εικονικό βρήκε στο δίσκο;](/images/blogger/ocs-10-img-name.png)   
  
8\. Επιλέξτε τον δίσκο που θέλετε να το γράψει.  
  
![Σε ποιό δίσκο θέλετε να το γράψει;](/images/blogger/ocs-10-disk-selection.png)   
  
Θα σας ζητήσει να πατήσετε το Enter για να προχωρήσει.  
  
![Enter](/images/blogger/ocs-10-img-restore-command-prompt.png)   
  
Πριν αρχίσει την διαδικασία, θα σας ρωτήσει 2 φορές αν είστε σίγουροι.  
  
![Είστε σίγουροι;](/images/blogger/ocs-10-img-restore-confirm-1.png)   
  
![Σίγουρα είστε σίγουροι;](/images/blogger/ocs-10-img-restore-confirm-2.png)   
  
9\. Από εδώ και πέρα, πρέπει να περιμένετε να τελειώσει.  
  
![Περιμένετε](/images/blogger/ocs-11-restore-progress-1.png)   
  
![Περιμένετε](/images/blogger/ocs-11-restore-progress-2.png)   
  
![Περιμένετε](/images/blogger/ocs-11-restore-progress-3.png)   
  
Αφού τελειώσει, μπορείτε να βγείτε από το πρόγραμμα (δείτε το βήμα 12 παραπάνω).  
  
\-------------------------------------------------------------------------------------------------------------------------  
  
ΑΝΤΙΓΡΑΦΗ ΔΙΣΚΟΥ Η PARTITIONS ΣΕ ΑΛΛΟ ΔΙΣΚΟ  
  
Ακολουθήστε την παραπάνω διαδικασία μέχρι την έναρξη του Clonezilla.  
  
1\. Επιλέξτε την 2η επιλογή (φωτογραφία) για αντιγραφή από δίσκο σε δίσκο.  
  
![Επιλέξτε την 2η επιλογή](/images/blogger/ocs-05-2-device-device-clone.png)   
  
2\. Επιλέξτε Beginner.  
  
![Begginer](/images/blogger/ocs-05-3-beginner-expert-mode.png)   
  
3\. Επιλέξτε disk_to_local_disk για αντιγραφή από δίσκο σε δίσκο.  
  
![disk_to_local_disk](/images/blogger/ocs-06-disk-to-local-disk-clone.png)   
  
Η 2η επιλογή είναι για αντιγραφή του δίσκου μας σε απομακρυσμένο δίσκο.  
Η 3η επιλογή είναι για αντιγραφή partition σε άλλο partition του σκληρού δίσκου μας.  
Η 4η επιλογή είναι για αντιγραφή partition του δίσκου μας σε άλλο partition απομακρυσμένο του δίσκου μας.  
  
4\. Επιλέξτε την "πηγή", τον δίσκο που θέλετε να αντιγράψετε.  
  
![Επιλέξτε την πηγή](/images/blogger/ocs-07-source-disk.png)   
  
5\. Επιλέξτε τον δίσκο στον οποίο θέλετε να αντιγράψετε τον δικό σας.  
  
![Σε ποιό δίσκο θα αντιγράψετε](/images/blogger/ocs-08-1-target-disk.png)   
  
Σας δείχνει την πλήρη εντολή να γίνει αυτό. Πατήστε απλά Enter.  
  
![Enter](/images/blogger/ocs-08-2-command-to-run.png)   
  
6\. Πριν ξεκινήσει την αντιγραφή, θα σας ζητήσει επιβεβαίωση.  
  
![Επιβίωση](/images/blogger/ocs-09-1-start-clone.png)   
  
Για δημιουργία partition.  
  
![Δημιουργία partition](/images/blogger/ocs-09-2-fdisk.png)   
  
Για αντιγραφή του Boot Loader.  
  
![Αντιγραφή Bootloader](/images/blogger/ocs-09-3-clone-boot-loader.png)   
  
Για τα δεδομένα.  
  
![Δεδομένα](/images/blogger/ocs-09-4-start-writing-target-disk.png)   
  
7\. Περιμένετε να γίνει η αντιγραφή.  
  
![Περιμένετε να τελειώσει η αντιγραφή](/images/blogger/ocs-09-5-writing-target-disk-in-progress.png)   
  
8\. Όταν τελειώσει η διαδικασία, μπορείτε να βγείτε ή να μείνετε στο πρόγραμμα (δείτε παραπάνω πως βγαίνετε από το πρόγραμμα).  
  
Πηγή:  
[Clonezilla](<http://www.clonezilla.org>)
