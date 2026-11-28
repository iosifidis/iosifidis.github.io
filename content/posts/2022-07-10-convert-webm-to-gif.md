---
title: "Μετατροπή βίντεο webm σε gif"
date: 2022-07-10T07:32:00Z
lastmod: 2022-07-10T07:32:48.350Z
draft: true
slug: "convert-webm-to-gif"
categories:
  - "μετατροπή"
  - "gif"
  - "μετατροπή βίντεο σε gif"
  - "webm"
  - "webm2gif"
featured_image: "/images/blogger/gif.png"
author: "Efstathios Iosifidis"
---

![gif](/images/blogger/gif.png) Με την έλευση του GNOME 42, η δημιουργία βίντεο έγινε παιχνιδάκι. Πατώντας το PrintScreen εμφανίζεται διάλογος που λέει αν θέλετε να κάνετε λήψη ενός στιγμιοτύπου οθόνης (ή ενεργού παραθύρου) ή αν θέλετε να κάνετε λήψη ενός βίντεο. Το βίντεο αποθηκεύεται σε μορφή webm.  
  
Κάποιες φορές, ίσως χρειαστεί να μετατραπεί το βίντεο αυτό σε gif (πχ για να εισαχθεί σε μια ιστοσελίδα). Γενικά υπάρχουν αρκετοί τρόποι να γίνει αυτό. Υπάρχουν κάποιοι online αλλά εμείς εδώ θα δούμε πως μπορεί να γίνει αυτό με την βοήθεια του τερματικού.  
  

## Μέθοδος 1

Καταρχήν προσθέστε στο .bashrc (nano .bashrc) την παρακάτω συνάρτηση με το όνομα webm2gif (τι πρωτότυπο!!!).  

    
    
    function webm2gif() {
        ffmpeg -y -i "$1" -vf palettegen _tmp_palette.png
        ffmpeg -y -i "$1" -i _tmp_palette.png -filter_complex paletteuse -r 10  "${1%.webm}.gif"
        rm _tmp_palette.png
    }
    

  
Κάντε μια επανεκκίνηση και στην συνέχεια μπορείτε να μετατρέψετε το βίντεο recording.webm με την εντολή:  
webm2gif recording.webm   
Ως αποτελεσμα θα έχετε ένα αρχείο recording.gif.  
  

## Μέθοδος 2

Ένας εναλλακτικός τρόπος, είναι με μια εντολή.   
ffmpeg -i input.webm -pix_fmt rgb24 output.gif   
Προσωπικά δεν μου δούλεψε αλλά έχει αναφερθεί ότι δουλεύει.  
  

## Μέθοδος 2.1

Επίσης έχει αναφερθεί ότι βγάζει το σφαλμα **Incompatible pixel format 'rgb24' for codec 'gif'**  
  
Πρότείνεται να δημιουργήσετε μια παλέτα PNG:  
ffmpeg -y -i input.webm -vf palettegen palette.png   
Και μετά να δημιουργήσετε το gif:  
ffmpeg -y -i input.webm -i palette.png -filter_complex paletteuse -r 10 output.gif   
Σε αυτή την περίπτωση, μπορείτε να αντικαταστήσετε το βίντεο της μορφής webm με κάποιο βίντεο mp4.  
  
Εσείς ποιόν από τους δυο τρόπους χρησιμοποιείτε;
