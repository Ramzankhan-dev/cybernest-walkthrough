# Chapter 16: Alerts & Audit Logs

CyberNest | Complete Software Walkthrough

- Video length: 07:06 (title card 0:00–0:04, closing card at 07:01)
- Narration: 1104 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** Two pages in the Security group of the menu help Ayesha Siddiqui keep watch over Nexora Logistics. Alerts lists the problems that need attention right now: phones that are offline, rooted, or not following their policy. Audit Logs is the full record of what happened in the organization: who did what, and when.

## Alerts

**[00:25]** Alerts is in the Security group of the menu, and the Dashboard leads there too: its Security Alerts card lists device alerts, and View all opens the full page. That is how Ayesha opens it. The title counts the active alerts: twenty-seven. Each alert is a card, with a title, a short description, a time, and a badge on the right that shows where it comes from: Device, Compliance, or Audit.

**[00:49]** Alerts are not stored or sent anywhere. The page works them out each time it loads, from the current state of the phones, the compliance data and the audit log. So there is nothing to close or acknowledge: an alert disappears by itself once the problem is gone, for example when an offline phone checks in again. Refresh, at the top, loads everything again.

**[01:11]** Device alerts come from the phones themselves. Device offline means the phone has not checked in for more than ninety seconds; the card says since when. Root access detected means the phone reports that it is rooted, which may let the user get around the policies. A third kind, battery low, appears when a phone's battery is under fifteen percent; no Nexora phone is that low at the moment. These are the same problems that the Dashboard's Today's Alerts card counted in chapter seven.

**[01:41]** The list on the right filters the alerts by source: All sources, Device, Compliance, or Audit and Security. Ayesha chooses Compliance.

**[01:50]** Compliance alerts come from the Compliance page, which chapter twelve explained. A phone that is Non-Compliant gets an alert naming its policy, saying the device hasn't synced recently. A phone with Policy Failed gets an alert saying that one or more commands failed to apply: here NX WHS nineteen, whose kiosk command failed.

**[02:12]** Audit alerts pick out four serious actions from the audit log: a failed sign-in to the dashboard, a removed device, a deleted policy, and a suspended organization. Nexora has three: a sign-in with a wrong password, the removal of NX WHS fifty, and a deleted policy. Each card names the action and the person who did it.

**[02:35]** The alert cards are not links. To act on an alert, Ayesha opens the phone from Devices or the Device Map. For an offline phone, the Device Map shows where it was last seen, and commands sent to it wait until it is back online. For Policy Failed, the Failed tab of the Command Center shows the reason, and Retry sends the command again, as chapter thirteen showed.

**[02:58]** Department Managers have an Alerts page too, for the phones of their own department, as chapter twenty-one shows. Audit Logs, on the other hand, is only for the Super Admin and the Organization Admin.

## Audit Logs

**[03:10]** Audit Logs is the last page of the Security group. The Super Admin's version was covered in chapter five; the Organization Admin gets the same page, but goes straight to her own organization, without choosing one first.

**[03:25]** Six cards sum up the log. Nexora has thirty-one events in all: four sign-ins, four policy changes, eight commands, three failed operations, and nine critical security events.

**[03:37]** Almost everything an admin does writes an entry here. The actions in the previous chapters, such as adding an employee, creating or assigning a policy, sending a command, or setting a geofence, each left a line in this log. The phones add entries of their own, for example when one finishes enrolling, when an employee enters a wrong password in the CyberNest app, or when a phone leaves its geofence.

**[04:03]** The log is newest first, fifty entries per page. Each row has the time, the user, a label in square brackets with the module, the action, the status, and the IP address. At the top is Ayesha's own sign-in this morning, labelled Organization Admin, Authentication.

**[04:20]** The next row is from Sana Malik, the manager of Field Operations. Her label says Manager, Field Operations, Command: she rang the phone NX FLD zero seven. An Organization Admin sees what her Department Managers do. Entries labelled System are things that nobody clicked, such as a phone completing its enrollment.

**[04:42]** The visibility rule from chapter five works both ways. The Super Admin's view of this log leaves out the Department Managers' actions, and Ayesha's view leaves out anything the Super Admin did. Each sees the actions of the people they are responsible for.

**[04:58]** View opens a row's details: the event ID, the details text, and the browser or device the request came from; here, Chrome on Windows. Hide closes it again.

## Filtering the log

**[05:09]** The module list narrows the log to one area. Ayesha chooses Command: only remote commands are left, sent by her and by Sana, such as sync, ring, locate, lock and wipe.

**[05:21]** The status list shows only successful or only failed entries. Nexora has three failures: a refresh policy command to a phone that could not be reached, an employee who typed a wrong password in the CyberNest app, and a wrong password on the dashboard.

**[05:37]** Critical security events only shows the nine serious entries: failed sign-ins, lock and wipe commands, a removed device, an unenroll request from a phone, a deleted employee and a deleted policy, and the geofence exit of NX FLD zero five from the previous chapter. This list is wider than the four kinds on the Alerts page.

**[05:59]** The search box matches the user, the action, the details, and the name of a phone the entry refers to. Ayesha types NX FLD zero seven and clicks Filter: only Sana's ring command is left.

**[06:13]** The two date boxes limit the log to a date range; Filter applies the search and the dates. Export CSV and Export PDF save the entries shown in the table as a file, with the time, the user, the module and role label, the action and the status; the CSV also has the IP address. Refresh reloads the log and the cards.

## Summary

**[06:35]** To sum up: the Alerts page shows what needs attention now, from the phones, the compliance data and the audit log, and filters by source. Audit Logs is the permanent record, with the role of whoever acted, details for each entry, filters for module, status, critical events, text and dates, and export to CSV or PDF. In the next chapter, we look at notifications, live chat and the AI assistant.

