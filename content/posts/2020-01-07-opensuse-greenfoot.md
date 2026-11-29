---
title: "Εγκατάσταση Greenfoot σε openSUSE"
date: 2020-01-07T09:47:00Z
lastmod: 2020-01-18T17:37:51.859Z
slug: "opensuse-greenfoot"
categories:
  - "JAVA"
  - "University of Kent"
  - "openSUSE"
  - "opensuse-gr"
  - "openSUSE Leap"
  - "Greenfoot"
  - "Oracle"
  - "tumbleweed"
featured_image: "/images/opensuse/opensuse-greenfoot.png"
author: "Efstathios Iosifidis"
---

![Greenfoot on openSUSE](/images/opensuse/opensuse-greenfoot.png)  

### **ΤΙ ΕΙΝΑΙ ΤΟ GREENFOOT**

Το [**Greenfoot**](<https://www.greenfoot.org/>) είναι ένα Ολοκληρωμένο Περιβάλλον Ανάπτυξης Εφαρμογών (IDE) που έχει ως σκοπό τη διδασκαλία του Αντικειμενοστραφούς προγραμματισμού με τη γλώσσα [Java](<https://www.java.com/>). Με το **Greenfoot** μπορεί να δημιουργηθεί ένας κόσμος μέσα στον οποίο αλληλεπιδρούν μορφές (actors) με τις οποίες μπορούν να προγραμματιστούν παιχνίδια, προσομοιώσεις και άλλα προγράμματα με γραφικά. Χρησιμοποιείται δε για την εξοικείωση των μαθητών Δευτεροβάθμιας Eκπαίδευσης με την γλώσσα προγραμματισμού Java.  
  
Στην ιστοσελίδα των [λήψεων](<https://www.greenfoot.org/download>) βλέπουμε ότι είναι διαθέσιμο για όλα τα λειτουργικά συστήματα. Όσον αφορά δε τα συστήματα GNU/Linux, υπάρχει διαθέσιμο ως deb (για Ubuntu και Debian). Εμείς εδώ θα δούμε την περίπτωση του Pure Java πακέτου.  
  
Επίσης λίγη προσοχή στην έκδοση που δουλεύει η ομάδα εργασίας σας. Για παλαιότερες εκδόσεις, μπορείτε να επισκεφθείτε την σελίδα των [λήψεων παλαιών εκδόσεων](<https://www.greenfoot.org/download_old>).  
  
  

### **ΕΓΚΑΤΑΣΤΑΣΗ**

  
0\. Πρέπει να τσεκάρετε ότι έχετε εγκατεστημένη την java.   
  
Εγκατάσταση του πακέτου **java-1_8_0-openjdk-devel** (πιθανό να θέλει και άλλα πακέτα. Εγώ εγκατέστησα java develipement pattern από το Yast).  
  
```bash
sudo zypper in java-1_8_0-openjdk-devel
```
  
Στη συνέχεια ελέξτε την έκδοση της java με την εντολή:  
  
java -version  
  
Βλέπετε ποια έκδοση έχετε εγκατεστημένη. Εγώ είχα τα εξής:  
  
openjdk version "1.8.0_232"  
OpenJDK Runtime Environment (IcedTea 3.14.0) (build 1.8.0_232-b08 suse-1.1-x86_64)  
OpenJDK 64-Bit Server VM (build 25.232-b09, mixed mode)  
  
Με την εντολή θα χρειαστεί να επιλέξετε πως θα εκτελείται η Java:  
  
```bash
sudo update-alternatives --config java
```
  
τσεκάρετε την επιλογή:  
  
/usr/lib64/jvm/jre-1.8.0-openjdk/bin/java  
  
  
1\. Τώρα πρέπει να εγκαταστήσετε το openjfx, έτσι ώστε να μπορείτε να φτιάξετε προγράμματα-παιχνίδια με Java. Για το openSUSE, μπορείτε να το εγκαταστήσετε από εδώ.  
  
<https://software.opensuse.org/package/java-1_8_0-openjfx>  
  
2\. Στη συνέχεια ανοίξτε το τερματικό στον κατάλογο που έγινε η λήψη και εκτελέστε το αρχείο με την εντολή:   
  
java -jar Greenfoot-*.jar  
  
![Εγκατάσταση με java -jar Greenfoot-*.jar](/images/opensuse/Greefoot_1.png)  
3\. Στο παράθυρο που θα ανοίξει, φροντίστε τους καταλόγους.  
Προτιμώ τον κατάλογο bin μέσα στον προσωπικό μου κατάλογο, ώστε να γνωρίζω που έκανα την εγκατάσταση. Όσον αφορά τον JDK κατάλογο, τον βρήκε αυτόματα (Tumbleweed). Εάν δεν τον βρει, τότε προσπαθήστε να βρείτε εδώ **/usr/lib64/jvm/java-1.8.0-openjdk-1.8.0**. Εάν δεν υπάρχει, μάλλον δεν έχει εγκατασταθεί σωστά η Java.  
  
![Εγκατάσταση Greenfoot σε openSUSE](/images/opensuse/Greefoot_2.png)  
Απλά πατήστε το Install και περιμένετε να ολοκληρωθεί η εγκατάσταση.  
  
  
  

### **ΡΥΘΜΙΣΕΙΣ**

1\. Το πρώτο που πρέπει να κάνετε είναι να προσθέσετε μια συντόμευση στο μενού σας. Αλλιώς θα πρέπει να ανοίγετε τον κατάλογο **/bin/greenfoot** και να εκτελείτε το **greenfoot**.   
  
2\. Αλλαγή γλώσσας στα Ελληνικά.  
Ανοίξτε το Greenfoot.  
  
![Άνοιγμα Greenfoot σε openSUSE](/images/opensuse/Greefoot_3.png)  
Στη συνέχεια πάμε στο **Edit**.  
  
![Περιβάλλον εργασίας Greenfoot](/images/opensuse/Greefoot_4.png)  
Στο **Preferences**.  
  
![Αλλαγή ρυθμίσεων του Greenfoot](/images/opensuse/Greefoot_5.png)  
Στην καρτέλα **Interfaces** αλλάζουμε σε **Greek**.  
  
![Αλλαγή γλώσσας στα Ελληνικά](/images/opensuse/Greefoot_6.png)  
Αφού τελειώσει, κλείστε και ανοίξτε ξανά το πρόγραμμα.  
  
![Greefoot στα Ελληνικά](/images/opensuse/Greefoot_7.png)  
3\. Μπορείτε να φτιάξετε την δικιά σας εφαρμογή.  
  
![Greenfoot σε πλήρη λειτουργία](/images/opensuse/Greefoot_8.png)  
Εάν θέλετε να κατεβάσετε και να δοκιμάσετε τα αρχεία που δημιούργησα στα πλαίσια του σχολικού μαθήματος, μπορείτε να επισκεφθείτε το [github μου εδώ](<https://github.com/iosifidis/EPAL/tree/master/%CE%94%CE%A0/%CE%95%CE%B9%CE%B4%CE%B9%CE%BA%CE%AC%20%CE%B8%CE%AD%CE%BC%CE%B1%CF%84%CE%B1%20%CF%83%CF%84%CE%BF%CE%BD%20%CF%80%CF%81%CE%BF%CE%B3%CF%81%CE%B1%CE%BC%CE%BC%CE%B1%CF%84%CE%B9%CF%83%CE%BC%CF%8C>).
