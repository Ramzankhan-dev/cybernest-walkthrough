# Chapter 11: Creating Policies

CyberNest | Complete Software Walkthrough

- Video length: 09:21 (title card 0:00–0:04, closing card at 09:16)
- Narration: 1501 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** A policy is a set of rules for company phones: which features are blocked, what kind of screen lock is required, which apps are not allowed, and whether the phone runs in kiosk mode. In this chapter, Ayesha Siddiqui creates a new policy and goes through every setting on the form. Then she edits, duplicates, disables and deletes policies.

## The Policies page

**[00:26]** Policies is in the Security group of the menu. The table lists the organization's policies, with each one's name, code and description. Devices counts the phones that have the policy, and Departments counts the departments that use it as their default policy. Field Staff Standard, for example, is on twenty-two phones in two departments. Then come the status, active or disabled, and the date of the last change.

**[00:51]** Each row has six buttons: Edit, Assign, Unassign All, Duplicate, Disable and Delete. Assign and Unassign All decide which phones get the policy; they are covered in the next chapter. This chapter is about the policies themselves. Only the Organization Admin creates and changes policies; the Super Admin can open this list, but sees no buttons. Ayesha clicks Create Policy.

## Name and code

**[01:16]** The form opens. Policy Name and Policy Code are required. The code is a short ID of two to twenty capital letters or numbers; lowercase letters are changed to capitals as you type. Description is optional. Ayesha creates a policy for the motorbike riders who deliver parcels: she names it Delivery Riders, and types the code D R V dash zero one. She adds a short description.

## Device restrictions

**[01:41]** Next come the device restrictions: eleven tick boxes. A ticked box means that feature is controlled on the phone. The CyberNest app on the phone applies each rule, because it is the phone's Device Owner.

**[01:54]** Camera turns off the camera for every app. Bluetooth turns Bluetooth off, and the user cannot turn it back on. Wi-Fi config stops the user from changing the Wi-Fi settings; on Android thirteen and later, Wi-Fi cannot be switched on or off either.

**[02:10]** Mobile data, always on, works the other way round: it keeps the phone connected, so it can always be reached. The mobile network settings and airplane mode are locked. When the phone has no Wi-Fi connection and mobile data is off, the CyberNest app first tries to switch data on by itself. If it cannot, a full-screen Mobile Data Required page stays on the phone until data is on or Wi-Fi is back. Chapter twenty-three shows this screen on the phone.

**[02:38]** USB file transfer stops files being copied to or from a computer over the cable. Screenshot blocks screenshots and screen recording. USB debugging turns off the developer debugging features. Mobile hotspot stops the user from sharing the phone's connection.

**[02:55]** Airplane mode stops the user from turning airplane mode on. Location services stops the user from turning location on. Factory reset removes the option to reset the phone from its settings, so the user cannot erase it and remove CyberNest. For the riders, Ayesha ticks Mobile data, USB file transfer, USB debugging, Mobile hotspot and Factory reset.

## Password policy

**[03:18]** The Password Policy has a tick box and three numbers. With Password required ticked and a minimum length set, the phone must have a numeric PIN of at least that many digits, from four to sixteen.

**[03:31]** Max failed attempts is a safety limit, from one to twenty. Be careful with it: when someone enters a wrong PIN that many times, the phone is erased. If the box is left empty, the limit is five. Auto-lock, in minutes, is the longest time the screen can stay on without being used before the phone locks itself.

**[03:50]** Ayesha ticks Password required, sets a minimum of six digits, ten failed attempts, and auto-lock after five minutes.

## Application policy

**[03:58]** Under Application Policy, the box takes the package names of apps to block, separated by commas. A package name is an app's unique ID, as shown on the Apps tab of a device. Blocked apps are hidden on the phone, so they cannot be opened.

**[04:13]** Prevent unknown sources stops the user from installing apps from outside the Play Store, for example from a browser download. Prevent Play Store access hides the Play Store itself. Ayesha types the packages of TikTok and Ludo King, and, to show what happens, the CyberNest app too. She ticks Prevent unknown sources.

## Kiosk and working hours

**[04:34]** Kiosk Policy turns the phone into a single-purpose device. With Enable kiosk mode ticked, the phone is pinned to one app, and the user cannot leave it. The box below takes that app's package name. Left blank, the phone shows the CyberNest kiosk screen instead.

**[04:50]** Working hours set a daily time window, with a start and an end. As the label says, the schedule switches three rules on and off automatically: kiosk, camera and Bluetooth. With both times set, these three rules apply only inside the window. The phone checks its own clock every thirty seconds. Every other rule in the policy applies all the time.

**[05:12]** On a new policy, the start time is filled in with the current time, here nine forty, and the end is empty. A start without an end means no schedule, so the start is simply ignored when the policy is saved. If an end time is set without a start time, the form asks for a start time before it saves. Ayesha leaves the end empty: the riders have no kiosk, camera or Bluetooth rule.

## Saving

**[05:36]** Ayesha clicks Save Policy. The server checks the form, and a red message appears above the buttons: Policy code must be two to twenty uppercase letters or numbers. The dash is not allowed. She changes the code to D R V zero one.

**[05:51]** She saves again, and gets a second message: CyberNest Agent is system protected and cannot be blocked. The CyberNest app manages the phone, so no policy can ever block it. The apps of the organization's Policy Template are protected in the same way. Ayesha removes the CyberNest package from the list.

**[06:10]** The third save works. The form closes, and Delivery Riders is at the top of the table, because the list is sorted by the most recent change. It is active, but it is on no phones and no departments yet. A new policy changes nothing on any phone until it is assigned, as the next chapter shows.

## Editing a policy

**[06:29]** Edit opens the same form with the saved values. Here Ayesha edits Office Working Hours. The title says Edit Policy, and the code is not shown: a policy's code cannot be changed after it is created. Everything else can be.

**[06:43]** This policy has working hours from nine in the morning to six in the evening. But none of the three scheduled rules is ticked, so the window has no effect yet. Ayesha ticks Camera. Now, on phones with this policy, the camera is blocked during office hours and allowed outside them. She saves, and Office Working Hours moves to the top with today's date.

## Search and filters

**[07:05]** Above the table, the search box matches the policy name or code. Ayesha types ware and clicks Search, and only Warehouse Scanner Kiosk is left. The first list shows only active or only disabled policies. The second sorts the table by the most recent change or by name.

## Duplicate, disable, delete

**[07:22]** Duplicate makes a copy of a policy with all its settings, to use as a starting point for a similar one. Ayesha duplicates Delivery Riders. The copy is named Delivery Riders, Copy, and gets the same code with a few extra characters, so that it is unique.

**[07:38]** Disable switches a policy off for a while without losing it. Ayesha clicks Disable on Finance Secure, and the browser explains: its restrictions will be removed from every device it is assigned to, but rules still needed by another active policy stay. The assignment is kept, so Enable applies it again.

**[07:58]** She confirms. The message says: Policy disabled, three devices updated, and the status changes to disabled. A disabled policy cannot be assigned to more phones. Ayesha clicks Enable, and the policy is applied to the same three phones again.

**[08:14]** Delete removes a policy for good. Ayesha deletes the copy. The browser asks first, and warns that deleting is blocked while the policy is assigned. The copy was never assigned, so it is deleted at once.

**[08:26]** If she tries to delete Field Staff Standard, which is on twenty-two phones, the server refuses: This policy is currently assigned to devices. Unassign it first. The page then offers to unassign it from all devices and try again. Ayesha cancels. A policy that is still the default of a department cannot be deleted either, until the department gets another default policy.

## Summary

**[08:50]** To sum up: a policy has a name and a fixed code, eleven device restrictions, a password policy, blocked apps, kiosk mode, and optional working hours for kiosk, camera and Bluetooth. The CyberNest app and the template apps can never be blocked. Policies can be edited, duplicated, disabled and deleted. In the next chapter, Ayesha assigns policies to phones and departments, and checks compliance.

