---
title: "Εγκατάσταση Vodafone Mobile Broadband (Huawei Ε620)"
date: 2011-05-23T23:26:00Z
lastmod: 2012-09-10T19:42:42.076Z
slug: "vodafone-mobile-broadband-huawei-620_6333"
categories:
  - "mobile"
  - "Huawei"
  - "broadband"
  - "vodafone"
  - "E620"
featured_image: "/images/opensuse/vodafone/vodafone_thumb.jpg"
author: "Efstathios Iosifidis"
---

Σε συνέχεια της έρευνας συσκευών και ρυθμίσεων για την λειτουργία Mobile Broadband, σειρά είχε η Vodafone.  
Συγκεκριμένα χρησιμοποιήθηκαν:  
  
1\. Διανομή Fedora 14 (η έκδοση 15 αναμένεται σε λίγες ώρες).  
2\. Modem Huawei E620  
H lsusb δίνει αποτέλεσμα  
Bus 001 Device 006: ID 12d1:1001 Huawei Technologies Co., Ltd. E620 USB Modem  
  
![](/images/opensuse/vodafone/vodafone_thumb.jpg)  
  
Τοποθετήστε το USB σε μια θύρα. Θα σας ζητήσει να καταχωρήσετε το PIN.   
  
![](/images/fedora/vodafone/fedora/1_thumb.png)  
  
Δυστυχώς αυτό δεν θα χρησιμοποιηθεί κάπου. Οπότε πάμε να το κάνουμε χειροκίνητα.  
  
1\. Ανοίξτε το Network Connections>Mobile broadband. Στη συνέχεια επιλέξτε Add.  
  
![](/images/fedora/vodafone/fedora/2_1_thumb.png)  
  
2\. Στο παράθυρο πατήστε Forward.   
  
![](/images/fedora/vodafone/fedora/2_thumb.png)  
  
3\. Επιλέξτε Ελλάδα (Greece) και πατήστε Forward.  
  
![](/images/fedora/vodafone/fedora/3_thumb.png)  
  
4\. Στην οθόνη επιλέξτε Vodafone και πιέστε Forward.  
  
![](/images/fedora/vodafone/fedora/4_thumb.png)  
  
5\. Στην επόμενη οθόνη επιλέξτε My plan is not listed και συμπληρώστε σαν APN το web.session.  
  
![](/images/fedora/vodafone/fedora/5_thumb.png)  
  
6\. Στην επόμενη οθόνη επιλέξτε Apply.  
  
![](/images/fedora/vodafone/fedora/6_thumb.png)  
  
7\. Στην επόμενη οθόνη, θα χρειαστεί να προσθέσετε τις παρακάτω πληροφορίες.  
  
Connection Name: Vodafone  
Connect Automatically   
Number: *99#  
Username: user  
Password: pass  
PIN: το PIN που σας έδωσε η εταιρία.  
  
Πρέπει να μοιάζει με το παρακάτω:  
  
![](/images/fedora/vodafone/fedora/7_thumb.png)  
  
Πατήστε Apply.  
  
8\. Θα σας ζητηθεί το PIN.  
  
![](/images/fedora/vodafone/fedora/8_thumb.png)  
  
9\. Και είστε έτοιμοι. Όπως δείχνει η παρακάτω οθόνη, έχετε συνδεθεί στο διαδίκτυο μέσω το δίκτυο της Vodafone.  
  
![](/images/fedora/vodafone/fedora/10_thumb.png)
