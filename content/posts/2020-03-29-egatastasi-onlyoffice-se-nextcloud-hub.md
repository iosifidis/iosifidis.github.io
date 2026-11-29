---
title: "Πως να εγκαταστήσετε το ONLYOFFICE στο Nextcloud Hub"
date: 2020-03-29T10:06:00Z
lastmod: 2020-03-29T10:06:03.582Z
slug: "egatastasi-onlyoffice-se-nextcloud-hub"
categories:
  - "nextcloud"
  - "Nextcloud Hub"
  - "onlyoffice"
featured_image: "/images/onlyoffice/Univention-appliances-Nextcloud-ONLYOFFICE.jpg"
author: "Efstathios Iosifidis"
---

![Nextcloud και ONLYOFFICE](/images/onlyoffice/Univention-appliances-Nextcloud-ONLYOFFICE.jpg)  
Μια μεγάλη έκπληξη που παρουσιάστηκε με το Nextcloud Hub ήταν η σουίτα γραφείου [ONLYOFFICE](</categories/onlyoffice/>). Η [ενσωμάτωση ONLYOFFICE](<https://nextcloud.com/onlyoffice/>) στο Nextcloud δίνει τη δυνατότητα στους χρήστες να συνεργάζονται σε έγγραφα γραφείου με τα μέλη της ομάδας τους σε πραγματικό χρόνο. Η συμβατότητα με τις μορφές του Microsoft Office σημαίνει τέλεια έγγραφα, κάθε φορά.  
  

## **Τι θα βρείτε στο ONLYOFFICE:**

  

### **Ισχυρός επεξεργαστής υπολογιστικών φύλλων**

Οργανώστε και διαχειριστείτε τα δεδομένα σας online σε αρχεία XLSX, ODS και CSV με πάνω από 400 τύπους και δημιουργήστε πολύχρωμες απεικονίσεις.  
  

### **Όμορφες παρουσιάσεις**

Εκφράστε ιδέες σε όμορφες παρουσιάσεις αποθηκευμένες σε PPTX και ODP ή σε PDF γεμάτες με διαγράμματα, σχήματα και εικόνες.  
  

### **Πλήρης συγγραφή εγγράφων**

Ανοίξτε, επεξεργαστείτε και συνεργαστείτε σε έγγραφα Word, ODT, PDF ή HTML σε πραγματικό χρόνο με ισχυρές δυνατότητες μορφοποίησης και διαμόρφωσης.  
  

<iframe width="560" height="315" src="https://www.youtube.com/embed/nxX_Z6BKySw" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

  

## **Πως να το εγκαταστήσετε;**

  
Σε σύγκριση με την ενσωμάτωση του ONLYOFFICE και Collabora Online, ο νέος κοινοτικός διακομιστής εγγράφων εγκαθίσταται από προεπιλογή σε νέες εγκαταστάσεις του [Nextcloud Hub](<https://nextcloud.com/hub/>) και δεν απαιτεί Docker containers και περίπλοκες ρυθμίσεις διακομιστή μεσολάβησης στον εξυπηρετητή ιστού! Φυσικά, οι υπάρχοντες χρήστες του [Nextcloud](</categories/nextcloud/>) που αναβαθμίζουν από το **Nextcloud 17** μπορούν επίσης να επωφεληθούν από αυτό.  
  

### **Η δημιουργία ενός πλήρως λειτουργικού ONLYOFFICE στο Nextcloud απαιτεί μόνο δύο βήματα:**

  
1\. Εγκαταστήστε την εφαρμογή [Community Document Server](<https://apps.nextcloud.com/apps/documentserver_community>). Χρησιμοποιήστε τις λέξεις αναζήτησης "document" ή "community" στην οθόνη εγκατάστασης της εφαρμογής στο Nextcloud. Για εγκατάσταση από τη γραμμή εντολών, χρησιμοποιήστε:   
  
**occ app: install documentserver_community**  
  
(Σημείωση: η εγκατάσταση θα διαρκέσει λίγο καθώς η εφαρμογή είναι μεγάλη).  
  
![Εγκατάσταση του διακομιστή εγγράφων](/images/onlyoffice/installing-the-community-document-server.png)  
2\. Στη συνέχεια, εγκαταστήστε την εφαρμογή [App OnlyOffice](<https://apps.nextcloud.com/apps/onlyoffice>) Χρησιμοποιήστε την λέξη κλειδί "onlyoffice" στην αναζήτησης της οθόνη εγκατάστασης εφαρμογών στο Nextcloud. Για εγκατάσταση από τη γραμμή εντολών, χρησιμοποιήστε:  
  
**occ app: install onlyoffice**  
  
(Δεν χρειάζεται να ρυθμίσετε τίποτα!).  
  
![Εγκατάσταση εφαρμογής ενσωμάτωσης ONLYOFFICE](/images/onlyoffice/installing-the-ONLYOFFICE-integration-app.png)  
3\. Είστε έτοιμοι!  
  
![Το ONLYOFFICE δουλεύει μετά την εγκατάσταση](/images/onlyoffice/a-working-ONLYOFFICE.png)  

## **Μερικά σημαντικά πράγματα που πρέπει να σημειώσουμε**

  
Ο Community Document Server στοχεύει στην οικιακή χρήση. Όπως και με τον παραδοσιακά εγκατεστημένο Διακομιστή Εγγράφων, μπορεί να αναβαθμιστεί σε [ONLYOFFICE Integration Edition](<https://www.onlyoffice.com/integration-edition-prices.aspx>), μια επεκτάσιμη επιχειρηματική λύση με επαγγελματική τεχνολογική βοήθεια.  
  

  * Ο κοινοτικός διακομιστής εγγράφων δημιουργήθηκε για να διευκολύνει την εγκατάσταση του ONLYOFFICE και να αποφύγετε τη χρήση του Docker. Υποστηρίζει διακομιστές Linux x86-64 που χρησιμοποιούν διανομές με βάση το glibc. Οι χρήστες άλλων συστημάτων πρέπει να εγκαταστήσουν το επίσημο ONLYOFFICE Docker image. Δυστυχώς, αυτή τη στιγμή **δεν υπάρχει υποστήριξη ARM** , ώστε το ONLYOFFICE μα είναι διαθέσιμο και σε Raspberry Pi και παρόμοιες συσκευές.
  * Αν αντιμετωπίσετε κάποιο σφάλμα κατά την προσπάθεια λήψης, μπορεί να προκληθεί από τη λήψη πάρα πολύ καιρό λόγω του μεγέθους της εφαρμογής σε πιο αργές συνδέσεις δικτύου ή όταν ο διακομιστής εφαρμογών είναι αργός. Αν αντιμετωπίσετε αυτό το σφάλμα, μπορείτε να αυξήσετε το χρονικό όριο της PHP του διακομιστή. Αυξήστε το χρονικό όριο στο **php.ini** προσθέτοντας μια γραμμή:  

> max_execution_time = {αριθμός δευτερολέπτων δηλαδή 60 για ένα λεπτό}

.   
Η προεπιλογή είναι συχνά 120 δευτερόλεπτα, δύο λεπτά, τα οποία για λήψη > 300 mb μπορεί να είναι πολύ μικρό διάστημα. Μπορείτε να το ρυθμίσετε σε μεγαλύτερο χρονικό διάστημα, αλλά σας συνιστούμε να επαναφέρετε την προεπιλογή μετά την εγκατάσταση της εφαρμογής. Αναζητούμε άλλους τρόπους να επεξεργαστούμε αυτόν τον περιορισμό για μια μελλοντική έκδοση.
![Σφάλμα λήψης διακομιστή εγγράφων](/images/onlyoffice/error-downloading-the-community-document-server.png)
  * Όπως αναφέρθηκε ήδη, θα πρέπει να εγκαταστήσετε τη σύνδεση ONLYOFFICE (βήμα 2). Απλά κατεβάστε την εφαρμογή από το [App Store](<https://apps.nextcloud.com/apps/onlyoffice>), όλα τα άλλα έχουν προ-ρυθμιστεί.
  * Ο [κοινοτικός διακομιστής εγγράφων](<https://apps.nextcloud.com/apps/documentserver_community>) θα ρυθμιστεί αυτόματα αν δεν έχει ρυθμιστεί κανένας άλλος διακομιστής εγγράφων στις ρυθμίσεις ONLYOFFICE (η "Υπηρεσία επεξεργασίας εγγράφου" είναι κενή). Όλες οι άλλες "Ρυθμίσεις διακομιστή" θα πρέπει να παραμένουν κενές.

  
Εάν αντιμετωπίζετε προβλήματα με τον κοινοτικό διακομιστή εγγράφων, ρίξτε μια ματιά στο [φόρουμ υποστήριξης κοινότητας του Nextcloud](<https://help.nextcloud.com/>).  
  
Πηγή:  
[How to install ONLYOFFICE in Nextcloud Hub](<https://nextcloud.com/blog/how-to-install-onlyoffice-in-nextcloud-hub-and-new-integration-feature>)
