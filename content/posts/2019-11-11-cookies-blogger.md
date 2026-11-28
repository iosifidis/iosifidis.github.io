---
title: "Προσαρμογή μπάρας ενημέρωσης για τα cookies στο blogger"
date: 2019-11-11T14:35:00Z
lastmod: 2019-11-11T14:35:47.817Z
draft: true
slug: "cookies-blogger"
author: "Efstathios Iosifidis"
---

Σβήσε ή απέκρυψε την μπάρα...  
  

  

    
    
    

  
  
  
Άλλαξε το κείμενο  
  
/head  
  
  
  
  
Edit the values above (the text in between quotes of msg, link, close, learn), see this page for help.  
  
  
Αλλαγή μορφής της μπάρας  
  
πάνω από το  
]]   
  
.cookie-choices-info { /* Add your styles here to change overall wrapper design */ }  
  
.cookie-choices-info .cookie-choices-text{ /* Add your styles here to change text styles */ }  
  
.cookie-choices-info .cookie-choices-button { /* Add your styles here to change button styles */ }  
  
.cookie-choices-info #cookieChoiceDismiss { /* Add your styles here to change dismiss button styles */ }  
  
Μετακίνηση κάτω  

    
    
    .cookie-choices-info {position: fixed; top: auto !important; bottom: 0px !important;}
