# Chapter 05: Audit Logs, Critical Security Events & Device Map

CyberNest | Complete Software Walkthrough

- Video length: 09:53 (title card 0:00–0:04, closing card at 09:48)
- Narration: 1521 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** This chapter covers three pages that help the Super Admin keep watch over the platform. Audit Logs records what happens inside each organization. Critical Security Events gathers the most serious of those events from every organization into one list. And the Device Map shows where the phones are and whether they are online.

## Audit Logs

**[00:24]** Open Audit Logs. As on the other Super Admin pages, you first choose an organization. Each card shows its name and code. Click Nexora Logistics.

**[00:34]** Six cards at the top summarize the organization's log. Total Events counts every entry. Login Events counts sign-ins to the dashboard, successful or not. Policy Changes counts actions on policies, such as creating, updating or assigning one. Commands Executed counts remote commands sent to phones. Failed Operations counts anything that ended in failure. And Critical Security Events counts the serious actions that also appear on the page of the same name.

**[01:04]** Below is the log itself, newest first, fifty entries per page. Each row has the time, the user who acted, a module and role label, the action, whether it succeeded or failed, and the IP address it came from.

**[01:18]** The label in square brackets shows who acted: Super Admin, Organization Admin, a Department Manager with the department's name, or System. The module after it groups the action: Authentication, Policy, Command, Device, Employee and so on. System entries are things nobody clicked, such as a phone completing its enrollment, or the template apps being queued for that new phone.

**[01:42]** There is one rule about who appears here. When the Super Admin reads an organization's log, Department Manager activity is left out: only the Super Admin's and the Organization Admin's actions are shown. In the same way, an Organization Admin's own log never shows the Super Admin's actions. Organization Admins have this same page for their own organization, without the organization cards.

**[02:08]** Click View on a row to open its details: the event ID, the details text, and the browser or device the request came from. Here, a sync command was sent to the phone NX-FLD-03 from a Chrome browser on Windows. Click Hide to close it again.

**[02:25]** The filters sit above the table. The module menu lists every module. Choose Command, and only remote commands remain: sync, locate, ring, refresh policy, lock and wipe. One of them failed, because the phone could not be reached.

**[02:40]** The status menu shows only successful or only failed entries. Failed here are a wrong password, a phone that could not receive a command, and an employee who typed the wrong password in the CyberNest Agent app.

**[02:53]** The third menu switches between all events and critical security events only. Critical events are a fixed list: failed sign-ins, remote wipe, factory reset and lock commands, suspending or deleting an organization, removing a device, a phone asking to be unenrolled, a phone leaving its geofence, and deleting a policy or an employee.

**[03:15]** The search box matches the action, the details, the user's name, and the name of a device the entry refers to. Type NX-FLD and click Filter to see everything that happened to the Field Operations phones. Two date boxes limit the log to a date range.

**[03:31]** Finally, Export CSV and Export PDF save the entries currently shown in the table as a file, with the time, user, module and role, action and status. The CSV also includes the IP address. The Refresh button reloads both the log and the cards.

## Critical Security Events

**[03:49]** Audit Logs looks at one organization at a time. Critical Security Events, the last page of the Security group, looks at all of them at once. The Critical Events card on the Super Admin dashboard counts the same kind of events for the last seven days.

**[04:04]** It loads up to a thousand of the most recent critical events. The first card shows how many there are, and the next cards count up to three of the categories found in them. There are five categories: Failed Login, Remote Wipe or Lock, Organization, Device, and Policy or Employee.

**[04:22]** The table adds two columns that the audit log does not need: the organization, and the category, shown as a red badge. An event with no organization is shown as Platform. Here these are sign-in attempts on email addresses that have no account at all, such as this one for an address at karakoramtextile dot p k.

**[04:42]** The next row is the suspension of Karakoram Textiles by Muhammad Ramzan, which we saw in chapter two. Long details are shortened in the table, with a More link to read the rest.

**[04:54]** The category menu narrows the list straight away. Choose Remote Wipe or Lock to see every lock and wipe command, in every organization, with the admin who sent it and the phone it went to.

**[05:06]** The organization menu reloads the list for one organization, and the cards follow. For Nexora Logistics there are nine critical events, including a geofence exit, a removed device and its earlier unenroll request, and a deleted employee and policy.

**[05:23]** The search box filters as you type, matching the organization, the user, the action and the details. Type karakoram, and you see every event of Karakoram Textiles, plus the failed sign-in on the karakoramtextile address. The date boxes and the Filter button limit the period. Export CSV and Export PDF save the filtered list, with the details included.

## Device Map

**[05:46]** Now the Device Map, under Management. It shows every enrolled phone the signed-in admin may see on one OpenStreetMap map. For the Super Admin, that is every phone on the platform. Organization Admins and Department Managers use the same page, limited to their own organization or department.

**[06:05]** Four cards sit at the top. Total Devices counts enrolled phones; enrollment slots that no phone has used yet are not included. Online means a heartbeat within the last ninety seconds, and Offline means none for longer. Devices Without Location counts phones that have never reported a GPS position. Clicking Total, Online or Offline sets the status filter.

**[06:29]** Below the cards are the filters: organization, which only the Super Admin has; department, including Unassigned; a search box; and status. The search matches the device name, model, manufacturer, device ID or UID, and the employee's name. The page refreshes itself every thirty seconds while the box is ticked, and shows when it was last updated. Auto-refresh pauses while the browser tab is hidden, or while a device's details are open.

**[06:59]** On the map, phones close together are grouped into a circle with a number. The ring around it is green for the share of those phones that are online and red for the rest. Zoom with the plus and minus buttons or the mouse wheel. Fit all devices brings every marker back into view, and a legend explains the colours.

**[07:17]** Choose Nexora Logistics in the organization menu. The cards now count only its forty-seven phones, and the map zooms to fit them around Islamabad. Choose the Field Operations department to narrow it further. A Clear button appears whenever a filter is set.

**[07:34]** Single phones appear as pins, green for online and red for offline. Click a pin to open its card: the device name and status, the device ID and UID, the employee, department and organization, the battery level, the coordinates, when the location was last updated, and the last heartbeat.

**[07:52]** Set the status to Offline, and only the red pins remain; the cards still count all phones, so you can compare. An offline phone's card adds a note that it is offline and the map shows its last known location. If that position is more than a day old, the note warns that the phone may have moved since.

**[08:11]** View Device Details opens the same details page we saw in chapter three, read-only for the Super Admin. Closing it brings you back to the map exactly as you left it.

**[08:23]** The search box works on the map too. Type Galaxy A54, and only phones of that model remain, across all organizations.

**[08:32]** An important point about positions: a marker shows the last position the phone reported. Phones report a position when an admin sends a Locate command, or when a geofence event happens. The thirty-second heartbeat keeps the online and offline colour current, but carries no GPS position.

**[08:51]** Phones that have never reported a position are not placed on the map at some made-up point. They are listed below it under Unknown location, with the employee, department, organization, status, battery and last heartbeat, and a button to open their details.

**[09:07]** Finally, Full screen fills the window with the map. Press Escape or click Exit full screen to return.

## Summary

**[09:13]** To sum up: Audit Logs is the detailed record of one organization, with filters for module, status, critical events, text and dates, and export to CSV or PDF. Critical Security Events brings the serious events of all organizations into one list, grouped by category. And the Device Map shows every phone's last known position and live online status, with filters, clusters and a list of phones without a location. In the next chapter we look at live chat with Organization Admins, reports and the profile page.

