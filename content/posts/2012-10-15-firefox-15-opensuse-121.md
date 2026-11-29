---
title: "Διόρθωση κατάρρευσης του Firefox 15 στο openSUSE 12.1"
date: 2012-10-15T23:54:00.002Z
lastmod: 2013-01-04T09:40:03.936Z
slug: "firefox-15-opensuse-121"
categories:
  - "opensuse-gr"
  - "firefox 15"
  - "12.1"
  - "Firefox"
  - "openSUSE"
featured_image: "http://www.unitedreporters.gr/clientfiles/October/mozilla_firefox.jpg"
author: "Efstathios Iosifidis"
---

![](http://www.unitedreporters.gr/clientfiles/October/mozilla_firefox.jpg)   
  
Εδώ και καιρό έχει βγει η έκδοση _12.2_ αλλά και ο _Firefox 16.0.1_. Προσωπικά έχω μείνει στην έκδοση _openSUSE 12.1_ όπου έχει εγκατεστημένο το _Firefox 15_. Τελευταία παρατηρήθηκε το γεγονός της κατάρρευσης του προγράμματος κάθε φορά που πατούσα έξοδο από το Firefox. Σύμφωνα με το [wiki εδώ](<http://en.opensuse.org/SDB:Firefox_15_crashes_on_exit>), η διόρθωση του προβλήματος αυτού είναι η αφαίρεση ενός αρχείου. Συγκεκριμένα δώστε ως υπερχρήστες (root) την εντολή:  
  
`**zypper rm libproxy1-pacrunner-mozjs**` `**  
**`ή από rpm**  
**`**rpm -e libproxy1-pacrunner-mozjs**`
