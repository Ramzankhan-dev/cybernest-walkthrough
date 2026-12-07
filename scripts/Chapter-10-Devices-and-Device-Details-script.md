# Chapter 10: Devices & Device Details

CyberNest | Complete Software Walkthrough

- Video length: 09:16 (title card 0:00–0:04, closing card at 09:10)
- Narration: 1501 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** Once phones are enrolled, the Organization Admin manages them on the Devices page. In this chapter, Ayesha Siddiqui opens the Field Operations department, looks at the device cards, and then goes through every tab of one phone's details: General, Location, Apps, Policy and Commands.

**[00:24]** As we saw in the previous chapter, the Devices page starts with one card per department, plus the Unassigned Devices card for phones without a department. Field Operations has fourteen phones. Ayesha clicks its card.

## Device cards

**[00:38]** Each phone has a card. At the top are the device name and a badge, online or offline. A phone counts as online when it has checked in within the last ninety seconds. Below are the device UID, the IMEI, the Android version, the battery level, the type of enrollment, and the user the phone belongs to. The Enrollment row says Profile Enrollment or Normal Enrollment, depending on whether an enrollment profile was used, as chapter nine explained.

**[01:06]** The card for NX FLD eleven shows offline: it has not checked in for a while. Its data stays visible, so Ayesha can still see what the phone last reported.

**[01:17]** The buttons at the bottom of a card are shortcuts. View opens the details. Lock locks the phone, and on a locked phone the same button says Unlock. Sync asks the phone to check in at once. A phone that is still waiting for enrollment also has a Show QR button, as chapter nine showed, and the Super Admin sees no command buttons at all, because the Super Admin cannot send commands. Ayesha clicks Sync on NX FLD zero two, and a message confirms: sync sent to NX FLD zero two.

**[01:48]** Remove takes the phone out of CyberNest. The browser first asks: Remove NX FLD zero two? This unenrolls it permanently. If Ayesha confirms, the device record is deleted with its policies, app list and command history, and the phone is no longer linked to its employee. If it was a pre-approved company phone, its pre-approval becomes Available again, so it can be enrolled with a new QR code.

**[02:14]** Above the cards, the search box finds phones in this department by device name, IMEI or user. Ayesha types Saad and clicks Filter, and only Saad Rauf's phone is left. Clearing the box and clicking Filter again shows all fourteen phones.

## General

**[02:29]** View opens the device details. The title shows the device name and the user, here NX FLD zero two and Saad Rauf. Close, on the right, goes back to the cards. Below the title are the five tabs. General opens first.

**[02:44]** The General tab is a table about the phone and its user. First the device name, the device UID, and the assigned user, with the user's email, phone number and designation from the Employees page. Then the department, and the type of enrollment, with the profile's name if one was used. Then the hardware: manufacturer, model, the Android device ID and the IMEI.

**[03:06]** Further down: the Android version, the memory, and the storage used out of the total. Network shows the current connection, here the office Wi-Fi. Then the battery level, the status, online or offline, the time the phone was last seen, and the date it was enrolled.

**[03:23]** For comparison, here is NX FLD eleven, which is offline. Its status says offline, and Last seen shows when it last checked in, three days ago. It last reported a mobile network connection and seventy percent battery.

**[03:37]** Back on NX FLD zero two, the buttons below the table send the most common commands. Lock shows a full-screen lock on the phone that the user cannot close, even by restarting the phone, until Unlock is sent. Ring makes the phone ring at full alarm volume, with a notification, so it can be found. Sync asks for a fresh check-in. Ayesha clicks Ring, and the message confirms: ring sent to NX FLD zero two.

**[04:04]** Wipe is the most serious command. It erases all data on the phone with a full factory reset, so the phone starts again as if it were new, and CyberNest no longer manages it. The browser warns: This will permanently erase all data on NX FLD zero two. This cannot be undone. Continue? Ayesha cancels.

## Location

**[04:25]** The Location tab shows the phone's last reported position, with the time and the coordinates, on a map. Open in Google Maps opens the same point in Google Maps. Locate Device asks the phone to report its position again now; the new position appears here within a few seconds. If a phone has never reported a position, the tab says so and suggests clicking Locate Device.

**[04:49]** Below the map is the geofence: a circle, given by a centre point and a radius in metres. If the phone leaves this area, an alert is logged, and the exits are listed under Geofence Exit History. Chapter fifteen covers location and geofencing in detail.

## Apps

**[05:06]** The Apps tab lists the apps installed on the phone, as the phone last reported them. Request update from device asks the phone for a fresh list; after a few seconds, Refresh list shows it. The tabs above the table filter the list: all apps, unblocked apps, or blocked apps, each with its count.

**[05:25]** Some apps cannot be touched. The CyberNest app itself is marked System Protected: it manages the phone, so it can never be blocked or uninstalled. The apps of the organization's Policy Template are marked Policy Template; only the Super Admin can remove them. These rows have no Block or Uninstall buttons, and even a command sent another way would be refused by the server.

**[05:49]** Every other app has two buttons. Block hides the app on the phone, so it cannot be opened, and Unblock brings it back. Uninstall removes it from the phone. The table is updated at once, and a few seconds later it is reloaded with what the phone actually reports. TikTok and Ludo King are already blocked on this phone. Ayesha blocks YouTube as well. The status changes to blocked, and the Blocked apps tab now counts three.

## Policy

**[06:14]** The Policy tab shows the policies on this phone. Currently assigned policy lists each active one with what it enforces. NX FLD zero two has Field Staff Standard, the default policy of its department. Below is the assignment history: every policy that was assigned to, or removed from, this phone, with the time and who did it. A badge shows the state of each entry: Active, Unassigned, Re-applied later when the same policy was assigned again, or Assigned, policy disabled when the policy itself has been switched off. Refresh reloads both lists.

**[06:50]** Under Apply a saved policy, Ayesha can pick one of the organization's policies and apply it to this phone, or unassign policies. With no policy selected, the button says Unassign all policies: it removes every policy from the phone and reverses their restrictions. With one policy selected, only that one is removed, and the others stay. At the bottom is a list of all the organization's policies, for reference. Assigning policies is covered in detail in chapter twelve.

## Commands

**[07:20]** The Commands tab has all the remote commands for one phone. As the note says, the CyberNest app on the phone carries them out, so the phone must be online, and the app must be Device Owner.

**[07:32]** The first four buttons switch something on or off, and each shows the action for the current state: Block camera, Block Bluetooth, Lock, and Enable Kiosk. Block camera turns the camera off for every app, and Block Bluetooth turns Bluetooth off and stops the user from turning it back on. Enable Kiosk pins the phone to a single kiosk screen; chapter twenty-three shows it on the phone. Then come Ring, Sync, Refresh Policy, which makes the phone fetch and apply its policies again, Restart, which reboots the phone, and Wipe.

**[08:04]** Ayesha clicks Block camera. The message confirms that the command was sent, and the button now says Unblock camera. When the tab opens, the state of these four buttons is loaded from the server, so they always show what the phone should be doing right now. For kiosk mode, the state is checked again a few seconds after the command, in case the phone could not switch.

**[08:26]** Below is the command history of this phone: every command, its status, when it was issued and when it was carried out. The commands Ayesha sent in this chapter are at the top with the status sent. When the phone confirms a command, its status becomes executed, with the time. Chapter thirteen covers commands and the Command Center for many phones at once.

## Summary

**[08:47]** To sum up: the Devices page shows each department's phones as cards, with quick buttons and a search. The device details have five tabs: General for the phone and its user, Location for the map and geofence, Apps to block or uninstall apps, Policy for the assigned policies, and Commands for every remote command and its history. In the next chapter, we create policies.

