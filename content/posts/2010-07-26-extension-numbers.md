---
title: "Προσθήκη extension numbers"
date: 2010-07-26T23:38:00Z
lastmod: 2017-10-14T10:41:42.395Z
slug: "extension-numbers"
categories:
  - "τηλεφωνικό κέντρο"
  - "elastix"
featured_image: "https://www.dropbox.com/s/hfuuh90n81hx39o/Isotipo-elastix.png?raw=1"
author: "Efstathios Iosifidis"
---

![](https://www.dropbox.com/s/hfuuh90n81hx39o/Isotipo-elastix.png?raw=1)  
Ποιά η χρησιμότητά του;  
  
Μπορεί να χρησιμοποιηθεί σε συσκευές VOIP, προγράμματα softphones (zoiper, SJ phone κλπ) ή οποιαδήποτε άλλη συσκευή που δέχεται ανάλογες ρυθμίσεις.  
Ουσιαστικά με αυτό δημιουργείτε χρήστες που θα επικοινωνούν μεταξύ τους.  
  
Διαδικασία.  
1\. Καταρχήν μετακινηθείτε στο PBX>Extensions. Επιλέξτε SIP Device και πατήστε Submit.  
  
![](https://www.dropbox.com/s/qojgeteagbivwgi/1.jpg?raw=1)  
  
2\. Στη συνέχεια δώστε εναν αριθμό. Αυτός ο αριθμός θα είναι το username το οποίο κάποιος θα μπορεί να καλεί μέσω του κέντρου. Αν αφήσετε το βελάκι επάνω στο όνομα, θα εμφανίσει πληροφορίες για το τι πεδίο είναι.  
  
![](https://www.dropbox.com/s/w0rllqztq049mqg/2.jpg?raw=1)  
  
3\. Θα πρέπει να βάλετε ενα username το οποίο θα φαίνεται σαν αναγνωριστικό κατά την κλήση σας.  
  
![](https://www.dropbox.com/s/a91wffj4eeonrve/3.jpg?raw=1)  
  
4\. Δώστε εναν κωδικό και πατήστε Submit στο τέλος της σελίδας.  
  
![](https://www.dropbox.com/s/t847xsqxsftk7hx/4.jpg?raw=1)  
  
5\. Για να ολοκληρωθεί η διαδικασία, πρέπει να το Apply configuration changes here.  
  
![](https://www.dropbox.com/s/y8w3xbtdzmycc80/5.jpg?raw=1)  
  
6\. Τώρα θα πρέπει να χρησιμοποιήσετε ενα πρόγραμμα VOIP για την δοκιμή. Εγώ χρησιμοποίησα το [Zoiper](<http://www.zoiper.com>). Απλό αλλά κάνει την δουλειά που το θέλω.  
  
![](https://www.dropbox.com/s/tl05w2iezz2e3s5/6.jpg?raw=1)  
  
Αφού έβαλα τις ρυθμίσεις που δώσαμε παραπάνω, πατάμε ΟΚ.  
  
7\. Πατώντας το Register, θα φανεί ότι το πρόγραμμα έχει συνδεθεί με τον server και μπορεί να κάνει κλήσεις.  
  
![](https://www.dropbox.com/s/ecg7nfuu96dnuj2/7.jpg?raw=1)  
  
8\. Για να μπορούμε να επικοινωνούμε και εκτός εσωτερικού δικτύου, θα πρέπει να κάνουμε τις εξής διαδικασίες:  
  
α. Να γραφτούμε στην υπηρεσία [Dyndns](<http://www.dyndns.com>). Αφού γραφτούμε, πρέπει να βάλουμε τις ρυθμίσεις στο ρουτεράκι μας.  
  
![](https://www.dropbox.com/s/91zm6yfcgryuf1v/dyndns.jpg?raw=1)  
  
β. Να κάνουμε Port Forward στο ρουτεράκι μας. Οι πόρτες θα είναι:  
  

    
    
    5060-5070 UDP (sip protocol Σηματοδοσια)
    16384-16482 UDP (rtp protocol Media για μεταδωση φωνης)
    4569 TCP_UDP (IAX,IAX2 asterisk protocol)

  
  
![](https://www.dropbox.com/s/jbg4thnojgduwr1/portforward.jpg?raw=1)  
  
Αφού γίνουν τα παραπάνω, θα μπορείτε να ελέξετε αν τα 2 extensions που έχετε προσθέσει, λειτουργούν (βρίσκονται on-line).  
  
![](https://www.dropbox.com/s/u7z4ngzo3mudylp/panel.jpg?raw=1)  
  
Μπορείτε να δείτε και το βίντεο:  
  

<iframe width="560" height="315" src="https://www.youtube.com/embed/TyfJdlbg4FA" frameborder="0" allowfullscreen></iframe>
