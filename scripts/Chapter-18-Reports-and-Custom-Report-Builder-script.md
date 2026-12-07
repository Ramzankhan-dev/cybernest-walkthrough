# Chapter 18: Reports & Custom Report Builder

CyberNest | Complete Software Walkthrough

- Video length: 06:38 (title card 0:00–0:04, closing card at 06:33)
- Narration: 1015 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** This is the last chapter for the Organization Admin. Reports turns everything in Nexora Logistics into tables that Ayesha Siddiqui can read on the page and download. There are two tabs: Organization Reports, ten ready-made reports, and the Custom Report Builder, where she chooses the data, the columns and the filters herself.

## Organization Reports

**[00:25]** Reports is near the bottom of the menu. Each card is one report, with a short description. The selected card has a green outline, and its table appears below. All reports cover only Nexora Logistics; no other organization's data is ever included.

**[00:41]** Device Inventory is selected first. It lists every device, forty-eight rows: the device name, employee, device ID, model, manufacturer, Android version, IMEI, battery, and whether the phone is online or offline right now.

**[00:57]** The reports show the data as it is when the page loads. A phone that has never been given to anyone shows Unassigned as the employee, like the new phone at the top, which is still waiting to be enrolled. Status online means the phone sent its heartbeat in the last ninety seconds.

**[01:14]** Above each table are two buttons. PDF downloads the table as a landscape PDF file, with the report's title; if there are many columns, the page widens so that nothing is cut off. Excel downloads the same rows as a CSV file, which opens in Excel. The buttons are disabled when a report has no rows. The Refresh button above the cards loads all the data again.

**[01:38]** Department Usage shows each of the six departments, with its default policy, its number of employees and its number of devices.

**[01:46]** The Employee Report lists all fifty-two employees with their code, department, device, and status. The Policy Report shows each policy's restrictions side by side: camera, Bluetooth, Wi-Fi, USB, kiosk mode, and working hours.

**[02:03]** The Compliance Report lists every device that has a policy, with its employee, department, policy, compliance status and last sync, the same statuses as the Compliance page in chapter twelve.

**[02:15]** The Application Report lists the nine apps of chapter fourteen: package, category, whether the app is allowed or blocked, and how many devices it is assigned to and installed on.

**[02:27]** The Security Report lists the security issues: phones with root access detected, and phones that are offline, with the time each was last seen. It uses the same rules as the Alerts page. Battery Health lists the battery level of every phone, and its card shows the average. The Storage Report shows the storage used and the total storage of each phone.

**[02:49]** The Activity Report lists the commands sent to devices: the time, who sent it, the command, the device and the status. It is the only ready-made report with dates. Ayesha sets From to the fifth of December and clicks Apply. The list now starts from that date.

## Custom Report Builder

**[03:05]** When a ready-made report doesn't fit, the Custom Report Builder makes one to measure. It works like the Super Admin's builder in chapter six, but only ever with this organization's data.

**[03:17]** It has four parts. Data source picks what to report on: Devices, Employees, Commands and Activity, Departments, Policies, Applications, or Audit Logs. Columns, Filters, and a date range follow.

**[03:30]** Ayesha wants a list of the offline phones, to share with her managers. She keeps Devices. The usual columns are already ticked: employee, department, device name, device ID, model, online or offline, battery, and last seen. She unticks Device UID and ticks Locked.

**[03:49]** Devices has two filters: online or offline, and rooted. She chooses offline. The date range for devices is the enrollment date; she leaves it empty, so all dates are included. Then she clicks Run report.

**[04:02]** The preview shows eleven offline phones, with exactly the chosen columns. PDF and Excel download it, just like the ready-made reports. If a custom report has more than one thousand rows, the first thousand are shown, and a note asks to narrow the filters or the dates.

**[04:20]** Some filters are lists with fixed choices, and others are text boxes that match any part of a value. For Employees, the filters are Status contains, a text box, and Has device, true or false. The date range now means the date an employee was added.

**[04:36]** Ayesha sets Has device to false and runs the report. Seven employees don't have a phone yet, each listed with their department and email. This is a handy list for the next round of enrollments from chapter nine.

**[04:49]** Next, the failed commands of this month. She switches the data source to Commands and Activity. The columns and filters change with it, and the date range now means the issued date. She ticks Error, sets the status filter to failed, and the dates from the first to the seventh of December.

**[05:06]** One row: the kiosk command for NX WHS nineteen, which the phone refused, with the error message. This is the failed command from chapter thirteen.

**[05:16]** Last, the failed sign-ins, from the audit log. She chooses Audit Logs, types login in Action contains, and sets the status to failure. Note that the date range is kept when the data source changes, so she clears it first. The report finds two: an employee sign-in on a phone, and one of her own on the dashboard.

**[05:36]** Next to Run report, Refresh reloads the builder and runs the current report again, so the preview shows the latest data, for example after a phone comes back online.

**[05:46]** A report needs at least one column. If all the boxes are unticked, Run report shows: Select at least one column.

**[05:54]** Department Managers have the same Reports page, limited to their own department. They don't see Department Usage, the Policy Report or the Application Report, and their builder offers only Devices, Employees, and Commands. Chapter twenty-one shows it.

## Summary

**[06:10]** To sum up: Organization Reports gives ten ready-made reports, each downloadable as PDF or Excel. The Custom Report Builder combines a data source, columns, filters and a date range into a report of your own. This completes the Organization Admin chapters. Next, we sign in as Sana Malik, the Department Manager of Field Operations.

