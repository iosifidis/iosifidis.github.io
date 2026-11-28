#!/bin/bash

echo 'Install easy-openSUSE 13.2 by Efstathios Iosifidis'  
echo
sudo zypper up
# Codecs
# sudo zypper ar -f http://ftp.gwdg.de/pub/linux/packman/suse/openSUSE_13.2 packman
# sudo zypper ar -f http://opensuse-guide.org/repo/13.2 libdvdcss
# sudo zypper ref
# sudo zypper install libxine2-codecs ffmpeg lame gstreamer-plugins-bad gstreamer-plugins-ugly gstreamer-plugins-ugly-orig-addon gstreamer-plugins-libav gstreamer-0_10-plugins-bad gstreamer-0_10-plugins-ugly gstreamer-0_10-plugins-ugly-orig-addon gstreamer-0_10-plugins-ffmpeg libdvdcss2
echo
sudo OCICLI https://dl.dropboxusercontent.com/u/20413076/Programs/opensuse/64bit/codecs-gnome.ymp
#Skype 64bit
sudo zypper install pulseaudio alsa-plugins-pulse alsa-plugins-pulse-32bit pavucontrol libv4l libv4l-32bit libv4l1-0 libv4l1-0-32bit libv4l2-0 libv4l2-0-32bit libv4lconvert0-32bit libqt4 libqt4-x11 libsigc++2 libpng12-0 dkms
# Programs
mkdir easy
cd easy
wget https://dl.dropboxusercontent.com/u/20413076/Programs/opensuse/64bit/viber.rpm
wget https://dl.dropboxusercontent.com/u/20413076/Programs/opensuse/64bit/google-musicmanager-beta_current_x86_64.rpm
wget https://dl.dropboxusercontent.com/u/20413076/Programs/opensuse/64bit/google-talkplugin_current_x86_64.rpm
wget https://dl.dropboxusercontent.com/u/20413076/Programs/opensuse/64bit/skype-4.3.0.37-suse.i586.rpm
wget https://dl.dropboxusercontent.com/u/20413076/Programs/opensuse/64bit/teamviewer_linux.rpm
wget https://dl.dropboxusercontent.com/u/20413076/Programs/opensuse/64bit/VirtualBox-4.3-4.3.18_96516_openSUSE123-1.x86_64.rpm
echo
sudo zypper in *.rpm
echo
wget https://dl.dropboxusercontent.com/u/20413076/Programs/opensuse/64bit/Oracle_VM_VirtualBox_Extension_Pack-4.3.18-96516.vbox-extpack
VBoxManage extpack install Oracle_VM_VirtualBox_Extension_Pack-4.3.18-96516.vbox-extpack --replace
echo
#fonts
sudo OCICLI https://dl.dropboxusercontent.com/u/20413076/Programs/opensuse/64bit/fontconfig-infinality.ymp
# sudo zypper ar -f http://download.opensuse.org/repositories/home:/nick31:/INFINALITY-ULTIMATE/openSUSE_13.2/ Infinality-Ultimte
# sudo zypper in cairo-devel cairo-tools fontconfig fontconfig-devel freetype2-devel libcairo-gobject2 libcairo-script-interpreter2 libcairo2 libfreetype6
echo
sudo zypper install pidgin audacity mc filezilla gtranslator gnome-subtitles powertop gparted meld git hplip dropbox nautilus-extension-dropbox youtube-dl smplayer easytag epiphany gnome-common dconf-editor gcc aria2 imagewriter gnome-boxes make sox htop gnome-weather gnome-gmail gnome-gmail-notifier simplescreenrecorder photorec epiphany gnome-software
echo
cd ..
rm easy
echo
echo ‘Please run as root the command: /etc/init.d/vboxdrv setup'
echo
echo 'Your computer is going to reboot'

sudo shutdown -r now

exit 0
