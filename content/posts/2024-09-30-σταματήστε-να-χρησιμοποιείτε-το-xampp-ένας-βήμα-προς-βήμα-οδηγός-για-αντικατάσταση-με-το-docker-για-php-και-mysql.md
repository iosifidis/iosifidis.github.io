---
title: "Σταματήστε να χρησιμοποιείτε το XAMPP: Ένας βήμα προς βήμα οδηγός για αντικατάσταση με το Docker για PHP και MySQL"
date: 2024-09-30T15:22:00.003Z
lastmod: 2024-09-30T15:22:46.149Z
draft: true
slug: "σταματήστε-να-χρησιμοποιείτε-το-xampp-ένας-βήμα-προς-βήμα-οδηγός-για-αντικατάσταση-με-το-docker-για-php-και-mysql"
categories:
  - "XAMPP"
  - "MySQL"
  - "PHP"
  - "docker"
featured_image: "/images/blogger/file-struct.png"
author: "Efstathios Iosifidis"
---

## Εισαγωγή

Στον γρήγορο κόσμο της ανάπτυξης εφαρμογών διαδικτύου, είναι απαραίτητο να παραμένετε ενημερωμένοι με τα πιο πρόσφατα εργαλεία και τεχνολογίες. Μια τέτοια καινοτομία είναι το [Docker](<https://www.docker.com/?ref=iosifidis.gr>), μια ισχυρή πλατφόρμα για την ανάπτυξη, αποστολή και εκτέλεση εφαρμογών. Σε αυτό το άρθρο, θα διερευνήσουμε πώς να αντικαταστήσουμε παραδοσιακά εργαλεία όπως το [XAMPP](<https://www.apachefriends.org/?ref=iosifidis.gr>) με το Docker για να δημιουργήσουμε ένα περιβάλλον ανάπτυξης PHP και MySQL. Στο τέλος, θα μπορείτε να ρυθμίσετε το Docker, να συνδέσετε την PHP με τη MySQL και να εκτελέσετε ερωτήματα SQL.   
  

### Οφέλη από τη χρήση του Docker

Πριν ξεκινήσουμε, ας συζητήσουμε εν συντομία γιατί το Docker είναι μια εξαιρετική επιλογή για ανάπτυξη εφαρμογών διαδικτύου: 

  * **Απομόνωση** : Τα Docker container ενσωματώνουν την εφαρμογή σας και τις εξαρτήσεις της, διασφαλίζοντας συνεπή συμπεριφορά σε διαφορετικά περιβάλλοντα. 
  * **Φορητότητα** : Τα Docker container μπορούν να λειτουργούν σε οποιοδήποτε σύστημα υποστηρίζει το Docker, καθιστώντας εύκολη την κοινή χρήση του περιβάλλοντος ανάπτυξης σας με άλλους. 
  * **Έλεγχος έκδοσης** : Μπορείτε να ελέγξετε εκδόσεις τις διαμορφώσεις του Docker και να διασφαλίσετε ότι όλοι στην ομάδα σας έχουν το ίδιο περιβάλλον. 

Τώρα που καταλαβαίνουμε τα πλεονεκτήματα, ας προχωρήσουμε στη ρύθμιση του περιβάλλοντος Docker μας.   
  

### Δομή φακέλου

![Δομή φακέλου](/images/blogger/file-struct.png)

### Ρύθμιση του περιβάλλοντος Docker

Για να ξεκινήσετε, δημιουργήστε ένα αρχείο **docker-compose.yml** με το ακόλουθο περιεχόμενο:   

    
    
    version: '3.9'
    services:
      php-env:
        build:
          context: .  
          dockerfile: Dockerfile 
        volumes:
          - ./src:/var/www/html
        ports:
          - 9000:80 # Map port 9000 on the host to port 80 on the container
        depends_on:
          - mysql_db
      mysql_db:
        image: mysql:latest # Use the latest MySQL image
        command: --default-authentication-plugin=mysql_native_password  # Set the MySQL authentication method
        restart: always # Always restart the container if it stops
        environment:
          MYSQL_ROOT_PASSWORD: root # Set the root password (change this to a secure password)
      phpmyadmin:
        image: phpmyadmin:latest # Use the latest phpMyAdmin image
        restart: always # Always restart the container if it stops
        ports:
          - 9001:80 # Map port 9001 on the host to port 80 on the container
        environment:
          PMA_ARBITRARY: 1   # Allow connecting to arbitrary MySQL servers
        depends_on:
          - mysql_db # Start this service only after the MySQL service is running
    

Στη συνέχεια, δημιουργήστε ένα **Dockerfile** με τη ρύθμιση περιβάλλοντος PHP. Αυτό το αρχείο θα καθορίσει την έκδοση PHP, θα εγκαταστήσει τις απαραίτητες επεκτάσεις και θα ορίσει τον κατάλογο εργασίας. Εδώ είναι ένα παράδειγμα:   
  
FROM php:8.0-apache  
WORKDIR /var/www/html  
RUN apt-get update && apt-get install -y libmariadb-dev  
RUN docker-php-ext-install mysqli  
  
Με αυτά τα αρχεία στη θέση τους, μπορείτε τώρα να εκτελέσετε το **docker-compose up** για να ξεκινήσετε το περιβάλλον σας. Βεβαιωθείτε ότι έχετε έναν φάκελο src στον κατάλογό σας και δημιουργήστε τα αρχεία _index.php_ και _display.php_ όπως παρέχονται.   
  

### Σύνδεση PHP με MySQL

Στο αρχείο index.php, θα βρείτε κώδικα που συνδέει την PHP με τη MySQL. Είναι απαραίτητο να αντικαταστήσετε τα σύμβολα θέσης για το όνομα χρήστη και το συνθηματικό σας MySQL όπως απαιτείται. Αυτό το σενάριο δημιουργεί επίσης μια βάση δεδομένων και έναν πίνακα για όσους αναζητούν εργασία. Μπορείτε να τροποποιήσετε αυτή τη δομή για να ταιριάζει στις απαιτήσεις του έργου σας.   

    
    
    <?php
    $username = "root"; 
    $password = "root"; 
    $dbname = "jobseekers";
    $servername = "mysql_db"; //docker-compose.yml database name
    $port = 3306;  
    $conn = new mysqli($servername, $username, $password, '', $port);
    
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    echo "Connected successfully.  
    ";
    
    $query = "CREATE DATABASE IF NOT EXISTS jobseekers";
    if ($conn->query($query) === TRUE) {
        echo "Database 'jobseekers' created successfully.  
    ";
    } else {
        echo "Error creating database: " . $conn->error . "  
    ";
    }
    
    $conn->select_db($dbname);
    
    $query = "CREATE TABLE IF NOT EXISTS personal_info (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        gender VARCHAR(255) NOT NULL,
        dateofbirth DATE
    )";
    
    if ($conn->query($query) === TRUE) {
        echo "Table 'personal_info' created successfully.  
    ";
    } else {
        echo "Error creating table: " . $conn->error . "  
    ";
    }
    
    $insertData = [
        ['Ms', 'K. Sedara', 'F', '1980-11-02'],
        ['Mr.', 'S. Alwis', 'M', '1969-03-03'],
        ['Prof.', 'A. Perera', 'F', '1982-04-14']
    ];
    
    foreach ($insertData as $data) {
        $title = $data[0];
        $name = $data[1];
        $gender = $data[2];
        $dateofbirth = $data[3];
    
        $query = "INSERT INTO personal_info (title, name, gender, dateofbirth) VALUES ('$title', '$name','$gender', '$dateofbirth')";
        if ($conn->query($query) === TRUE) {
            echo "Data inserted successfully.  
    ";
        } else {
            echo "Error inserting data: " . $conn->error . "  
    ";
        }
    }
    
    
    $conn->close();
    ?>
    <a href="display.php">View Job Seekers</a>
    

  

### Εκτέλεση ερωτημάτων SQL

Το script στο index.php δείχνει επίσης πώς να εκτελείτε ερωτήματα SQL, όπως η δημιουργία μιας βάσης δεδομένων και η εισαγωγή δεδομένων. Μπορείτε να προσαρμόσετε αυτόν τον κώδικα για να εκτελέσετε άλλες λειτουργίες βάσης δεδομένων στα έργα σας.   

    
    
    $query = "CREATE TABLE IF NOT EXISTS personal_info (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        gender VARCHAR(255) NOT NULL,
        dateofbirth DATE
    )";
    
    if ($conn->query($query) === TRUE) {
        echo "Table 'personal_info' created successfully.  
    ";
    } else {
        echo "Error creating table: " . $conn->error . "  
    ";
    }
    

  

### Εμφάνιση δεδομένων με PHP

Το αρχείο display.php παρουσιάζει τον τρόπο ανάκτησης δεδομένων από τη βάση δεδομένων MySQL και την εμφάνισή τους με τη χρήση της PHP. Αυτό είναι ένα κρίσιμο βήμα σε κάθε διαδικτυακή εφαρμογή όπου απαιτείται παρουσίαση δεδομένων.   

    
    
    <?php
    $username = "root"; // Replace with your MySQL username
    $password = "root"; // Replace with your MySQL password
    $dbname = "jobseekers";
    $servername = "mysql_db";  // Use the hostname set in the docker-compose.yml
    $port = 3306;  // MySQL port number
    
    // Create a connection to the MySQL server without specifying a database
    $conn = new mysqli($servername, $username, $password, '', $port);
    
    // Check the connection
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    
    // Select the "jobseekers" database
    $conn->select_db($dbname);
    
    // Query to retrieve data from the "personal_info" table
    $query = "SELECT title, name, gender, dateofbirth FROM personal_info";
    
    $result = $conn->query($query);
    
    if ($result->num_rows > 0) {
        echo "<table border='1' style='border-collapse: collapse; border: 1px solid black;'>";
        echo "<tr><th colspan='4'><h1>Job Seekers</h1></th></tr>";
        echo "<tr><th>Title</th><th>Name</th><th>Gender</th><th>Date of Birth</th></tr>";
        while ($row = $result->fetch_assoc()) {
            echo "<tr>";
            echo "<td>" . $row["title"] . "</td>";
            echo "<td>" . $row["name"] . "</td>";
            echo "<td>" . $row["gender"] . "</td>";
            echo "<td>" . $row["dateofbirth"] . "</td>";
            echo "</tr>";
        }
        echo "</tr>";
    } else {
        echo "No records found.";
    }
    
    // Close the database connection
    $conn->close();
    ?>
    

  

### Έξοδοι

Κατασκευή της εφαρμογής  
  
**docker-compose up --build**   
  
Πρόσβαση index.php στην διεύθυνση - <http://localhost:9000/>   
  
Πρόσβαση PHP MyAdmin - <http://localhost:9001/>  
  
![phpMyadmin](/images/blogger/phpmyadmin.png)   
  
Διακομιστής - Χρησιμοποιήστε το όνομα κεντρικού υπολογιστή που έχει οριστεί στο docker-compose.yml   
  
Όνομα χρήστη - root   
  
Συνθηματικό - root   
  
Πρόσβαση display.php - <http://localhost:9000/display.php>   
  

### Συμπέρασμα

Σε αυτό το άρθρο, μάθαμε πώς να δημιουργούμε ένα περιβάλλον Docker για την PHP και τη MySQL, να συνδέουμε την PHP με τη MySQL και να εκτελούμε ερωτήματα SQL. Το Docker προσφέρει ευελιξία, φορητότητα και έλεγχο εκδόσεων, καθιστώντας το μια συναρπαστική επιλογή για τη σύγχρονη ανάπτυξη ιστοσελίδων. Ακολουθώντας αυτά τα βήματα, μπορείτε να βελτιστοποιήσετε τη διαδικασία ανάπτυξής σας και να δημιουργήσετε ισχυρές εφαρμογές ιστού.
