---
title: "Πως να εγκαταστήσετε το ONLYOFFICE στο Nextcloud χωρίς δάκρυα"
date: 2018-10-31T12:22:00Z
lastmod: 2018-10-31T12:22:02.671Z
slug: "onlyoffice-nextcloud"
categories:
  - "nextcloud"
  - "docker compose"
  - "docker"
  - "onlyoffice"
featured_image: "/images/onlyoffice/onlyoffice-logo.png"
author: "Efstathios Iosifidis"
---

[![ONLYOFFICE](/images/onlyoffice/onlyoffice-logo.png)](<https://www.onlyoffice.com/>)  
Σε προηγούμενο άρθρο είδαμε την ύπαρξη του [ONLYOFFICE](</2018/09/onlyoffice.html>). Καλό ως εφαρμογή για desktop υπολογιστές, όμως η μεγάλη δύναμή του είναι στο Cloud. Γνώρισα την ομάδα του [ONLYOFFICE στο συνέδριο Nextcloud 2018](</2018/09/nextcloud-conference-2018.html>). Δοκίμασα την desktop έκδοση και τώρα ήρθε η ώρα να δοκιμάσω και την server έκδοση.  
  
  

## **Περί του Docker Compose**

  
Το Compose είναι ένα εργαλείο που παρέχεται από το Docker για την απλοποίηση της ανάπτυξης εφαρμογών πολλαπλών κοντέινερ. Με τη χρήση του, μπορείτε να εγκαταστήσετε και να εκτελέσετε [Nextcloud](<https://nextcloud.com/>) και ONLYOFFICE με τις απαιτούμενες εξαρτήσεις, όλα μαζί ταυτόχρονα.  
  
Το Docker Compose είναι διαθέσιμο για Linux, Windows και Mac. Για οδηγίες εγκατάστασης, ανατρέξτε στην [επίσημη τεκμηρίωσή](<https://docs.docker.com/compose/install/#install-compose>) της.  
  
  

## **Διαδικασία εγκατάστασης βήμα προς βήμα**

  
Κάντε λήψη της τελευταίας έκδοσης docker-onlyoffice-nextcloud από το αποθετήριο με τις ακόλουθες εντολές:  
  
```bash
git clone --recursive https://github.com/ONLYOFFICE/docker-onlyoffice-nextcloud
```
  
cd docker-onlyoffice-nextcloud  
  
```bash
git submodule update --remote
```
  
Εκτελέστε το Docker Compose:  
  
docker-compose up -d  
  
Ανοίξτε τον browser στο Nextcloud. Εισαγάγετε τη διεύθυνση διακομιστή και ακολουθήστε τις οδηγίες του οδηγού εγκατάστασης για να επιλέξετε ένα όνομα λογαριασμού διαχειριστή και έναν κωδικό πρόσβασης.  
  
Για να ολοκληρώσετε την εγκατάσταση, επιστρέψτε στο φάκελο που έχετε κατεβάσει και εκτελέστε το script **set_configuration.sh** :  
  
bash set_configuration.sh  
  
Τέλος επανεκκινήστε τη σελίδα.  
  
Αυτό είναι όλο! Τώρα μπορείτε να αρχίσετε να επεξεργάζεστε και να συνεργάζεστε στα έγγραφά σας που είναι αποθηκευμένα στο _Nextcloud_ με την επιλογή **Open in ONLYOFFICE** που εμφανίζεται στο μενού αρχείων. Για να δημιουργήσετε ένα νέο έγγραφο κειμένου, υπολογιστικό φύλλο ή παρουσίαση, απλώς κάντε κλικ στο κουμπί **+** στο επάνω μέρος της διεπαφής _Nextcloud_ και επιλέξτε έναν κατάλληλο τύπο αρχείου.  
  
Περισσότερες πληροφορίες μπορείτε να βρείτε στην τεκμηρίωση [API του ONLYOFFICE](<https://api.onlyoffice.com/>). Για οποιεσδήποτε ερωτήσεις, επισκεφθείτε το [φόρουμ των προγραμματιστών](<http://dev.onlyoffice.org/>) ή αφήστε τα σχόλιά σας στο [αγγλικό άρθρο](<http://www.onlyoffice.com/blog/2018/08/how-to-deploy-onlyoffice-with-nextcloud-effortlessly/>).  
  
  

## **Δοκιμή του ONLYOFFICE στο Nextcloud**

  
  
Εάν δεν πειστήκατε ακόμα, μπορείτε να δοκιμάσετε το ONLYOFFICE. Καταρχήν πρέπει να κάνετε μια εγγραφή στην σελίδα  
  
<https://nextcloud.onlyoffice.com/registration>  
όπου θα σας σταλεί ένα mail με τους κωδικούς σας. Στη συνέχεια μπορείτε να εισέλθετε και να δοκιμάσετε την χρήση του ONLYOFFICE.  
  
  
Επίσης μπορείτε να δείτε ένα βίντεο πως να συνδέσετε το ONLYOFFICE στο Nextcloud μέσω την επίσημης εφαρμογής από το [app store του Nextcloud](<https://apps.nextcloud.com/apps/onlyoffice>) σε περίπτωση που τα έχετε στημένα σε διαφορετικούς servers.  
  

<iframe width="560" height="315" src="https://www.youtube.com/embed/vN9v9sJ0HVw" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

  
  
ΠΗΓΗ (τροποποιημένο)  
<http://www.onlyoffice.com/blog/2018/08/how-to-deploy-onlyoffice-with-nextcloud-effortlessly/>
