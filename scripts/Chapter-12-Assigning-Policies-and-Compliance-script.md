# Chapter 12: Assigning Policies & Compliance

CyberNest | Complete Software Walkthrough

- Video length: 09:23 (title card 0:00–0:04, closing card at 09:17)
- Narration: 1455 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** A policy does nothing until it is assigned to phones. In this chapter, Ayesha Siddiqui assigns the Delivery Riders policy from the previous chapter: first to one phone, then to a whole department. She looks at a phone's assignment history, removes a policy again, and then checks the Compliance page, which shows whether every phone is actually following its policies.

## Assign to a device

**[00:28]** On the Policies page, Delivery Riders is on no phones and no departments yet. Ayesha clicks Assign in its row. A small window opens, titled Assign Delivery Riders. The two buttons at the top choose where the policy goes: To Device, for a single phone, or To Department, for every phone in a department. Cancel, or the cross in the corner, closes the window without changes.

**[00:51]** To Device is selected. The list shows every phone of the organization, with the name of the employee it belongs to. A phone that has not finished enrolling, like NX NEW forty-seven, cannot receive a policy yet; the server would refuse it. Ayesha picks NX FLD zero two, Saad Rauf's phone, and clicks Apply.

**[01:13]** The message says: Policy applied, ten rules sent. Each rule is a command that goes straight to the phone, where the CyberNest app applies it. Here they are: mobile data always on, USB file transfer, USB debugging, hotspot, factory reset, unknown sources, auto-lock, the password rule, and one command for each of the two blocked apps. The phone already had Field Staff Standard. A phone can carry several policies at once, so the commands are built from all of its policies together, and a new policy never cancels an earlier one. The Devices count of Delivery Riders is now one.

**[01:49]** When policies are combined, the strictest setting wins. A feature is blocked if any of the phone's policies blocks it. The longest minimum PIN length applies, and the lowest number of failed attempts and the shortest auto-lock time. The blocked apps of all the policies are added together. Besides these commands, the CyberNest app reads the phone's combined policy from the server every thirty seconds. It re-applies the scheduled rules and keeps the blocked apps hidden, so the phone stays in line even if a command was missed.

## Assign to a department

**[02:21]** All the riders work in Field Operations, so Ayesha assigns the policy to the whole department. She clicks Assign again, chooses To Department, and picks Field Operations from the list.

**[02:32]** She clicks Apply. The message says: Policy applied to fourteen devices in department. Every phone of the department's employees receives the policy. Delivery Riders also becomes the department's default policy, so a phone given later to an employee of this department receives it too. In the table, Delivery Riders now shows fourteen devices and one department, and on the Departments page, Field Operations lists Delivery Riders as its default policy.

**[03:02]** Field Staff Standard was the old default of Field Operations, so its department count drops to one. Its assignments stay, though: the Field Operations phones keep Field Staff Standard as well, until Ayesha removes it.

## A phone's policies

**[03:16]** To see the policies of one phone, Ayesha opens Devices, then Field Operations, and views NX FLD zero two. On the Policy tab, Currently assigned policy lists each active policy, with a short summary of what it enforces. Saad's phone has two: Delivery Riders and Field Staff Standard. Refresh reloads this tab.

**[03:37]** Below is the assignment history: every time a policy was assigned to this phone or removed from it, newest first, with the date, the time, and who did it. The badge shows each entry's state. The department assignment of Delivery Riders is Active. The earlier assignment to this one phone shows Re-applied later, because the same policy was assigned again. Field Staff Standard is still Active. If a policy is disabled on the Policies page, its entry here says Assigned, policy disabled, and it comes back into force when the policy is enabled again.

**[04:12]** Under Apply a saved policy, the list and the Apply policy button assign a policy to this phone only, just like the Assign window. The third button removes policies. With no policy selected, it says Unassign all policies. When Ayesha selects Delivery Riders, it changes to Unassign selected policy. Apply policy is only active once a policy is selected; after applying, a message shows how many rules were sent, and the lists on this tab reload.

**[04:42]** She clicks it, and the browser asks: Remove only Delivery Riders from this device and reverse what it enforces? Other assigned policies stay. Reversing is careful: a rule is lifted only if no other policy on the phone still needs it. Mobile data always on, for example, stays, because Field Staff Standard requires it too.

**[05:03]** Ayesha confirms. The message says: Policy Delivery Riders reversed and unassigned. Only Field Staff Standard is left. The history now starts with an Unassigned entry, and the earlier Delivery Riders entries are marked Unassigned too.

**[05:18]** With nothing selected, the button removes every policy from the phone. The browser asks: Remove all policies from this device and reverse their restrictions, such as camera, Wi-Fi and kiosk? Ayesha cancels.

## Compliance

**[05:32]** Next, the Compliance page, under Security in the menu. Its title is Policy Assignment and Compliance. The cards at the top count the phones. Devices with Policy: forty-five phones have at least one active policy. Compliance percent is the share of those that are compliant, here sixty percent.

**[05:50]** Each phone with a policy has one of four states. Compliant means the phone has checked in since its latest policy was assigned, and it is online now. Non-Compliant means it has a policy but is offline, so CyberNest cannot confirm that the rules are in force.

**[06:08]** Pending Sync means the phone has not checked in since its latest policy was assigned. Policy Failed means a command for this phone has failed since the assignment. And No Policy counts the phones without any active policy; they are not part of the percentage. Disabled policies are ignored on this page, and phones that are still waiting for enrollment are left out. The server uses exactly the same rules when the CyberNest app on a phone asks for its own compliance status, so the dashboard and the phone always agree.

**[06:40]** The table has a row for every enrolled phone: the device, the employee, the department, and the active policies. Version shows each policy's version number, which goes up every time the policy is edited. Then the status, and Last Sync, the last time the phone checked in.

**[06:57]** Right now, most of the Field Operations phones show Pending Sync: they have just received Delivery Riders and have not checked in since. As soon as each online phone sends its next check-in, it becomes Compliant. Saad's phone is Compliant again, because its newest policy is the one it already had.

**[07:16]** The list above the table shows phones with one status only. Non-Compliant shows four offline phones; the first, NX WHS twenty-two, last checked in eight hours ago. When it comes back online and checks in, it becomes Compliant again without any action. Pending Sync shows the Field Operations phones. Policy Failed shows NX WHS nineteen, where a kiosk command failed. No Policy shows the two new phones that do not belong to a department yet.

**[07:46]** The search box finds a phone by device name, model, UID or employee. Ayesha searches for Saad. Force Sync, in the last column, tells the phone to fetch all its policies again and apply them, as the Refresh Policy command does. She clicks it, and the message says: Sync requested. The Refresh button next to Search reloads the cards and the table.

## Unassign All

**[08:08]** Back on the Policies page, Unassign All takes a policy off every phone at once. The browser asks: Unassign Delivery Riders from all devices? This will send unblock and reverse commands to each device, and clear the assignment. It also stops the policy being any department's default. Ayesha cancels: the riders keep their policy. Every assignment, removal and force sync in this chapter is also recorded in the Audit Logs, which chapter sixteen covers.

**[08:37]** Finally, a disabled policy cannot be assigned. Ayesha disables Finance Secure and tries to assign it to a Finance phone. The window shows: This policy is disabled. Enable it before assigning. Once she enables it again, it can be assigned as usual.

## Summary

**[08:53]** To sum up: Assign gives a policy to one phone, or to a whole department, where it also becomes the default. A phone can have several policies, combined so that the strictest setting wins. The Policy tab shows a phone's policies and their full history, and removes them again. The Compliance page shows which phones follow their policies. In the next chapter, we look at remote commands and the Command Center.

