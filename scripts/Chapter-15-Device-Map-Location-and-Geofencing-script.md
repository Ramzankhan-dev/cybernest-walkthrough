# Chapter 15: Device Map, Location & Geofencing

CyberNest | Complete Software Walkthrough

- Video length: 07:43 (title card 0:00–0:04, closing card at 07:38)
- Narration: 1214 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** This chapter is about where the phones are. Ayesha Siddiqui uses the Device Map to see all of Nexora's phones at once, asks one phone for its current position, and puts a geofence around it: an area that the phone should not leave. She also looks at a phone that did leave its area.

## The Device Map

**[00:22]** Device Map is in the Management group of the menu. It works like the Super Admin's map from chapter five, with one difference: an Organization Admin only ever sees the phones of her own organization, so there is no organization filter. The server enforces this from her login, not from the page.

**[00:41]** The cards count Nexora's forty-seven enrolled phones. Thirty-six are online, which means a heartbeat in the last ninety seconds, and eleven are offline. Four have never reported a position. Clicking the Online or Offline card filters the map to those phones.

**[00:57]** The map uses OpenStreetMap. Each phone is a pin, green for online and red for offline. Where phones are close together, they are grouped into a circle with a number; the ring around it shows how many of them are online. Zoom in, or click the circle, to separate them. Fit all devices zooms back out to show every pin, and Full screen gives the map the whole window.

**[01:19]** The filters narrow the map. The department list includes Unassigned, for phones without a department. Ayesha picks Field Operations: the cards now count its fourteen phones, seven online and seven offline, and the map zooms to fit them. Clear removes all filters again.

**[01:37]** The status filter shows only online or only offline phones. With Offline, only the red pins are left, while the cards still count all phones, for comparison. The map reloads every thirty seconds while Auto-refresh is ticked, so the colours stay current.

## Finding one phone

**[01:53]** The search box finds a phone by device name, employee or device ID. Ayesha types NX FLD zero two, Saad Rauf's phone. Only its pin is left, and the map zooms in on it.

**[02:05]** She clicks the pin. The card shows the device name and status, its IDs, the employee and department, the battery, the last known location as coordinates, when that location was reported, and the last heartbeat. View Device Details opens the phone's full details, which chapter ten covered.

**[02:23]** It is important to know what a pin means. It shows the last position the phone reported, not a live track. The thirty-second heartbeat keeps the online or offline colour up to date, but it carries no position. A phone only reports a new position when an admin sends Locate, or when it leaves its geofence.

## Locate Device

**[02:43]** In the details of Saad's phone, Ayesha opens the Location tab. It shows the last reported position: today at nine thirty-nine, with the coordinates, and a small map. Open in Google Maps opens the same point in Google Maps.

**[02:58]** She clicks Locate Device. The message says: Locate command sent, location will update below shortly. On the phone, the CyberNest app asks Android for a fresh, high-accuracy position, not an old cached one, and sends it to the server. The page checks every three seconds, for up to thirty seconds. A few seconds later the position changes: nine forty, with new coordinates, and the map moves with it.

**[03:22]** Because CyberNest is the phone's Device Owner, it grants itself the location permission, and on Android eleven and newer it also keeps the phone's location setting switched on. So an employee cannot stop Locate or the geofence simply by turning location off. If the phone is offline, the command waits, as chapter thirteen showed.

## Setting a geofence

**[03:43]** Below the map is the geofence. It is always a circle: a centre point and a radius in metres. The note explains how to fill it in: copy the coordinates from Google Maps. If the phone leaves the circle, an alert is logged.

**[03:57]** Saad's deliveries are in this part of the city, so Ayesha puts the centre close to his current position: latitude thirty-three point six one zero nine, and longitude seventy-three point zero eight one five.

**[04:11]** She first types a radius of forty metres. A warning appears: small radii can be saved for testing, but Android's geofencing is not reliable below about a hundred metres, because GPS and Wi-Fi positions can be off by twenty to fifty metres, so an alert may be late or missed. She changes the radius to five hundred metres.

**[04:32]** She clicks Save Geofence. The message says: Geofence saved, and below the form: Active, five hundred metre radius around the centre point. The server stores the circle and sends it to the phone straight away. Android itself then watches the circle in the background, which uses very little battery. Android forgets geofences when a phone restarts, so after a restart the app asks the server for its geofence and sets it again.

**[04:59]** A phone has one geofence at a time; saving a new circle replaces the old one. Remove Geofence asks first: Remove this device's geofence? Confirming switches the geofence off and tells the phone to stop watching. Ayesha cancels, so Saad's geofence stays active.

## When a phone leaves

**[05:17]** Saad's Geofence Exit History is still empty. For an example, Ayesha searches the map for NX FLD zero five, Jawad Rehman's phone. It is offline, and its position is three days old, so the card warns: Stale location. This is the last position the device reported, and it may have moved since.

**[05:38]** On its Location tab, the geofence is active: a circle with a radius of two thousand metres. The Geofence Exit History lists one exit, on the twenty-seventh of November, with the position where the phone was when it left. Refresh reloads the list; it also reloads by itself every fifteen seconds while the tab is open.

**[05:58]** When a phone leaves its circle, Android tells the CyberNest app, which reports the exit and the position to the server. The server records the exit, updates the phone's last known location, and writes a geofence exit entry in the audit log. Every Organization Admin also gets a high-priority notification: Geofence violation, device left its assigned area. The next two chapters show the audit log and the notifications.

## Unknown location

**[06:26]** Back on the map, phones that have never reported a position are not placed at a made-up point. They are listed below the map under Unknown location: four Nexora phones, with the employee, department, status, battery and last heartbeat. View Device Details opens the phone, where Locate Device asks it for its first position.

## Who can do what

**[06:47]** Locate Device, Save Geofence and Remove Geofence are for the Organization Admin, and for a Department Manager on the phones of their own department, as chapter twenty shows. The Super Admin sees the same Location tab read-only: the last position, and whether a geofence is active, but no Locate button and no geofence form. A phone without any position yet shows: No location reported yet, click Locate Device to request one.

## Summary

**[07:16]** To sum up: the Device Map shows the organization's phones, green online and red offline, at their last reported position. Locate Device asks a phone for a fresh position. A geofence is a circle around a centre point; when the phone leaves it, the exit is recorded, logged, and the admins are notified. In the next chapter, we look at alerts and audit logs.

