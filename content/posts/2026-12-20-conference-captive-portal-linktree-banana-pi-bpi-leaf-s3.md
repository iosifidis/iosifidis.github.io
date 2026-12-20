---
title: "Conference Captive Portal & Linktree: A Standalone Wi-Fi Onboarding Hub with Banana Pi BPI-Leaf-S3"
date: 2026-12-20T09:00:00.000Z
lastmod: 2026-12-20T09:10:00.000Z
slug: "conference-captive-portal-linktree-banana-pi-bpi-leaf-s3"
categories:
  - "esp32"
  - "Banana-pi"
  - "bpi-leaf-s3"
  - "Open-source"
  - "Linux"
  - "Hardware"
  - "Conference"
featured_image: "/images/bpi/leaf-s3/bpi_leaf_s3_banner.jpg"
author: "Efstathios Iosifidis"
---

![Conference Captive Portal & Linktree: A Standalone Wi-Fi Onboarding Hub with Banana Pi BPI-Leaf-S3](/images/bpi/leaf-s3/bpi_leaf_s3_banner.jpg)

Anyone who has attended a conference, workshop, or tech meetup knows the exact same scenario: dozens of participants struggling to type a long, complicated Wi-Fi password on tiny smartphone screens while also searching for the day's schedule or feedback form. **Conference Captive Portal & Linktree** is an open-source project (licensed under **AGPL-3.0**) that solves this problem using a tiny **Banana Pi BPI-Leaf-S3 (ESP32-S3)** board.

## What It Is and What Problem It Solves

The **Banana Pi BPI-Leaf-S3** is a compact, low-power development board based on the ESP32-S3 microcontroller (Dual-Core 240 MHz), featuring Wi-Fi, Bluetooth LE, a USB-C port, 8 MB Flash, 2 MB PSRAM, and a built-in RGB NeoPixel LED. Because it can be powered by any USB port or a simple power bank, it easily transforms into a portable Onboarding Hub for any event venue.

Instead of trying to handle the entire conference's internet traffic on the ESP32-S3, it follows a smart model: *connect → copy the password → switch to the main, fast Wi-Fi*. Because the ESP32-S3's SoftAP ideally serves up to 4–8 simultaneous devices, this flow allows hundreds of attendees to be served sequentially without congesting the network. Furthermore, the software runs 100% standalone, with no external libraries and no internet connection required.

## The Attendee Experience in Practice

As soon as a participant connects to the open (or optionally password-protected) `Conference-Welcome` network, their phone automatically detects the Captive Portal on Android, iOS, macOS, or Windows and opens the welcome page at `http://192.168.4.1/`. There, they find:

* **Bilingual support (EL / EN):** A language toggle button in the top-right corner so each visitor can view the portal in Greek or English without affecting anyone else.
* **Live Announcement Banner:** Color-coded alerts (blue, green, orange, red) for coffee breaks, reminders, or last-minute room changes.
* **1-Tap Wi-Fi Copy:** The name and password of the venue's main Wi-Fi with a button for instant copying to the clipboard.
* **Up to 6 Linktree Buttons & Offline Info:** Links for the schedule, speakers, map, or feedback form, as well as essential information (e.g., registration desk, first aid) that remains available even offline.

![Captive Portal](/images/bpi/leaf-s3/captive-portal.png)

> **💡 Tip for Organizers (Welcome QR Code):** Print a Wi-Fi QR Code on stands or badges containing `WIFI:T:nopass;S:Conference-Welcome;;`. Attendees simply scan it with their phone's camera, and the Captive Portal opens immediately without having to search for the network manually.

## Live Management and Analytics from `/pinakas`

The organizer does not need to recompile the code to change a text or a link. While connected to the same network, they simply visit `http://192.168.4.1/pinakas` (protected by HTTP Basic Auth). From this also bilingual web interface, they can update the Live Banner, the main Wi-Fi credentials, the texts, and the 6 Linktree buttons in real time.

All settings and counters are permanently stored in Flash memory via `Preferences` (NVS namespace `confportal`), so they remain intact even if the board is unplugged. At the top of the admin panel, live statistics are displayed: portal views, Wi-Fi password copies, currently connected devices, and clicks per Linktree button. The data can be easily exported to **CSV** (for LibreOffice Calc, Excel, or Google Sheets) and **JSON**, and there is also a Reset Stats option to clear counters before the event begins.

For quick visual status confirmation without a screen, the built-in NeoPixel LED (`GPIO48`) lights up **orange** during startup, **green** when ready for operation, and gives a brief **blue flash** on every new page view or visitor click.

![Admin Panel](/images/bpi/leaf-s3/captive-portal-admin.png)

## How to Set It Up on Linux (with `arduino-cli`)

The firmware installation has been tested on Fedora Linux 45 using the official `arduino-cli` from the terminal, without requiring a heavy IDE. After connecting the board via USB-C (confirm recognition with `lsusb`) and loading the `cdc_acm` driver if needed while granting permissions to `/dev/ttyACM0`, the process is as follows:

1. Install `arduino-cli` into the `~/.local/bin` directory.
2. Add the official Espressif Board Manager URL and install the `esp32:esp32` core, which includes support for the `esp32:esp32:bpi_leaf_s3` board.
3. Compile the project using:

```bash
arduino-cli compile --fqbn esp32:esp32:bpi_leaf_s3 code/ConferencePortal
```

> **⚠️ Important for Security:** Before uploading, open the `code/ConferencePortal/ConferencePortal.ino` file and change the default credentials (`ADMIN_USER`: `admin`, `ADMIN_PASS`: `conf2026!`), as well as optionally the `ADMIN_PATH` (`/pinakas`). If a connection error occurs during upload, hold down the **BOOT** (`IO0`) button, press and release **RST**, release **BOOT**, and repeat the upload command.

## What's Coming Next (Roadmap)

The capabilities of the ESP32-S3 (8 MB Flash, Bluetooth 5 LE, I2C, Li-Ion charging) leave plenty of room for expansion. The project's roadmap includes ideas such as:

* **Offline QR Code & Calendar/Contact Files:** Dynamic in-page QR Code generation, as well as download buttons for `.ics` (Add to Calendar) and `.vcf` (event secretariat vCard) files.
* **Moving the UI to LittleFS:** Storing compressed files (`.html.gz`, `.css.gz`, `.js.gz`) in Flash memory for a full offline schedule per room and SVG floor plans.
* **"Now & Next" and Mini Q&A Sections:** Connecting an I2C RTC module (DS3231) to automatically highlight the current talk, along with a simple polling/Q&A tool for workshops.
* **Config Backup/Restore & Hardware Extensions:** Export/Import config in JSON for easy cloning across multiple boards, a portable 3D-printed stand with a 3.7V Li-Ion battery, an SSD1306 OLED screen for live counters, and a microSD card for serving large PDFs.

## Sources & Useful Links

* [Project GitHub Repository](https://github.com/iosifidis/ConferencePortal) – Full technical specifications, architecture, AGPL-3.0 license, and detailed Linux build/upload commands.
* [Banana Pi BPI-Leaf-S3 Documentation](https://docs.banana-pi.org/en/BPI-Leaf-S3/BananaPi_BPI-Leaf-S3) – Official documentation from Banana Pi.
* [Wiki Banana Pi BPI-Leaf-S3](https://bpi-steam.com/Leaf_S3_doc/en/) – The BPI-Leaf-S3 Wiki.
