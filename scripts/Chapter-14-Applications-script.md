# Chapter 14: Applications

CyberNest | Complete Software Walkthrough

- Video length: 07:28 (title card 0:00–0:04, closing card at 07:23)
- Narration: 1195 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** The Applications page is the organization's app catalogue. Here the Organization Admin uploads company apps as APK files, installs them on phones without the user having to do anything, and blocks apps across the whole organization. In this chapter, Ayesha Siddiqui adds a new app, assigns it to a department, installs it on one more phone, and looks at every other action on the page.

## The catalogue

**[00:30]** Applications is in the Operations group of the menu. The cards at the top count the apps. Nexora Logistics has nine applications: six Enterprise apps, four from the Policy Template and two of its own, and three Public apps. Two apps are blocked. Installed Applications counts the catalogue apps that are installed on at least one phone. Pending Installations counts app commands, install, block or unblock, that the phones have not confirmed yet.

**[00:58]** Below the cards, the search box matches an app's name or package, and the two lists show only one category, or only allowed or blocked apps.

**[01:08]** The table shows each app's name, package name and version, its category, and its install type. Size and Uploaded show the size of the stored APK file and its upload date. Assigned counts the phones the app is assigned to, and Installed the phones that actually have it. Then the status, Allowed or Blocked, and the actions.

**[01:28]** The four apps of the Logistics Field Kit come from the Super Admin's Policy Template, as chapter four showed. They are Locked, with a small lock and the template's name. Ayesha can assign and install them, but Edit, Block and Delete are greyed out: only the Super Admin can change or remove them.

**[01:47]** ClipStream Video is a Public app with no APK. It is in the catalogue only so that it can be blocked, so Install to Device is greyed out. If the CyberNest app itself is listed here, it is marked System Protected, and it can never be blocked or deleted.

## Adding an app

**[02:03]** The finance team has a new expense app. Ayesha clicks Add Application. The form opens with a drop zone at the top: an APK file can be dragged onto it, or chosen by clicking. Only files ending in dot A P K are accepted, up to a hundred and fifty megabytes.

**[02:21]** She chooses the file nexora expense claims, version one point zero point three. The drop zone shows the file name and its size, twelve point four megabytes, and the name box is filled in from the file name. She replaces it with a cleaner name: Nexora Expense Claims.

**[02:38]** The package name and the version are optional, because the server reads both from the APK itself. If a package name is typed, it must match the one inside the file.

**[02:49]** Install Type decides what happens on the phone. Required: if the user removes the app, it is installed again automatically. Optional: a normal app, which the user may remove. Locked: the user cannot uninstall it at all. Category is Enterprise, for company apps, or Public. Ayesha chooses Optional and Enterprise.

**[03:08]** She had typed com dot nexora dot expense as the package name. When she clicks Add Application, the server checks the file and refuses: Package name mismatch. The uploaded APK belongs to com dot nexora dot expenses, not com dot nexora dot expense. She clears the box, so the name is simply taken from the file.

**[03:29]** This time the upload works. A progress bar shows the upload, and then the server checks the APK. The message says: Application added. The new row is at the top, with the package name and the version, one point zero point three, both read from the file, and the size of the stored APK. It is assigned to no phones yet.

## Assigning an app

**[03:50]** Assign puts the app on a group of phones. The window has two tabs: Assign, and Assigned, which lists the phones that already have it. On the Assign tab, Ayesha can pick one or more departments, or individual devices from the full list below.

**[04:05]** She ticks Finance. All three Finance phones are ticked at once, each with an online or offline badge; she could untick some to narrow the choice, and the links all and none tick or clear the whole group. The note says: the app is installed on every selected device. She clicks Assign to three devices.

**[04:24]** The result says: Assigned to three devices, install sent to three. A progress bar follows the installs: a command is sent to each phone, the CyberNest app downloads the APK and installs it silently, and reports back. Phones that already have the app are skipped. A few seconds later the bar is full: Finished, three installed.

**[04:45]** The Assigned tab lists the phones by department, each marked Installed or Not installed. Phones can be unassigned one by one, or a whole department at once. As the note explains, unassigning only removes the assignment: the app stays on the phone, unless the application is deleted.

## Install to one device

**[05:03]** Install to Device puts an app on a single phone. As the window explains, it pushes a silent install command: no confirmation is needed on the phone, because CyberNest is its Device Owner. The search box finds a phone by device name, employee or model. Ayesha searches for Saad, picks his phone, and clicks Push Install.

**[05:24]** The window shows: Sent to device, waiting for download and install. When the phone reports back, it changes to: Installed successfully. If the app were already on that phone, the server would refuse a second install.

## Blocking an app

**[05:38]** Block works across the whole organization. Ayesha clicks Block on Nexora Fuel Log. The message says: Blocked, nineteen devices notified. Every phone that has the app installed receives a block command, and the app is hidden there. The status changes to Blocked. A blocked app cannot be assigned or installed until it is allowed again.

**[05:58]** Ayesha clicks Unblock. The message says: Allowed, nineteen devices notified, and the app comes back on those phones. To block an app on only one phone, use the Apps tab of that device, as chapter ten showed.

## Edit and delete

**[06:11]** Edit changes an app's name, version, install type or category. A new APK can be dropped in to replace the stored one, for example for an update; if its package name differs, the server corrects it from the file.

**[06:25]** Delete asks first: if you delete this application, it will also be removed and uninstalled from all devices. Are you sure you want to continue? Yes, Delete sends an uninstall command to every phone that has the app. Ayesha cancels.

## Install history

**[06:40]** At the bottom of the page, Install History lists every completed install: the app and its version, the phone, who installed it, and when. Ayesha's four new installs are at the top: three Finance phones and Saad's phone. Refresh reloads the list.

## Summary

**[06:56]** To sum up: the Applications page holds the organization's apps, with an install type that decides how firmly each app stays on the phone. Apps are uploaded as APK files, assigned to departments or phones, and installed silently, with progress shown live. Block and Unblock work on every phone at once, and Delete uninstalls everywhere. In the next chapter, we look at the Device Map, location and geofencing.

