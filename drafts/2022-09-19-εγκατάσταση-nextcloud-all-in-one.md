---
title: "Εγκατάσταση Nextcloud ALL IN ONE!"
date: 2022-09-19T21:30:00Z
lastmod: 2022-09-19T21:30:47.927Z
draft: true
slug: "εγκατάσταση-nextcloud-all-in-one"
categories:
  - "nextcloud"
  - "Nextcloud All In One"
  - "Nextcloud AIO"
  - "Nextcloud Hub"
featured_image: "/images/nextcloud/nextcloud.png"
author: "Efstathios Iosifidis"
---

![Nextcloud Hub](/images/nextcloud/nextcloud.png) Το [Nextcloud Hub](</categories/nextcloud/>) είναι ένα από τα αγαπημένα μου Projects. Το παρακολουθώ και το χρησιμοποιώ από τις αρχές του project. Με συνδέουν φιλικές σχέσεις με τον ιδρυτή του αλλά και πολλούς developers. Συμμετείχα σε πολλά συνέδρια αλλά και εκπροσωπούσα το project σε Ελληνικά συνέδρια. Θα με έχετε δει κάποιοι από εσάς. Κάποιοι δε θα έχετε διαβάσει σίγουρα κάποιο άρθρο-οδηγό εγκατάστασης, είτε στη σελίδα μου είτε σε άλλες σελίδες.  
  
Όμως δεν ξεκίνησα το παρόν άρθρο για να πενέψω τον εαυτό μου. Ο σκοπός μου είναι να σας δείξω το νέο τρόπο εγκατάστασης με ελάχιστες εντολές. Παλιά έπρεπε να κάνει κανείς μαγικά για να εγκατασταθεί το Nextcloud Hub. Με το πέρας των χρόνων, αυτή η διαδικασία απλοποιήθηκε.  
  
Ο λόγος λοιπόν για το [Nextcloud ALL IN ONE!](<https://github.com/nextcloud/all-in-one>). Το κλειδί είναι το docker. Ας ξεκινήσουμε λοιπόν.  
  
1\. Εγκατάσταση docker (αν δεν το έχετε κάνει ήδη).  

```bash
curl -fsSL get.docker.com | sudo sh
```
  
2\. Για x64 εκτελέστε την εντολή:  

```bash
sudo docker run \
```

\--sig-proxy=false \  
\--name nextcloud-aio-mastercontainer \  
\--restart always \  
\--publish 80:80 \  
\--publish 8080:8080 \  
\--publish 8443:8443 \  
\--volume nextcloud_aio_mastercontainer:/mnt/docker-aio-config \  
\--volume /var/run/docker.sock:/var/run/docker.sock:ro \  
nextcloud/all-in-one:latest   
Ενώ για arm64 CPUs όπως είναι το Raspberry Pi 4  

```bash
sudo docker run \
```

\--sig-proxy=false \  
\--name nextcloud-aio-mastercontainer \  
\--restart always \  
\--publish 80:80 \  
\--publish 8080:8080 \  
\--publish 8443:8443 \  
\--volume nextcloud_aio_mastercontainer:/mnt/docker-aio-config \  
\--volume /var/run/docker.sock:/var/run/docker.sock:ro \  
nextcloud/all-in-one:latest-arm64   
  
3\. Μετά την αρχική εκκίνηση, θα πρέπει να μπορείτε να ανοίξετε τη διεπαφή του Nextcloud AIO στη θύρα 8080 αυτού του διακομιστή. Παράδειγμα:  
https://ip.address.of.this.server:8080   
Εάν το firewall/router σας έχει ανοιχτές τις θύρες 80 και 8443 και υποδείξετε έναν τομέα στον διακομιστή σας, μπορείτε να λάβετε ένα έγκυρο πιστοποιητικό αυτόματα ανοίγοντας τη διεπαφή Nextcloud AIO μέσω:  
https://your-domain-that-points-to-this-server.tld:8443   
4\. Μην ξεχάσετε να ανοίξετε τις θύρες **3478/TCP** και **3478/UDP** στο firewall/router για το Talk Container! Περισσότερες πληροφορίες και ρυθμίσεις, μπορείτε να δείτε στο github στην σελίδα <https://github.com/nextcloud/all-in-one>.  
  
Μπορείτε να δείτε και ένα πολυ αναλυτικό βίντεο:  

<iframe width="560" height="315" src="https://www.youtube.com/embed/Nh2-LjIymmQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
