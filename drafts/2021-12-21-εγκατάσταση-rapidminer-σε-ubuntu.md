---
title: "Εγκατάσταση RapidMiner σε Ubuntu"
date: 2021-12-21T22:11:00.002Z
lastmod: 2021-12-21T22:11:35.683Z
draft: true
slug: "εγκατάσταση-rapidminer-σε-ubuntu"
author: "Efstathios Iosifidis"
---

RAPIDMINER_HOME is not set. Trying the directory '/home/user/snap/Rapidminer/rapidminer-studio'...
    Exception in thread "main" java.lang.NoClassDefFoundError: javax/xml/bind/DatatypeConverter
        at com.rapidminer.license.verification.JarVerifier.createPublicKey(JarVerifier.java:267)
        at com.rapidminer.license.verification.JarVerifier.clinit>(JarVerifier.java:137)
        at com.rapidminer.launcher.GUILauncher.main(GUILauncher.java:286)
    Caused by: java.lang.ClassNotFoundException: javax.xml.bind.DatatypeConverter
        at java.base/jdk.internal.loader.BuiltinClassLoader.loadClass(BuiltinClassLoader.java:581)
        at java.base/jdk.internal.loader.ClassLoaders$AppClassLoader.loadClass(ClassLoaders.java:178)
        at java.base/java.lang.ClassLoader.loadClass(ClassLoader.java:521)
        ... 3 more
    

Use openjdk-8. Rapidminer runs on only openjdk 8 so if you have java 11 installed change preferences to openjdk-8. sudo apt install openjdk-8-jdk openjdk-8-jre sudo update-alternatives --config java 
    
    
    There are 2 choices for the alternative java (providing /usr/bin/java).
    
      Selection    Path                                            Priority   Status
    ------------------------------------------------------------
      0            /usr/lib/jvm/java-11-openjdk-amd64/bin/java      1111      auto mode
      1            /usr/lib/jvm/java-11-openjdk-amd64/bin/java      1111      manual mode
    * 2            /usr/lib/jvm/java-8-openjdk-amd64/jre/bin/java   1081      manual mode
    
    Press enter to keep the current choice[*], or type selection number:
    
    Type the selection ID to activate that version. e.g. in my case: 2
    
    Java8 Activated.
    

```bash
chmod +x RapidMiner-Studio.sh sh RapidMiner-Studio.sh
```
