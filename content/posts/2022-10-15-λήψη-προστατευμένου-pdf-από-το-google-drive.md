---
title: "Λήψη προστατευμένου PDF από το google drive"
date: 2022-10-15T17:21:00.002Z
lastmod: 2022-10-15T17:21:27.476Z
draft: true
slug: "λήψη-προστατευμένου-pdf-από-το-google-drive"
author: "Efstathios Iosifidis"
---

1\. Ανοίξτε το Google Chrome στο Google Docs.  
  
2\. Ανοίξτε το αρχείο που θέλετε και μετακινηθείτε μέχρι το τέλος του αρχείου.  
3\. Ανοίξτε το Περισσότερα Εργαλεία > Εργαλεία για προγραμματιστές (Control + Shift + I).  
4\. Επικολήστε στην κονσόλα τον παρακάτω κώδικα:  

    
    
    let jspdf = document.createElement("script");
     
    jspdf.onload = function () {
     
        let pdf = new jsPDF();
        let elements = document.getElementsByTagName("img");
        for (let i in elements) {
            let img = elements[i];
            console.log("add img ", img);
            if (!/^blob:/.test(img.src)) {
                console.log("invalid src");
                continue;
            }
            let can = document.createElement('canvas');
            let con = can.getContext("2d");
            can.width = img.width;
            can.height = img.height;
            con.drawImage(img, 0, 0, img.width, img.height);
            let imgData = can.toDataURL("image/jpeg", 1.0);
            pdf.addImage(imgData, 'JPEG', 0, 0);
            pdf.addPage();
        }
     
        pdf.save("download.pdf");
    };
     
    jspdf.src = 'https'+'://'+'cdnjs'+'.cloudflare'+'.com/ajax/libs/jspdf/1.5.3/jspdf.debug.js'; /* had to set it like this, because disqus was breaking the link.. */
    document.body.appendChild(jspdf);
