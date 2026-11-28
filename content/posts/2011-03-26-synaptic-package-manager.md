---
title: "Δεν σας δουλεύει ο Synaptic Package Manager; Δεν μπορείτε να αναβαθμίσετε; Διορθώστε το..."
date: 2011-03-26T22:30:00Z
lastmod: 2013-12-30T11:24:46.884Z
slug: "synaptic-package-manager"
categories:
  - "repository speed"
author: "Efstathios Iosifidis"
---

Το ibiblio.org φιλοξενεί αρχεία/πηγές λογισμικού με μηδενικό κόστος. Η διανομή PCLinuxOS έπρεπε τελευταία να μεταφέρει τα αρχεία/πηγές λογισμικού σε διαφορετικούς servers για να εξοικονομίσει $13500 μηνιαίο κόστος σε bandwidth. Λόγω της μετακίνησης, το αρχείο των πηγών λογισμιού άλλαξε. Παρακάτω θα βρείτε το αναβαθμισμένο αρχείο **sources.list** με τις πηγές λογισμικού που δουλεύουν. Σημειώστε ότι η μετακίνηση ήταν πέρα από τον έλεγχο της διανομής PCLinuxOS. Στα επόμενα ISO θα εφαρμοστεί αυτή η αλλαγή. Στο εντομεταξύ μπορείτε να διορθώσετε το Synaptic Package Manager.  
  
<http://distro.ibiblio.org/pclinuxos/synaptic/sources.list>  
  
Αυτό που κατεβάσετε, αποθηκεύστε το ως **root** στον κατάλογο **/etc/apt**.  
  
(Από κονσόλα, μετακινηθείτε εκεί που αποθηκεύσατε το αρχείο και δώστε την εντολή **su -c 'cp -f sources.list /etc/apt/'**)  
  
Εκκινήστε το Synaptic Package Manager, και πιέστε Reload για να λάβετε την τρέχουσα λίστα.  
  
ΑΥΤΟΜΑΤΑ:  
  
Δώστε την εντολή  
  
apt-sources-update.sh -w -s http://distro.ibiblio.org/pclinuxos/synaptic/sources.list
