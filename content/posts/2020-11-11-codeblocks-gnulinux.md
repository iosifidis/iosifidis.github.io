---
title: "Εγκατάσταση Code::Blocks σε διανομές GNU/Linux και ρυθμίσεις (αλλαγή θέματος, ρυθμίσεις τερματικού)"
date: 2020-11-11T08:57:00.008Z
lastmod: 2021-02-24T13:12:04.579Z
slug: "codeblocks-gnulinux"
categories:
  - "Ubuntu"
  - "C++"
  - "Arch Linux"
  - "C"
  - "ρυθμίσεις"
  - "Linux Mint"
  - "code::blocks"
  - "codeblocks"
  - "Debian"
  - "openSUSE"
  - "flatpak"
  - "opensuse-gr"
  - "εγκατάσταση"
featured_image: "/images/opensuse/code-blocks.png"
author: "Efstathios Iosifidis"
---

![Code::Blocks](/images/opensuse/code-blocks.png) Το [Code::Blocks](<http://www.codeblocks.org/>) είναι ένα δωρεάν εργαλείο με περιβάλλον ανάπτυξης κώδικα C, C ++ και Fortran, κατασκευασμένο για να ικανοποιεί τις πιο απαιτητικές ανάγκες των χρηστών του. Είναι σχεδιασμένο να είναι πολύ επεκτάσιμο και πλήρως διαμορφώσιμο.   
  
Στο Code::Blocks μπορούν να ενεργοποιηθούν πολλά πρόσθετα. Για παράδειγμα, η λειτουργία μεταγλώττισης και εντοπισμού σφαλμάτων παρέχεται ήδη από πρόσθετα!   
  
Εδώ θα δούμε πως εγκαθιστάτε το Code::Blocks πολύ εύκολα σε διανομές Linux. Για αρχή, υπάρχει η ιστοσελίδα [λήψεων εδώ](<http://www.codeblocks.org/downloads/binaries>).  
  

### Εγκατάσταση με χρήση flatpak

Η πιο σίγουρη λύση για εγκατάσταση είναι μέσω του [flatpak](</categories/flatpak/>).  
Ανοίξτε τερματικό και εκτελέστε την εντολή: sudo flatpak install org.codeblocks.codeblocks   

### Εγκατάσταση σε openSUSE

Στο openSUSE η εγκατάσταση είναι πολύ απλή. Θα χρησιμοποιήσετε την τεχνολογία 1-click-install. Μετακινηθείτε στην σελίδα:   
  
<https://software.opensuse.org/package/codeblocks>   
  
Εκεί επιλέξτε την έκδοση που έχετε εγκατεστημένη (μπορείτε να πατήσετε και εδώ επάνω στην έκδοσή σας): 

  * [openSUSE Tumbleweed](<https://software.opensuse.org/ymp/devel:tools:ide/openSUSE_Factory/codeblocks.ymp?base=openSUSE%3AFactory&query=codeblocks>)
  * [openSUSE Leap 15.2](<https://software.opensuse.org/ymp/devel:tools:ide/openSUSE_Leap_15.2/codeblocks.ymp?base=openSUSE%3ALeap%3A15.2&query=codeblocks>)

Και θα ανοίξει ένα ymp αρχείο, θα προσθέσει το αποθετήριο **devel:tools:ide** , από όπου θα γίνει η εγκατάσταση του Code:Blocks.   
  
Εναλλακτικά με τερματικό, μπορείτε να χρησιμοποιήσετε τις εντολές:  
  
\- Για openSUSE Leap 15.2: su -  

```bash
zypper ar http://download.opensuse.org/repositories/devel:/tools:/ide/openSUSE_Leap_15.2/ devel:tools:ide
zypper in codeblocks
```

### Εγκατάσταση σε Arch Linux

Ανοίξτε το τερματικό και πληκτρολογήστε: sudo pacman -S codeblocks   

### Εγκατάσταση σε Ubuntu/Linux Mint

Σε Ubuntu, θα βρείτε τα πάντα στην διεύθυνση <https://launchpad.net/~codeblocks-devs>. Μάλιστα εντύπωση που έκανε που το διατηρεί Ελληνας.  
  
Εδώ θα πρέπει να προσθέσετε το αποθετήριο και μετά να κάνετε μια ενημέρωση των αποθετηρίων, καταλήγοντας στην εγκατάσταση με τις παρακάτω εντολές: sudo add-apt-repository ppa:codeblocks-devs/release  

```bash
sudo apt-get update
sudo apt-get install codeblocks codeblocks-contrib
```
  
Ελπίζουμε να μην βρήκατε ιδιαίτερα δύσκολη την εγκατάσταση του Code::Blocks.  
![Code::Blocks](/images/opensuse/codeblocks.png) Αφού εγκαταστήσαμε το Code::Blocks και γράψαμε τους πρώτους κώδικες σε C, επόμενη κίνηση ήταν να βρούμε ένα όμορφο χρώμα για τα παράθυρά μας, που να ταιριάζει και να μην κουράζει το μάτι. Δυστυχώς από τα υπάρχοντα, δεν μου άρεσε κάποιο, οπότε ξεκίνησε το ψάξιμο για αλλαγή του θέματος.  
  
Στο αρχείο [default.conf](<https://github.com/yjzzjy4/Codeblocks-themes>), έχει πολλά θέματα, όμως που έπρεπε νααποθηκευτούν; Όπως είδατε, υπάρχουν δυο τρόποι.  
  
1\. Εάν το εγκαταστήσετε από το πακέτο ή αποθετήριο της διανομής σας, τότε μπορείτε να αποθηκεύσετε το αρχείο **default.conf** στον φάκελο όπως βλέπετε παρακάτω:  
# Κρατήστε αντίγραφο ασφαλείας  
cp ~/.codeblocks/default.conf ~/.codeblocks/default.conf.bak  
  
# Αντιγράψτε το αρχείο default.conf από τον φάκελο που το κατεβάσατε, στον παρακάτω φάκελο  
cp default.conf ~/.codeblocks/   
2\. Εάν το εγκαταστήσετε από το αποθετήριο flatpak, τότε ο φάκελος είναι διαφορετικός. Αποθηκεύστε το αρχείο **default.conf** στον φάκελο όπως βλέπετε παρακάτω:  
# Κρατήστε αντίγραφο ασφαλείας  
cp ~/.var/app/org.codeblocks.codeblocks/config/codeblocks/default.conf ~/.var/app/org.codeblocks.codeblocks/config/codeblocks/default.conf.bak  
  
# Αντιγράψτε το αρχείο default.conf από τον φάκελο που το κατεβάσατε, στον παρακάτω φάκελο  
cp default.conf ~/.var/app/org.codeblocks.codeblocks/config/codeblocks/   
Mετακινηθείτε στο _Settings- >Editor->Syntax highlighting->Colour theme_. Ορίστε το στο επιθυμητό θέμα.  
  
Τέλος, για να φαίνονται λίγο μεταλύτερα τα γράμματα στο τερματικό, μετακινηθείτε το **Settings >Environment** και στο _Terminal to launch console programs_ και αλλάξτε το στο παρακάτω:  
xterm -fa 'Monospace' -fs 12 -bg black -fg white -geometry 132x50 -T $TITLE -e   
  
Θα μεγαλώσουν τα γράμματα (αλλάξτε το μέγεθος 12) αλλά και το παράθυρο.
