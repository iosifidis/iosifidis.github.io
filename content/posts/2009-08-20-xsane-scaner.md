---
title: "XSANE και χρήση scaner σε παράλληλη πόρτα"
date: 2009-08-20T10:13:00Z
lastmod: 2012-09-10T19:41:16.641Z
slug: "xsane-scaner"
categories:
  - "Hardware"
author: "Efstathios Iosifidis"
---

Πως μπορούμε να πούμε στο XSANE να χρησιμοποιήσει scanner που βρίσκεται σε παράλληλη πόρτα;  
Βρήκα όμως λύση με την εντολή:  
  
```bash
sudo usermod -a -G lp username
```
  
η οποία λύση δίνεται [εδώ](<http://ubuntuforums.org/showthread.php?t=1008227>)  
  
Απλά μην ξεχνάτε να έχετε στην μπρίζα το scanner σας κατά την εκκίνηση ώστε να το αναγνωρίσει.
