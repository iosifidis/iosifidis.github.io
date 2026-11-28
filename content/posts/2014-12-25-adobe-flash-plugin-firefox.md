---
title: "Διόρθωση του adobe flash plugin σε Firefox"
date: 2014-12-25T10:55:00.001Z
lastmod: 2014-12-25T10:55:44.830Z
slug: "adobe-flash-plugin-firefox"
categories:
  - "adobe flash plugin"
  - "Firefox"
author: "Efstathios Iosifidis"
---

Τις τελευταίες μέρες μου βγάζει συνέχεια μήνυμα ο firefox για outdated adobe flash plugin σε όλες τις σελίδες που επισκέπτομαι. Αν πατήσω να κάνω update το shockwave flash:  
  
Δεν έχω κάποιο διαθέσιμο update του flash απ' τα official repos.  
  
Η λύση που έδωσα είναι η εξής:  
  
1\. Βγείτε από τον firefox.  
  
2\. Δώστε την εντολή:  
  
rm ~/.mozilla/firefox/*/pluginreg.dat  
  
3\. Εκκινήστε τον firefox ξανά
