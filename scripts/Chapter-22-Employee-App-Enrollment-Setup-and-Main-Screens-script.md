# Chapter 22: Employee App: Enrollment, Setup & Main Screens

CyberNest | Complete Software Walkthrough

- Video length: 09:24 (title card 0:00–0:04, closing card at 09:19)
- Narration: 1428 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** This chapter moves to the employee's phone and the CyberNest Agent app. The phone screens shown here are recreated from the app's own layouts and texts. We follow the company phone NX FLD fifteen, from the QR code of chapter nine to its first sign-in by Hamza Qureshi, and then look at the four tabs of the app: Status, Sync, Alerts and More.

## Device Owner

**[00:27]** First, a step on a computer. To lock, wipe and enforce policies, the app must be the phone's Device Owner. This is set once, on a phone with no accounts added, for example a new or factory-reset phone. Install the CyberNest Agent app, connect the phone by USB with USB debugging on, and run one adb command: adb shell dpm set-device-owner, followed by the app's admin receiver.

**[00:54]** Android answers Success: Device owner set. This matters for enrollment too: only a Device Owner can read the phone's serial number and IMEI, which the server checks against the pre-approved device.

## Enrollment

**[01:06]** Now Hamza opens the app. The splash screen walks through its checks: initializing, checking enrollment, connecting to the server, and so on. This phone is not enrolled yet, so the app continues to the enrollment screen. On an enrolled phone, the splash opens the home screen, or the login screen if the profile requires employee login and nobody has signed in yet.

**[01:29]** Step one of three: Join the Nest. Hamza can tap the scan area to open the camera, or type the enrollment code in the box below. Enroll this device sends the code to the server.

**[01:40]** He taps the scan area. The camera asks for permission the first time, then opens with the prompt: Scan the enrollment QR code from the dashboard. He points it at the QR code Ayesha generated for NX FLD fifteen in chapter nine.

**[01:56]** The code is filled in, and the app says: QR scanned, tap Enroll this device to continue. Without a code, the button only answers: Please enter the enrollment code first.

**[02:08]** He taps Enroll this device. While the app shows Validating, it sends the code with the phone's serial number and IMEI. Nothing is registered yet. The server answers with a summary to check: the organization, Nexora Logistics; the enrollment method, QR Code; the enrollment profile, Field Phones; and its policy, Field Staff Standard.

**[02:29]** Below, the app confirms: Company device verified, NX FLD fifteen. The serial number matched the pre-approved phone. On any other phone, the same code is refused: Device hardware verification failed, Serial Number or IMEI does not match the assigned device.

**[02:46]** Back returns to the code. Hamza taps Confirm and Enroll. The app shows Enrolling, registers the phone with its model, Android version and push token, and moves on to step two.

## Set Up Protection

**[02:58]** Step two: Set Up Protection. It checks three things. Device Owner Access, to lock, wipe and enforce policies. Device Permissions, the phone state access used to identify the phone. And Notification Access, to show admin alerts. Each row says Granted or Pending, and Continue stays disabled until all three are granted.

**[03:18]** If the adb command was skipped, Device Owner Access stays Pending, and the screen repeats the command to run on a computer. After running it, Recheck checks again.

**[03:29]** On Hamza's phone, Device Owner and phone access are already granted, and Android asks: Allow CyberNest Agent to send you notifications? He taps Allow. All three rows are now Granted, and Continue is enabled.

**[03:43]** Continue shows Verifying with server, then Setup complete, device is ready for management. Because the Field Phones profile requires employee login, the app now opens the login screen. Without that setting, it would go straight to the home screen.

## Employee Login

**[03:59]** Step three: Employee Login. There is no way to skip it. Hamza types his Employee ID, NX one zero five three; his email address would work too. Then the password that was set for him on the Employees page.

**[04:13]** With a wrong password, the answer is: Invalid Employee ID or Password. After five failed attempts, the account is locked for fifteen minutes. A suspended employee is refused too: Your account has been disabled. Show reveals the password while typing.

**[04:29]** With the right password, the app shows Authenticating and signs him in. The phone he signs in on becomes his phone: on the dashboard, NX FLD fifteen now shows Hamza Qureshi as its employee. A phone he held before is released, because each employee has one phone.

## Status

**[04:47]** The home screen opens. The first time, Android asks: Let app always run in background? With Allow, the heartbeat and location updates keep working when the app is closed, and Android's battery saver does not stop them.

**[05:00]** The Status tab shows Device Registered and the compliance state, here green: Protected and in compliance. When the phone is not compliant, the ring turns orange with: Not in compliance.

**[05:12]** Below are four rows. The policy, with its version and its active restrictions: Field Staff Standard, version one, with mobile data kept on and USB transfer blocked. Then the department, Field Operations; the last sync, just now; and the organization, Nexora Logistics. The bar at the bottom switches between the four tabs.

**[05:33]** In Android's notification shade, a permanent notification says: CyberNest is protecting this device. This is the heartbeat service. It reports to the server about every thirty seconds, with the battery, storage, RAM, network and root status, and it keeps the phone online on the dashboard.

## Sync

**[05:52]** The Sync tab shows five checks, and the ring shows how many are done. Right after enrollment it is at sixty percent: the policy has not been synced yet, and the first location is still pending.

**[06:04]** Hamza taps Sync now. The button says Syncing while the phone fetches its policy again and reports its apps. Now four checks are done: Policy rules refreshed, Installed apps checked, forty-one, Blocked apps, none, and Device health reported. Last full sync: just now. The location stays pending until the phone reports its position, for example when an admin uses Locate on the dashboard.

**[06:28]** Each row opens its details. Policy rules opens the Policy History, with every policy applied to the phone; the active one is tagged Active, with its restrictions. Installed apps lists the apps the phone reported, each Allowed or Blocked, including the four Policy Template apps installed at enrollment, such as FleetTalk Messenger. Blocked apps lists only the blocked ones, none here.

**[06:52]** Device health shows what the phone last reported: battery, storage, RAM, the network, root status, and the manufacturer and model. Once a location has been reported, its row opens the phone's map app at that position.

## Alerts

**[07:07]** A little later, Sana sends her reminder from chapter twenty-one to Field Operations. It appears as an Android notification, and the Alerts tab gets a badge.

**[07:17]** The Alerts tab lists the notifications for this phone, for its department, or for everyone, newest first, with the number of unread ones. A phone only sees notifications sent after it enrolled, so Hamza does not get the department's older messages.

**[07:33]** Tapping a notification opens it, with the full message, its category, Announcement, and its priority, Medium. It is now marked as read, and the list says: All caught up. Mark all read does the same for every notification at once.

## More

**[07:48]** The More tab has three entries: Support, About, and Unenroll device. Below them are debug tools.

**[07:54]** Support shows Contact Admin, the phone's model, its IMEI shortened, and the organization. Contact Admin shows the name and email of the Organization Admin, here Ayesha Siddiqui.

**[08:07]** To report a problem, Hamza describes it and taps Submit report. The app answers with a ticket number, here C N two one four. The ticket reaches the admins' alerts, and the Device requests list of the Notification Center, as chapter seventeen showed.

**[08:23]** About shows the app version, the device ID, which is the enrollment code, the organization, the enrollment date, and the agent status: Active.

**[08:32]** Unenroll device does not remove anything by itself. The app asks: Request Unenrollment? The phone stays managed until an administrator approves it. Send Request informs the admins, and the app confirms: Request sent to your administrator.

**[08:48]** The debug tools are meant for testing. Remove Device Owner clears all CyberNest restrictions and removes Device Owner, so the app can then be uninstalled.

## Summary

**[08:58]** To sum up: make the app Device Owner with adb, scan the QR code bound to the phone, confirm the summary, grant the three permissions, and sign in if the profile requires it. Then Status, Sync, Alerts and More show the employee what CyberNest manages on the phone. The last chapter shows how the app enforces policies and commands.

