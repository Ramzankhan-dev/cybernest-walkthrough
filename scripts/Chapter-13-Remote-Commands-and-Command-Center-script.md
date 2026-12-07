# Chapter 13: Remote Commands & Command Center

CyberNest | Complete Software Walkthrough

- Video length: 07:14 (title card 0:00–0:04, closing card at 07:08)
- Narration: 1200 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** Chapter ten showed the commands for a single phone, on the Commands tab of its details. The Command Center sends commands to many phones at once, and keeps track of every command in the organization: which ones are still waiting, which were carried out, and which failed. Ayesha Siddiqui opens it from Commands, in the Operations group of the menu.

**[00:25]** First, how a command reaches a phone. When an admin sends a command, the CyberNest server records it, and hands it to Firebase Cloud Messaging, Google's push service, which delivers it to the phone. The CyberNest app on the phone carries out the command and reports back to the server: done, or failed, with the reason. Each of these steps shows up in the Command Center.

**[00:47]** At the top is the panel for sending a command. Below are three tabs, Pending, Completed and Failed, a filter bar, and the table of commands. Refresh, in the corner, reloads the table.

## Sending a command

**[00:58]** First, Ayesha chooses which phones to show. The list starts at All Devices, every phone in the organization. She can narrow it to one department; she picks Field Operations.

**[01:09]** Each phone appears as a tick box, with its name, the employee in brackets, and the department. Ayesha ticks three phones: NX FLD zero two, zero four and zero seven. The Send button counts them: Send to three devices. With no phone ticked, the button is greyed out.

**[01:27]** The second list holds the commands. Sync Device makes the phone check in at once, so its battery, network and last-seen time are up to date. Lock Device shows the full-screen lock; it is lifted with Unlock, on the phone's own Commands tab. Ring Device rings the phone at full volume. Restart Device reboots it. Lock is stored on the server only when the phone confirms it, so the lock state shown on the dashboard always matches what the phone really did.

**[01:55]** Refresh Policy makes the phone fetch all its policies again and apply them. Request Device Info, Apps, asks the phone for a fresh list of its installed apps, which then appears on the Apps tab of the device. And Factory Reset erases the phone completely; after a reset, CyberNest no longer manages it, and it has to be enrolled again. Ayesha chooses Refresh Policy.

**[02:19]** She clicks Send to three devices. The message says: Command dispatched to three devices. Each phone gets its own command, and three new rows appear at the top of the table, one per phone. The ticks are cleared, ready for the next command. If one of the phones could not receive commands at all, for example because it never finished enrolling, the server skips that phone and sends to the others.

**[02:42]** Factory Reset is treated with care. When Ayesha ticks NX FLD eleven and chooses Factory Reset, the browser first asks: This is a destructive or impactful command, wipe. Continue? She cancels, and nothing is sent.

## Pending

**[02:58]** The Pending tab lists every command that the phone has not confirmed yet. The columns are the command ID, the command, the device, the employee, who sent it, when, the status, and the actions.

**[03:10]** A command can have two states on this tab. Pending means CyberNest has recorded it, but has not yet handed it over for delivery. Delivered means it has been sent to the phone, and CyberNest is waiting for the phone to confirm that it was carried out. A command that is still Pending has a Cancel button, so it can be stopped before it is sent.

**[03:30]** Sent By shows the name of the admin who sent the command. The three new Refresh Policy commands are Delivered. The older rows below are the three commands that the Dashboard's Pending Commands card counted in chapter seven. One of them, locate device, went to NX FLD zero three, which is offline. It stays here until the phone is back online and confirms it. Commands created by policies appear here too: when Ayesha assigned a policy in the previous chapter, each of its rules became a command in this list.

## Completed

**[04:02]** When the CyberNest app on the phone has carried out a command, it reports back, and the command moves to the Completed tab with the status Completed. Most commands here have a Resend button, which sends the same command to the same phone again.

**[04:16]** App commands, such as block app or uninstall app, have no Resend button here: they are sent again from the Applications page, which the next chapter covers.

**[04:26]** The filter bar narrows the table. The second box takes an exact command type. Ayesha types sync and clicks Filter, and only the sync commands are left. She clicks Resend on the first one, and the message says: Command resent. The new command starts again on the Pending tab. A successful install command is also recorded in the app's install history, which the next chapter shows.

## Failed

**[04:49]** The Failed tab lists the commands that the phone could not carry out. The reason the phone gave is shown in red under the status. Here, an enable kiosk command on NX WHS nineteen failed two days ago, because the phone refused lock task mode. This is the failure that made the phone show Policy Failed on the Compliance page.

**[05:10]** Retry sends the failed command again. Ayesha clicks it, and the message says: Command retried. The failed row stays on this tab until its retry is completed. On the Pending tab, the new command is marked retry, next to its name.

**[05:25]** The first box of the filter bar searches by device name, employee, device UID or command. Ayesha searches for Saad on the Pending tab, and finds the Refresh Policy command she sent to his phone.

## Commands for one phone

**[05:38]** Commands sent from a single phone's details land in the same list. Ayesha opens NX FLD zero four, Haris Mughal's phone, and goes to its Commands tab. The third button says Lock, because the phone is not locked. She clicks it. The message says: lock sent to NX FLD zero four, and the button now says Unlock.

**[05:59]** On the phone, a full-screen lock appears that Haris cannot close, even by restarting the phone. Back in the Command Center, the lock command is at the top of the Pending tab, Delivered, waiting for the phone's confirmation. When Ayesha later clicks Unlock, the phone is released, and that command is listed here as well. Chapter twenty-three shows the lock screen on the phone itself.

## Who can send commands

**[06:22]** Every command is carried out by the CyberNest app on the phone, so the phone needs the app as Device Owner, and a working connection. The Super Admin sees this page read-only: the command history is shown, but there is no panel for sending, and no Cancel, Resend or Retry. A Department Manager uses the Command Center too, but only for the phones of their own department, as chapter twenty shows.

## Summary

**[06:47]** To sum up: the Command Center sends a command to many phones at once, picked by department. Every command then goes through Pending and Delivered, and ends up Completed or Failed. Pending commands can be cancelled, completed ones resent, and failed ones retried. In the next chapter, we look at applications: uploading, installing and blocking apps.

