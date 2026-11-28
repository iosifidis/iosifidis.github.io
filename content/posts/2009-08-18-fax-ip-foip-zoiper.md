---
title: "Αποστολή FAX μέσω IP (FOIP) με το zoiper"
date: 2009-08-18T20:44:00Z
lastmod: 2012-09-10T19:41:16.688Z
slug: "fax-ip-foip-zoiper"
categories:
  - "VOIP"
  - "FOIP"
  - "Fax"
featured_image: "/images/000webhost/foip/t38%20synaptic.jpg"
author: "Efstathios Iosifidis"
---

Καταρχήν να πούμε τί είναι το Fax over IP (FOIP).  
FOIP σημαίνει Fax over IP και αναφέρεται στη διαδικασία αποστολής και λήψης φαξ μέσω δικτύου VOIP. Το Fax over IP λειτουργεί μέσω Τ38 και απαιτεί πύλη VOIP ικανή για Τ38, καθώς και συσκευή φαξ, κάρτα φαξ και λογισμικό φαξ ικανά για Τ38.  
  
Τί θα χρειαστούμε:  
  
1\. Εγκαταστήστε από το Synaptic το t38modem (δείτε την φωτογραφία):  
  
![](/images/000webhost/foip/t38%20synaptic.jpg)  
  
2\. Κατεβάστε το [zoiper](<http://www.zoiper.com/>). Το zoiper είναι ένα μικρό-απλό VOIP προγραμματάκι. Κατεβάστε το από την σελίδα [download](<http://www.zoiper.com/zlinux.php>). Εμείς θα χρειαστούμε το αρχείο [zoiper211-linux.tar.gz](<http://www.zoiper.com/downloads/free/linux/zoiper211-linux.tar.gz>). Όταν κατέβει, σε τερματικό δώστε:  
  
tar zxf zoiper211-linux.tar.gz  
  
και για να το τρέξετε δώστε:  
  
./zoiper  
  
και θα ανοίξει το πρόγραμμα:  
  
![zoiper](/images/000webhost/foip/zoiper_screenshot_new3.jpg)  
  
Για περισσότερες πληροφορίες, μπορείτε να δείτε και το [Zoiper Free manual](<http://www.zoiper.com/downloads/Zoiper_2.0_Free_Manual.pdf>).  
  
Πατώντας το κλειδάκι, θα εμφανιστούν οι ρυθμίσεις. Εκεί θα πρέπει να εγγράψετε τον [b]VOIP[/b] λογαριασμό σας.  
  
ΠΩΣ ΣΤΕΛΝΩ ΦΑΞ  
  
1\. Ετοιμάστε το έγγραφο που θέλετε να στείλετε και σώστε το ως TIFF.  
  
2\. Ανοίξτε το zoiper και γράψτε τον αριθμό που θέλετε να στείλετε το fax.  
  
3\. Πατήστε το εικονιδιάκι (όπως την εικόνα) που θα σας δείξει Send fax.  
  
![zoiper2zoiperfax](/images/000webhost/foip/zoiper2zoiperfax.gif)  
  
4\. Στη συνέχεια θα πρέπει να βρείτε το αρχείο TIFF που δημιουργήσατε στο 1ο βήμα.  
  
Περιμένετε να στείλει το fax.  
  
ΠΡΟΣΟΧΗ: Εαν ο αποδέκτης υποστηρίζει T.38 faxes θα σας δώσει την πληροφορία "Starting fax page" και θα ξεκινήσει η αποστολή φαξ. Αν δεν υποστηρίζει T.38 faxes, θα σας δείξει το μήνυμα "Media not supported".  
  
Πηγές:  
[Zoiper Free manual](<http://www.zoiper.com/downloads/Zoiper_2.0_Free_Manual.pdf>)  
[Sending Fax from Zoiper to Zoiper using T.38](<http://www.asteriskguru.com/tutorials/zoiper2zoiperfaxt38.html>)
