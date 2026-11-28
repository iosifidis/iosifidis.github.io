---
title: "Free your Android from Google. Move contacts and calendar to ownCloud"
date: 2015-05-17T08:08:00Z
lastmod: 2015-05-17T08:08:22.401Z
slug: "free-your-android-from-google"
categories:
  - "calendar"
  - "free"
  - "owncloud-en"
  - "contacts"
  - "android"
featured_image: "http://dl.dropbox.com/u/20413076/owncloud/raspberry/owncloud-logo.jpg"
author: "Efstathios Iosifidis"
---

[![](http://dl.dropbox.com/u/20413076/owncloud/raspberry/owncloud-logo.jpg)](<http://owncloud.org/>)  
  
I wrote something [similar in Greek](</2013/12/android-google-owncloud.html>) but didn't write how to move from Google to ownCloud. The 3 things you should do are, files, contacts and calendar.  
  
  
**Files**  
  
The ownCloud application can be downloaded from [Google Play](<https://play.google.com/store/apps/details?id=com.owncloud.android>) and costs 0.79E. You can also download it from [F-Droid market](<https://f-droid.org/repository/browse/?fdid=com.owncloud.android>).  
  
This program is amazing. It works just like the others. You can even upload all your pictures from your Android phone directly to your ownCloud instance.  
  
Alternative application is [FolderSync Lite](<https://play.google.com/store/apps/details?id=dk.tacit.android.foldersync.lite>). It seems to work fine with WebDAV with ownCloud.  

<!--more-->

  
  
**Calendar**  
  
In ownCloud 8.0.x, calendar isn't enabled. So you have to enable the Calendar app. Log in as "admin", click on "Apps+" and activate the Calendar app.  
  
Log into your Google Calendar and go to the settings hidden behind the cog wheel icon in the upper right corner. Click on "Calendar" at the top. Look for a "export calendar" link. You will get a ZIP archive downloaded that contains an ICS file. Unpack that ZIP archive. Navigate to the files section on your ownCloud in the web browser and upload the ICS file to any folder using drag-and-drop. Then click on the file in the browser and confirm to have that ICS file imported to your ownCloud calendar. Now your calendar has been copied to ownCloud.  
  
![](https://dl.dropboxusercontent.com/u/20413076/owncloud/calendar-import-google/1.png)  
  
![](https://dl.dropboxusercontent.com/u/20413076/owncloud/calendar-import-google/2.png)  
  
Finally remove the appointments from your Google calendar and **stop the sync** from your smartphone. Neither can you remove the Google calendar from Google nor from your phone. Make your ownCloud calendar the new default on your phone.   
  
Install [CalDAV-Sync](<https://play.google.com/store/apps/details?id=org.dmfs.caldav.lib>) on your Android phone (it costs 2.59E). Run the application and set up a CalDAV account. The CalDAV URL can be found in the ownCloud web interface when you navigate to your calendar and click on the cog wheel icon in the lower left corner. It looks something like _https://demo.owncloud.org/remote.php/caldav/_. You can also get the link from a specific calendar (just check the link next to the calendar you want).  
A replacement for a free program is [aCalDAV from F-Droid](<https://f-droid.org/repository/browse/?fdid=de.we.acaldav>).  
  
  
**Contacts**  
  
In ownCloud 8.0.x, contacts isn't enabled.In ownCloud enable the contacts app. Log in as "admin", click on "Apps+" and activate the Contacts app.  
  
Log into your GMail account contacts and click on "More" and "Export". Choose to export all contacts in vCard format. Navigate to the files section on your ownCloud in the web browser and upload the VCF file to any folder using drag-and-drop. Then click on the file in the browser and confirm to have that contacts imported to your OwnCloud contacts.  
  
![](https://dl.dropboxusercontent.com/u/20413076/owncloud/contacts-from-google/1.png)  
  
![](https://dl.dropboxusercontent.com/u/20413076/owncloud/contacts-from-google/2.png)  
  
And finally remove your contacts from GMail and stop the sync.  
  
Install the [CardDAV-Sync](<https://play.google.com/store/apps/details?id=org.dmfs.carddav.Sync>) app on your Android device (it costs 1.90E). Run the application and set up a CardDAV account. The CardDAV URL can be found in the ownCloud web interface when you navigate to the contacts app and click on the cog wheel icon in the lower left corner and then on the globe icon. It looks something like _https://demo.owncloud.org/remote.php/carddav/addressbooks/test/contacts_.  
A good replacement is [Contacts+](<https://play.google.com/store/apps/details?id=com.contapps.android>).  
  
  
**Contacts-Calendar**  
  
There is another pretty good solution for syncing an Android phone with a CalDAV/CardDAV if you don't want to spend money. It's called [DAVdroid](<https://f-droid.org/repository/browse/?fdfilter=DAVDroid&fdid=at.bitfire.davdroid>) and it is open source, so you can download it from [F-Droid](<https://f-droid.org/repository/browse/>).
