---
title: "Αποθήκευση Docker στο home"
date: 2025-02-01T18:53:00Z
lastmod: 2025-02-01T18:53:14.855Z
draft: true
slug: "αποθήκευση-docker-στο-home"
author: "Efstathios Iosifidis"
---

Για να αποθηκεύσετε το Docker image στο φάκελο /home/user σας, μπορείτε να χρησιμοποιήσετε την εντολή docker save με την απόλυτη διαδρομή προς τον φάκελο που θέλετε. Η εντολή θα μοιάζει κάπως έτσι: bash Copy docker save -o /home/user/documentserver.tar onlyoffice/documentserver-de Εδώ είναι η εξήγηση της εντολής: docker save: Η εντολή για να αποθηκεύσετε ένα Docker image σε ένα αρχείο. -o /home/user/documentserver.tar: Καθορίζει το όνομα και τη θέση του αρχείου εξαγωγής. Σε αυτήν την περίπτωση, το αρχείο θα αποθηκευτεί στο /home/user με το όνομα documentserver.tar. onlyoffice/documentserver-de: Το όνομα του Docker image που θέλετε να αποθηκεύσετε. Αφού εκτελέσετε αυτήν την εντολή, το Docker image θα αποθηκευτεί στο /home/user/documentserver.tar. Εάν ο φάκελος /home/user δεν υπάρχει ή αντιμετωπίζετε προβλήματα με τα δικαιώματα, βεβαιωθείτε ότι έχετε τα απαραίτητα δικαιώματα για να γράψετε σε αυτόν τον φάκελο. Μπορείτε να ελέγξετε τα δικαιώματα και να δημιουργήσετε τον φάκελο αν χρειαστεί: bash Copy mkdir -p /home/user chmod 755 /home/user Επίσης, αν χρειαστεί να εκτελέσετε την εντολή docker save με δικαιώματα υπερχρήστη (root), μπορείτε να προσθέσετε sudo στην αρχή της εντολής: bash Copy sudo docker save -o /home/user/documentserver.tar onlyoffice/documentserver-de Αυτό θα σας ζητήσει τον κωδικό πρόσβασής σας και θα εκτελέσει την εντολή με δικαιώματα υπερχρήστη.
