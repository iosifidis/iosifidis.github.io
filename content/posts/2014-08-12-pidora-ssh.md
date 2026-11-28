---
title: "Pidora και έναρξη με SSH για χρήση χωρίς γραφικό"
date: 2014-08-12T09:46:00Z
lastmod: 2014-08-12T09:46:46.578Z
slug: "pidora-ssh"
categories:
  - "raspberry"
  - "server"
  - "fedora"
  - "pidora"
  - "SSH"
  - "remix"
  - "raspberry pi"
featured_image: "http://zenit.senecac.on.ca/wiki/imgs/thumb/Pidora-horizontal.png/300px-Pidora-horizontal.png"
author: "Efstathios Iosifidis"
---

[![Pidora](http://zenit.senecac.on.ca/wiki/imgs/thumb/Pidora-horizontal.png/300px-Pidora-horizontal.png)](<http://www.pidora.ca/>)  
Όπως οι περισσότερες διανομές, η διανομή Fedora δεν θα μπορούσε να λείπει από το πολυδιαφημισμένο Raspberry Pi. Είχα γράψει στο παρελθόν για το [remix](</2012/08/fedora-raspberry-remix-raspberry-pi.html>). Από τότε, έως τώρα, έχουν αλλάξει αρκετά.  
  
Καταρχήν, μπορείτε να βρείτε το [αρχείο img](<http://www.pidora.ca/pidora/releases/>). Η τρέχουσα [έκδοση είναι η 20](<http://www.pidora.ca/pidora/releases/20/images/>).  
  
Τα [περισσότερα project](</categories/raspberry-pi/>) που έχετε δει στο blog μου, αφορούν πρόσβαση με τερματικό. Αλλά στο Pidora, εκ πρώτης όψεως, δεν υπάρχει αυτή η επιλογή.  
  
Και όμως, μετά από λίγο ψάξιμο, δεν ήταν τιποτα.  
  
1\. Αρχικά κατεβάστε και εγγράψτε την κάρτα σας μέσω τερματικού ή γραφικού περιβάλλοντος (όπως το περιγράφω στην [προηγούμενη δημοσίευση](</2012/08/fedora-raspberry-remix-raspberry-pi.html>)).  
  
2\. Στη συνέχεια, δημιουργήστε ένα αρχείο με το όνομα **headless** μέσα στο partition **ΒΟΟΤ******(είτε με το nano, είτε με το gedit).  
  
3\. Γράψτε τα παρακάτω:  
  
IPADDR=192.168.1.100  
NETMASK=255.255.255.0  
GATEWAY=192.168.1.1  
RESIZE  
SWAP=512  
  
Να εξηγήσουμε:  
* Η 192.168.1.100 θα είναι η στατική σας διεύθυνση. Θα μπείτε με...  
  
ssh root@192.168.1.100  
  
και κωδικό **raspberrypi******  
* Το GETEWAY είναι η διεύθυνση του router σας.  
* Με την εντολή RESIZE μεγαλώνετε το partition root σε περίπτωση που έχετε μεγαλύτερη κάρτα από 2GB. Καλό είναι να το κάνετε εάν πχ δεν έχετε σκοπό να δημιουργήσετε άλλο partition για αποθηκευτικό χώρο.  
* Η SWAP δημιουργεί μνήμη swap.  
  
Μπορούμε να το αφήσουμε κενό το αρχείο, οπότε θα τρέχει ο DHCP.  
Εάν δεν θυμάστε τι κάνατε, ή έχετε ενεργό το DHCP, όταν ανοίξει το Raspberry Pi, θα διαβάσει την IP στα ακουστικά ή ηχεία που έχετε συνδεδεμένα στο Raspberry Pi.  
  
4\. Τώρα εκκινήστε το Raspberry Pi και μπείτε με τερματικό.  
  
Δείτε ένα βίτεο:  

<iframe width="420" height="315" src="//www.youtube.com/embed/ALUAmw6Mz_o" frameborder="0" allowfullscreen></iframe>

  
Περισσότερα δείτε στο [Pidora-Headless-Mode](<http://zenit.senecac.on.ca/wiki/index.php/Pidora-Headless-Mode>) καθώς και ένα ολοκληρωμένο [βίντεο δημιουργίας](<https://www.youtube.com/watch?v=BI0LA2EIw_E>) της κάρτας.
