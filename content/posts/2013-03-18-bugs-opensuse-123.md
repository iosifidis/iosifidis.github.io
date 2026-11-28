---
title: "Προβλήματα (bugs) και λύσεις στην openSUSE 12.3"
date: 2013-03-18T19:57:00.001Z
lastmod: 2013-04-28T07:51:16.549Z
slug: "bugs-opensuse-123"
categories:
  - "yast"
  - "12.3"
  - "αλλαγή γλώσσας"
  - "yast-qt"
  - "opensuse-gr"
  - "yast-gtk"
  - "Gnome"
featured_image: "http://dl.dropbox.com/u/20413076/owncloud/raspberry/opensuse.png"
author: "Efstathios Iosifidis"
---

[![](http://dl.dropbox.com/u/20413076/owncloud/raspberry/opensuse.png)](<http://www.opensuse.org/>)   
  
Πριν λίγο καιρό είχαμε στα χέρια μας την έκδοση [openSUSE 12.3](<https://news.opensuse.org/2013/03/13/opensuse-12-3-free-open-and-awesome/>). Την [εγκαταστήσαμε](</2013/03/opensuse-123-gnome-36.html>) γεμάτοι χαρά, αλλά με μεγάλη μας λύπη, αντιμετωπίσαμε ορισμένα προβλήματα. Ποια είναι αυτά; Θα δούμε εδώ μερικά και θα δούμε τις προσωρινές λύσεις. Πιθανό να υπάρχουν και άλλα. Θα τα μάθουμε με την χρήση.  
  
_1\. Επιλογή Ελληνικής γλώσσας κατά την εγκατάσταση._  
  
Κατά την εγκατάσταση, αν επιλέξετε Ελληνικά ως γλώσσα εγκατάστασης και πληκτρολογίου, θα έχετε την παρακάτω εικόνα (με κόκκινο είναι τα σφάλματα):  
  
![openSUSE 12.3 language bug](http://dl.dropbox.com/u/20413076/opensuse/12.3/bugs/language.jpg)   
  

<!--more-->

Τελευταία έκδοση που η Ελληνική γλώσσα έμπαινε από την αρχή ήταν η έκδοση 11.4. Από τις εκδόσεις 12.1 και μετά αντιμετώπιζα το ίδιο πρόβλημα. Το ανέφερα στις λίστες και στο wiki αλλά μάλλον δεν ασχολήθηκε κανείς. Πρόσφατα το ανέφερα ως bug στο [BUGZILLA](<https://bugzilla.novell.com/show_bug.cgi?id=807013>). Μάλιστα κάποιος ανέφερε ότι αυτό παίζει να είναι [32bit bug](<https://bugzilla.novell.com/show_bug.cgi?id=683292>) μόνο. Δεν είχα 64bit σύστημα να το δοκιμάσω. Επίσης το εγκατέστησα και από DVD, μπας και αλλάζει στα Ελληνικά αλλά μ την ίδια τύχη.  
  
Η λύση στο συγκεκριμένο πρόβλημα είναι η επιλογή Αγγλικής γλώσσας στην αρχή:  
  
![openSUSE 12.3 choose English](http://dl.dropbox.com/u/20413076/opensuse/12.3/bugs/language_solution_1.jpg)   
  
Όταν εγκατασταθεί πλήρως το σύστημά σας, αλλάξτε την γλώσσα μέσα από το YaST (όπως φαίνεται παρακάτω):  
  
![openSUSE 12.3 YaST change language](http://dl.dropbox.com/u/20413076/opensuse/12.3/bugs/language_solution_2.jpg)   
  
Αποσυνδεθείτε και συνδεθείτε ξανά. Στη συνέχεια από το System Settings (GNOME), προσθέστε Ελληνικά.  
  
![openSUSE 12.3 System Settings change language](http://dl.dropbox.com/u/20413076/opensuse/12.3/bugs/language_solution_3.jpg)   
  
Αποσυνδεθείτε και συνδεθείτε ξανά.  
  
Τώρα θα τα βλέπετε όλα Ελληνικά.  
Σε περίπτωση που κάνατε το λάθος και εγκαταστήσατε από την αρχή Ελληνικά, πρέπει να μπείτε στο YaST, να το γυρίσετε στα Αγγλικά, αποσύνδεση και επανασύνδεση. Στη συνέχεια, θα κάνετε την παραπάνω διαδικασία για να μπουν τα Ελληνικά.  
  
_2\. Εναλλαγή γλώσσας ALT+Shift στο GNOME._  
  
Στο GNOME 3.6, δεν χρησιμοποιείται το Shift για αλλαγή γλώσσας. Δυστυχώς έχουν αλλάξει αρκετές επιλογές και δεν υπάρχει η ρύθμιση μέσα από το System Settings>Keyboard. Αυτό πρέπει να γίνει μέσα από το gnome-tweek-tool. Θα πάτε στο **Πληκτρολόγηση (Typing)** και ρυθμίστε το **Modifiers-only input sources** να είναι Alt Shift όπως στην εικόνα.  
  
![openSUSE 12.3 Alt Shift Solution](http://dl.dropbox.com/u/20413076/opensuse/12.3/bugs/shift_solution.jpg)   
  
Αυτό το πρόβλημα είναι του GNOME. Την ίδια λύση δίνουν και στο [Fedora 18](<http://fedora-gr.blogspot.gr/2013/02/gnome-36.html>). Αν δεν κάνω λάθος, το έχουν δηλώσει και στο [bugzilla](<https://bugzilla.redhat.com/show_bug.cgi?id=873849>) αλλά είναι πρόβλημα του GNOME και όχι κάποιας διανομής.  
  
_3\. Κατάρρευση του yast-gtk._  
  
Όπως πιθανό να γνωρίζετε, χρησιμοποιώ GNOME. Το GNOME χρησιμοποιεί το yast-gtk. Δοκίμασα να εγκαταστήσω τα codecs με την χρήση ymp αρχείου από την παρακάτω διεύθυνση.  
  
<http://opensuse-community.org/codecs-gnome.ymp>  
  
Το αποτέλεσμα που πήρα ήταν η παρακάτω οθόνη:  
  
![openSUSE 12.3 yast-gtk bug](http://dl.dropbox.com/u/20413076/opensuse/12.3/bugs/yast2-problem.jpg)   
  
Το ίδιο πρόβλημα εμφάνισε και φίλος όταν έκανε εγκατάσταση προγραμμάτων και τελικά το αντικατέστησε με το KDE. Ψάχνοντας το BUGZILLA, βρήκα το σφάλμα [808076](<https://bugzilla.novell.com/show_bug.cgi?id=808076>) καθώς και το [779821](<https://bugzilla.novell.com/show_bug.cgi?id=779821>).  
  
Σκέφτηκα λοιπόν να αντικαταστήσω το yast-gtk με το yast-qt. Οι φίλοι με KDE μου λένε ότι σε αυτούς δουλεύει μια χαρά. Αντικατέστησα μέσα από το yast, το pattern-gnome-yast με το pattern-kde4-yast και μετά από επανεκκίνηση, δοκίμασα να εγκαταστήσω τα codecs αλλά πήρα το ίδιο αποτέλεσμα. Την λύση την βρήκα στο [forum](<http://forums.opensuse.org/english/get-technical-help-here/how-faq-forums/advanced-how-faq-read-only/440589-switch-yast-interface-qt.html>) μετά από παρότρυνση φίλου. Ανοίγω λοιπόν το yast και το **etc/sysconfig** και μπήκα στο **system/yast2/wanted_GUI** και επιλέγω qt.  
  
![openSUSE 12.3 yast-gtk bug](http://dl.dropbox.com/u/20413076/opensuse/12.3/bugs/yast2-solution.jpg)   
  
Εναλλακτικά μπορείτε να επιλέξετε και ncurses και θα ανοίγει στο τερματικό. Με αυτόν τον τρόπο δεν θα έχετε καμία κατάρρευση.  
Μετά από αυτό, δοκίμασα να εγκαταστήσω τα codecs και εγκαταστάθηκαν με επιτυχία.
