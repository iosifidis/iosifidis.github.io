---
title: "Script για δημιουργία URL διαμοιρασμού του αρχείου ownCloud από το thunar"
date: 2014-01-05T16:48:00Z
lastmod: 2014-01-05T16:51:07.154Z
slug: "script-url-owncloud"
categories:
  - "dolphin"
  - "nautilus"
  - "thunar"
  - "owncloud"
  - "file manager"
featured_image: "https://dl.dropboxusercontent.com/u/20413076/owncloud/owncloud-logo.png"
author: "Efstathios Iosifidis"
---

![](https://dl.dropboxusercontent.com/u/20413076/owncloud/owncloud-logo.png)   
Αφορμή για το παρόν άρθρο πήρα από την δημοσίευση [The ownCloud Public Link Creator](<http://blog.schiessle.org/2013/12/30/the-owncloud-public-link-creator/>). Η νέα έκδοση ownCloud περιέχει [API με δυνατότητα δημιουργίας διαμοιρασμού](<http://doc.owncloud.org/server/5.0/developer_manual/core/ocs-share-api.html>) αρχείων με επιλογές από εξωτερικές εφαρμογές. Τι θα πει αυτό; Να μπορεί δηλαδή να γίνεται ο χειρισμός του αρχείου μέσα από το πρόγραμμα διαχείρισης αρχείων. Ο δημιουργός του αρχείου, χρησιμοποίησε το Thunar. Μπορείτε να κατεβάσετε το [script και να το δοκιμάσετε](<https://github.com/schiesbn/shareLinkCreator>).  
  
Από ότι λένε στο [σχόλιο 05](<http://blog.schiessle.org/2013/12/30/the-owncloud-public-link-creator/comment-page-1/#comment-84654>), δουλεύει και για το Nautilus (βάλτε το script στο **$HOME/.local/share/nautilus/scripts**), στο [σχόλιο 07](<http://blog.schiessle.org/2013/12/30/the-owncloud-public-link-creator/comment-page-1/#comment-85198>) αναφέρει ότι δουλεύει και στο Dolphin, ενώ τέλος στο [σχόλιο 10](<http://blog.schiessle.org/2013/12/30/the-owncloud-public-link-creator/comment-page-1/#comment-85862>) αναφέρουν ότι δουλεύει και στο nemo.  
  

<!--more-->

![ownCloud Share Link Creator – Context Menu](https://dl.dropboxusercontent.com/u/20413076/owncloud/thunar/context_menu.png)  
  
Εάν ρυθμίσετε μια "προσαρμοσμένη ενέργεια" στο Thunar, βεβαιωθείτε ότι θα περάσετε τις διαδρομές από όλα τα επιλεγμένα αρχεία στο πρόγραμμα με την χρήση της παραμέτρου “%F”. Το πρόγραμμα δέχεται τις απόλυτες διαδρομές των αρχείων. Στην καρτέλα “Appearance and Conditions” ενεργοποιήστε όλους τους τύπους αρχείων και καταλόγων. Μόλις ρυθμίσετε την προσαρμοσμένη ενέργεια, μπορείτε να εκτελέσετε το πρόγραμμα με δεξί πλήκτρο, από το μενού που εμφανίζεται (παραπάνω εικόνα). Το πρόγραμμα δουλεύει για όλους τους τύπους των αρχείων αλλά και των καταλόγων. Μόλις το script εκτελεστεί, θα ανεβάσει τα αρχεία/καταλόγους στο ownCloud και στη συνέχεια θα δημιουργήσει το URL που θα διαμοιράσετε τα αρχεία/καταλόγους. Αυτός ο σύνδεσμος θα αντιγραφεί στο πρόχειρο και θα εμφανιστεί και διάλογος που θα σας ενημερώνει για το URL.  
  
![ownCloud Share Link Creator – File Upload](https://dl.dropboxusercontent.com/u/20413076/owncloud/thunar/upload.png)  
  
Για περισσότερες πληροφορίες και απορίες, δείτε στο άρθρο [The ownCloud Public Link Creator](<http://blog.schiessle.org/2013/12/30/the-owncloud-public-link-creator/>).
