---
title: "Εγκατάσταση Vodafone Mobile Broadband (Huawei Ε620)"
date: 2011-05-24T00:30:00Z
lastmod: 2012-09-10T19:41:16.535Z
slug: "vodafone-mobile-broadband-huawei-620_1791"
categories:
  - "Linux Mint"
  - "broadband"
  - "mobile"
  - "Gnome"
  - "Huawei"
  - "vodafone"
  - "E620"
featured_image: "/images/opensuse/vodafone/vodafone_thumb.jpg"
author: "Efstathios Iosifidis"
---

Σε συνέχεια της έρευνας συσκευών και ρυθμίσεων για την λειτουργία Mobile Broadband, σειρά είχε η Vodafone.  
Συγκεκριμένα χρησιμοποιήθηκαν:  
  
1\. Διανομή Linux Mint 9 (αυτή βρήκα εύκαιρη)  
2\. Modem Huawei E620  
H lsusb δίνει αποτέλεσμα  
Bus 001 Device 006: ID 12d1:1001 Huawei Technologies Co., Ltd. E620 USB Modem  
  
![](/images/opensuse/vodafone/vodafone_thumb.jpg)  
  
Τοποθετήστε το USB σε μια θύρα.   
  
  
1\. Ανοίξτε το Network Connections>Mobile broadband. Στη συνέχεια επιλέξτε Add.  
  
![](/images/ubuntu/vodafone/mint/1_thumb.png)  
  
Στο παράθυρο πατήστε Forward.  
  
![](/images/ubuntu/vodafone/mint/2_thumb.png)  
  
  
2\. Επιλέξτε Ελλάδα (Greece) και πατήστε Forward.  
  
![](/images/ubuntu/vodafone/mint/3_thumb.png)  
  
3\. Στην οθόνη επιλέξτε Vodafone και πιέστε Forward.  
  
![](/images/ubuntu/vodafone/mint/4_thumb.png)  
  
4\. Στην επόμενη οθόνη επιλέξτε My plan is not listed και συμπληρώστε σαν APN το web.session.  
  
![](/images/ubuntu/vodafone/mint/5_thumb.png)  
  
5\. Στην επόμενη οθόνη επιλέξτε Apply.  
  
![](/images/ubuntu/vodafone/mint/6_thumb.png)  
  
6\. Στην επόμενη οθόνη, θα χρειαστεί να προσθέσετε τις παρακάτω πληροφορίες.  
  
Connection Name: Vodafone  
Connect Automatically   
Number: *99#  
Username: user  
Password: pass  
PIN: το PIN που σας έδωσε η εταιρία.  
  
Πρέπει να μοιάζει με το παρακάτω:  
  
![](/images/ubuntu/vodafone/mint/7_thumb.png)  
  
Πατήστε Apply και περιμέντε να συνδεθεί.  
  
![](/images/ubuntu/vodafone/mint/8_thumb.png)  
  
7\. Και είστε έτοιμοι. Όπως δείχνει η παρακάτω οθόνη, έχετε συνδεθεί στο διαδίκτυο μέσω το δίκτυο της Vodafone.  
  
![](/images/ubuntu/vodafone/mint/9_thumb.png)
