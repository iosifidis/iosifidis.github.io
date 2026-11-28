---
title: "Εγκατάσταση διανομής Antergos (Arch Linux Based)"
date: 2014-02-22T12:15:00Z
lastmod: 2014-02-22T12:15:54.512Z
slug: "antergos-install"
categories:
  - "εγκατάσταση"
  - "arch linux"
  - "install"
  - "Antergos"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/arch/antergos/1.png"
author: "Efstathios Iosifidis"
---

Τελευταία θα έχετε δει πολλά post μου σχετικά με την διανομή [Arch Linux](</categories/arch-linux/>). Πιστεύω έχω φτάσει σε ένα ικανοποιητικό επίπεδο βασικών ενεργειών σχετικά με το Arch Linux. Ακούω συχνά να λένε πολλοί ότι θα σου σπάσει σύντομα. Όσο καιρό την χρησιμοποιώ, δεν με έχει απογοητεύσει (τουλάχιστον σε σχέση με άλλες διανομές).  
  
Για την βασική εγκατάσταση, μπορείτε να ακολουθήσετε τον [πλήρη οδηγό εγκατάστασης](</2013/09/arch-linux-2013-09-01.html>) ή το εύκολο [script AUI](</2014/02/arch-linux-script-aui.html>).  
  
Εκτός από την "ψιλοβάρβαρη" εγκατάσταση μέσω τερματικού, όπου πρέπει να έχεις ακόμα ένα υπολογιστή ανοικτό για να βλέπεις τα βήματα (προφανώς δεν είμαι από τους ανθρώπους που θυμούνται τα πάντα, γι'αυτό τα γράφω σε blog), υπάρχουν και πολλές διανομές (βασισμένες σε Arch Linux) με γραφικό περιβάλλον ή με γραφικό περιβάλλον εγκατάστασης. Δείτε μια [μεγάλη λίστα στο wiki](<https://wiki.archlinux.org/index.php/Arch_Based_Distributions_%28Active%29>).  
  
Εδώ θα ασχοληθούμε με την διανομή Antergos που η εγκατάστασή της μοιάζει ΠΟΛΥ με αυτή του Ubuntu. Έχει προεγκατεστημένο και το πρόγραμμα PacmanXG (θα το δούμε), όπου είναι ότι πιο κοντινό στο yast του openSUSE. Ας αρχίσουμε την εγκατάσταση.  

<!--more-->

  
1\. Στην διεύθυνση <http://antergos.com/> θα βρείτε την διανομή. Κατεβάστε το ISO αι κάψτε ένα δισκάκι. Στη συνέχεια εκκινήστε τον υπολογιστή σας.  
  
2\. Η πρώτη οθόνη σας ρωτάει τι θέλετε να κάνετε (παρόμοια με αυτή του Ubuntu). Επιλέγουμε την εγκατάσταση με την βοήθεια του γραφικού περιβάλλοντος.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/1.png)  
3\. Επιλέξτε την γλώσσα.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/2.png)  
και την χώρα.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/3.png)  
4\. Βεβαιωθείτε ότι έχετε ρεύμα, internet και χώρο στον δίσκο σας.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/4.png)  
5\. Σε αυτό το σημείο σας ρωτάει τι γραφικό περιβάλλον θέλετε να εγκαταστήσετε. Προσωπικά μου έκανε εντύπωση που δεν περιλαμβάνει το KDE. Βέβαια μπορείτε να βάλετε το Base σύστημα και να το προσθέσετε μετά.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/5.png)  
6\. Επιλέξτε τι υπηρεσίες-προγράμματα θέλετε να εγκαταστήσετε.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/6.png)  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/7.png)  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/8.png)  
7\. Αυτό το σημείο είναι που μπερδεύει τους χρήστες (και ίσως το φοβούνται). Καταρχήν το livecd έχει το Gparted, οπότε μπορείτε να διαμορφώσετε τον σκληρό δίσκο όπως θέλετε, πιο εύκολα.  
  
Μπορείτε να επιλέξετε την πρώτη επιλογή εάν έχετε νέο υπολογιστή-δίσκο.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/9.png)  
ή καλύτερα να το διαμορφώσετε εσείς.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/10.png)  
Παρακάτω βλέπουμε τον δίσκο, όπως ήταν διαμορφωμένος από πριν. Πατώντας Add, προστίθεται νέο partition.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/11.png)  
Θα φτάσει στο σημείο επεξεργασίας του partition (είτε εάν πατήσετε edit πάνω σε κάποιο έτοιμο partition). Επιλέξτε **ext4** ως σύστημα αρχείων. Προτιμήστε να φτιάξετε ένα partition των 20GB και να βάλετε το σύστημά σας (mount point θα είναι **/**), το swap (διπλάσιο της φυσικής μνήμης με ανώτερο όριο τα 4GB) και το υπόλοιπο να είναι ο αποθηκευτικός χώρος (mount point θα είναι **/home**).  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/12.png)  
Εάν κάνετε νέα εγκατάσταση, διαμορφώστε τα partition. Εάν κάνετε επανεγκατάσταση, τότε μην κάνετε διαμόρφωση του **/home**. Θα βλέπετε μια εικόνα κάπως έτσι:  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/13.png)  
Πατώντας το Install Now, θα σας εμφανίσει μια περίληψη τι θα κάνε με τον δίσκο.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/14.png)  
8\. Επιλέξτε την ζώνη ώρας.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/15.png)  
9\. Και την γλώσσα πληκτρολογίου.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/16.png)  
10\. Ήρθε η ώρα να εισάγετε το όνομα χρήστη και συνθηματικό.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/18.png)  
11\. Και τώρα είναι η ώρα της αναμονής...  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/19.png)  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/20.png)  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/21.png)  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/22.png)  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/23.png)  
12\. Και μόλις τελειώσει, θα σας ενημερώσει για επανεκκίνηση.  
  
![Εγκατάσταση Antergos](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/24.png)  
**PACMANXG**  
Όπως είπα στην αρχή, αυτό που μου άρεσε στην διανομή (εκτός της γραφικής εγκατάστασης), ήταν το εργαλείο PacmanXG (στο ARCH μπορείτε να το βρείτε μέσα στο AUR).  
  
Δείτε την αρχική οθόνη του.  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/25.png)  
Τι μπορούμε να κάνουμε;  
  
1\. Package Management: Είναι ότι πιο κοντινό στο synaptic ή στο yast (προσθαφαίρεση προγραμμάτων). Αναζητείτε το πακέτο και το εγκαθιστάτε.  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/26.png)  
2\. Tasks: Περιέχει πολλές ενέργειες. Μπορείτε να κάνετε ενημέρωση της διανομής, είτε από τα επίσημα, είτε από το AUR.  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/27.png)  
3\. News: Καλό είναι να ενημερώνεστε για τα νέα πακέτα σε περίπτωση που υπάρξει κάποιο πρόβλημα, θα το αναφέρουν στα νέα (ώστε να το διορθώσετε όπως προτείνουν).  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/28.png)  
4\. Logs: Παρέχει ένα εύκολο τρόπο ανάγνωσης του ιστορικού.  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/29.png)  
5\. Settings: Περιέχει κάποιες βασικές ρυθμίσεις.  
  
Βασικές ρυθμίσεις εμφάνισης.  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/30.png)  
Προεπιλεγμένα προγράμματα για βασικές λειτουργίες.  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/31.png)  
Ρύθμιση του pacman.conf  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/32.png)  
Ρϋθμιση της λίστας των αποθετηρίων.  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/33.png)  
Ρυθμίσεις για το AUR.  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/34.png)  
6\. Σφάλματα: Σας εμφανίζει τι σφάλματα υπάρχουν ώστε να τα διορθώσετε για καλύτερη λειτουργία του υπολογιστή σας.  
  
![PacmanXG](https://dl.dropboxusercontent.com/u/20413076/arch/antergos/35.png)
