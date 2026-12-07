# Chapter 23: Employee App: Lock Screen, Kiosk, Mobile Data & App Blocking

CyberNest | Complete Software Walkthrough

- Video length: 05:38 (title card 0:00–0:04, closing card at 05:33)
- Narration: 904 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** In this last chapter, we stay on Hamza's phone, NX FLD fifteen, and see what happens there when an admin sends a command or a policy applies: the lock screen, ring, kiosk mode, the Mobile Data Required screen, and blocked apps. As in the previous chapter, the phone screens are recreated from the app's own layouts and texts.

**[00:25]** As chapter one showed, a command goes from the dashboard to the backend, which hands it to Firebase. Firebase delivers it to the phone as a push message, and the CyberNest app carries it out and reports back. The command then shows executed on the dashboard, or failed with the reason.

## Lock

**[00:43]** Ayesha clicks Lock on NX FLD fifteen. On the phone, a full-screen page appears: Device Locked. This device has been locked by your administrator. Contact them to have it unlocked. At the bottom is the organization's name, Nexora Logistics, which the app saved at enrollment.

**[01:00]** This is not the normal Android lock screen, which the user could open with their own PIN. The page is pinned on top of everything: Back, Home and Recents do nothing. Turning the screen off and on brings it back, and so does restarting the phone, because the app shows it again as soon as the phone starts. Opening the CyberNest app shows the same page.

**[01:22]** Only the Unlock command ends it. The page closes at once, and the phone returns to normal use. The admin lock always comes first: it covers the kiosk and the Mobile Data Required screen, which come back after Unlock if they are still needed.

## Ring

**[01:37]** Ring helps to find a lost phone. The phone plays its ringtone at full alarm volume and vibrates, and shows a notification: Ring from CyberNest Admin, or Ring from CyberNest Manager when a Department Manager sent it. Tap to stop ringing. Otherwise it stops by itself after fifteen seconds.

## Kiosk mode

**[01:56]** Enable Kiosk, on the device details or in the Command Center, pins the phone to the CyberNest app. Hamza can still use its tabs, but he cannot leave it: Home and Recents do nothing, and the notification shade cannot be pulled down. Android does not ask for confirmation, because the app is the Device Owner.

**[02:15]** Kiosk mode survives a restart: the phone goes straight back into it. A policy with Enable kiosk mode can pin another app instead, given by its package name, and with working hours, the kiosk applies only inside the time window. Disable Kiosk releases the phone at once.

**[02:33]** If Ayesha locks a phone that is in kiosk mode, the lock screen covers the kiosk. After Unlock, the phone goes back into kiosk mode by itself.

## Mobile data

**[02:43]** Hamza's policy, Field Staff Standard, includes Mobile data, always on. Its goal is to keep the phone reachable: on Wi-Fi at the office, on mobile data outside. While the policy applies, the mobile network settings and airplane mode are locked by the admin.

**[03:00]** On the road, without Wi-Fi, Hamza switches mobile data off in Quick Settings. The app notices at once and first tries to switch data back on by itself. Many Android phones do not allow that, so the next step follows.

**[03:14]** If data is still off, a full-screen page appears: Mobile Data Required. It explains that the organization requires mobile data whenever Wi-Fi is not connected, so commands, alerts and location tracking keep working.

**[03:29]** The page cannot be closed. Back does nothing, and if Hamza presses Home, the page comes back after a few seconds. It is not shown when Wi-Fi is connected, when no SIM card is ready, or while the screen is off; the check runs again when the phone is unlocked.

**[03:45]** The button Turn On Mobile Data unlocks the mobile network setting for a short time and opens Android's Internet panel. Hamza switches his SIM's data on. The page closes by itself, and the settings are locked again. If he comes back without switching data on, the page stays.

## App blocking

**[04:03]** Finally, blocked apps. Hamza has installed YouTube. Next to it are the four Policy Template apps, such as RouteBook Driver. These are Locked: the employee cannot uninstall them. A Required app that is removed is installed again.

**[04:17]** Ayesha blocks YouTube on the Apps tab of the device, as in chapter ten. On the phone, the app is hidden: its icon disappears, and it cannot be opened. Its data stays on the phone, and Unblock brings the app back.

**[04:30]** On the Sync tab, Blocked apps now counts one, and its list shows YouTube, Blocked. The app also checks this list regularly and after every sync. If a blocked app becomes visible again, for example because it was reinstalled, or a command was missed while the phone was offline, it is hidden again.

**[04:48]** The CyberNest app itself can never be blocked or uninstalled: such a command is refused with: CyberNest Agent is system protected. The other policy rules, such as the camera, Bluetooth, USB transfer and screenshots, are applied through Android's own device policies, and working hours switch the camera, Bluetooth and kiosk rules on and off every thirty seconds.

## Summary

**[05:12]** To sum up: Lock shows a screen that only Unlock removes. Ring makes a phone easy to find. Kiosk mode pins the phone to one app. Mobile data, always on, keeps the phone reachable, and blocked apps are hidden and stay hidden. This completes the CyberNest walkthrough, from the Super Admin's dashboard to the employee's phone. Thank you for watching.

