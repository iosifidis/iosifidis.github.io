#!/bin/bash

echo 'Install MATE Desktop on openSUSE by Efstathios Iosifidis'
echo
sudo zypper in gnome-main-menu mate-backgrounds mate-control-center mate-dialogs caja mate-icon-theme mate-notification-daemon mate-polkit marco mate-session-manager mate-settings-daemon mate-desktop mate-panel caja-image-converter caja-open-terminal caja-sendto caja-share dconf-editor mate-dictionary mate-disk-usage-analyzer mate-icon-theme-faenza mate-netspeed mate-screenshot mate-search-tool mate-sensors-applet mate-system-log mate-user-share mozo python-caja atril engrampa eom gucharmap mate-applets mate-calc mate-power-manager mate-media mate-screensaver mate-system-monitor mate-terminal mate-themes mate-menus atril-caja caja-engrampa marco-themes mate-common mate-icon-theme-faenza-dark mate-icon-theme-faenza-gray mate-indicator-applet patterns-openSUSE-mate_basis pluma lightdm git

echo
#Your /etc/sysconfig/displaymanager will be copied to a file, so you'll be able to reset it.
sudo cp /etc/sysconfig/displaymanager /etc/sysconfig/displaymanager.old
#It'll remove the file displaymanager and it'll create the file again with the nessecary commands.
sudo rm /etc/sysconfig/displaymanager
git clone https://github.com/iosifidis/13.2.git
cd 13.2
sudo cp displaymanager /etc/sysconfig/displaymanager
cd ..
rm -Rf 13.2
rm mate.sh

echo 'Your computer is going to reboot'

sudo shutdown -r now

exit 0
