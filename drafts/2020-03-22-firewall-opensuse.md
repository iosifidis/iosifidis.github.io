---
title: "Firewall στο openSUSE με χρήση τερματικού"
date: 2020-03-22T11:56:00.002Z
lastmod: 2020-03-22T11:56:52.983Z
draft: true
slug: "firewall-opensuse"
author: "Efstathios Iosifidis"
---

The connected network interface is likely in the public zone. You can confirm that with  
firewall-cmd --get-default-zone  
  
If using multiplle interfaces and zones you can also do  
Code:  
firewall-cmd --get-active-zones  
More comprehensive information can be got using  
Code:  
firewall-config --list-all  
Also how do I separate those ports in the field (with spaces, commas, etc)? Thanks for the clarification.  
Many of the common services can be enabled (permitted) in the GUI (firewall-config) by checking the appropriate service in the list of services. For adding ports numerically, just add one at a time, or a range eg '3000-4000'  
  
The CLI command to allow port 5000 TCP would be  
Code:  

```bash
sudo firewall-cmd --zone=public --add-port=5000/tcp
```
  
https://firewalld.org/documentation/  
  
https://www.digitalocean.com/community/tutorials/how-to-set-up-a-firewall-using-firewalld-on-centos-7  
  
One more thing to be aware of - The running firewall can be examined and configured on the fly, but you must remember to apply it to the permanent configuration so that the changes are not lost...  
Code:  

```bash
sudo firewall-cmd --runtime-to-permanent
```
  
https://firewalld.org/documentation/configuration/runtime-versus-permanent.html
