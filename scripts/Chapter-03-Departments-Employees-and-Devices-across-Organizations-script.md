# Chapter 03: Departments, Employees & Devices across Organizations

CyberNest | Complete Software Walkthrough

- Video length: 09:43 (title card 0:00–0:04, closing card at 09:38)
- Narration: 1509 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** In this chapter we stay with the Super Admin and look at three pages in the Management group: Departments, Employees and Devices. They let the Super Admin look inside any organization on the platform.

**[00:17]** One rule applies to all three pages: for the Super Admin they are read-only. The Super Admin can open, search, filter and inspect everything, but cannot create, change or delete departments, employees or devices, and cannot send commands to phones. That work belongs to each organization's own admins, and later chapters cover it from their side.

## Departments

**[00:40]** Open Departments. Because the Super Admin works across organizations, the page first asks which organization to look at. Each card shows an organization's name, its code, and how many departments it has.

**[00:54]** Click the Nexora Logistics card. Its departments appear as a table. There is no form for adding departments and no Actions column here, because the view is read-only. The button at the top right, Back to Organizations, returns to the cards.

**[01:09]** The columns are the department name and code, its manager, its default policy, and three counts: employees, devices, and how many of those devices are online right now. The last column shows whether the department is active or disabled.

**[01:25]** The status matters. When an Organization Admin disables a department, its Department Manager loses access to the dashboard straight away, and the department's employees can no longer sign in to the CyberNest Agent app. The Online count uses the same ninety-second rule as the dashboard: it counts phones that checked in during the last ninety seconds.

**[01:47]** Take the Field Operations row. Its manager is Sana Malik, whom we met in chapter one. Its default policy is Field Staff Standard. A department's default policy is applied to the phones of the department's employees, and the Organization Admin chapters show how it is set.

**[02:05]** The search box matches the department name, the code, or the manager's name. Typing w a r e and clicking Search leaves only Warehouse.

**[02:14]** Like most lists in CyberNest, this table has a Refresh button at the top, next to Back to Organizations. It reloads the data without leaving the page, which is useful when an admin in the organization is making changes at the same time.

**[02:29]** The status list shows only active or only disabled departments. The sort list orders the table by newest, name, number of employees, or number of devices. Sorted by devices, Field Operations comes first, with the most phones.

**[02:45]** Back on the cards, any other organization opens the same way. Here are the departments of Indus Health Network, a hospital group in Lahore, with its own managers and policies.

## Employees

**[02:56]** The Employees page starts in the same way. Each organization card shows the code, the name of the Organization Admin, and the number of employees.

**[03:06]** Opening Nexora Logistics shows its employees in a table, twenty to a page. As with departments, there is no form for adding employees and no Actions column for the Super Admin.

**[03:18]** Each row starts with the Employee ID, then the name with the job title underneath, the email address and the phone number.

**[03:26]** Then come the department, the device assigned to the employee, and the status. An employee without a phone shows the word Unassigned in the Device column. The status is either active or suspended. A suspended employee cannot sign in to the CyberNest Agent app.

**[03:41]** The Organization Admin sees a richer version of this same table. It has a Role column, where an employee can be made a Department Manager, and an Actions column with buttons such as Unassign Device. For the Super Admin, the department and device are plain text, so nothing can be changed by mistake.

**[04:01]** The filter bar has a search box, and lists for department, status, role and sort order. Let's choose Warehouse from the department list. Only the Warehouse team remains.

**[04:11]** The role list separates ordinary employees from Department Managers. Department Managers are employees too: they appear in this table with their department, and they can also sign in to the dashboard. With the role set to Department Manager, Nexora's six managers are listed, one for each department, including Sana Malik for Field Operations.

**[04:33]** The search box matches the name, the Employee ID, the email address or the phone number. Typing Sana and clicking Search finds her directly. Pressing Enter in the search box works the same way as clicking the button.

**[04:46]** The status list filters active or suspended employees, and the sort list orders them by newest, name or department. At the bottom of the table, Previous and Next move between pages.

**[04:58]** Remember that this page lists the people of an organization, not dashboard users. Employees sign in to the CyberNest Agent app on their phone. Only the Department Managers among them, and the Organization Admin, sign in to the dashboard.

## Devices

**[05:13]** Now the Devices page. It has one more level than the other two: first the organization, then the department, and then the devices themselves. The organization cards show the code, the admin, and the number of devices.

**[05:27]** Inside Nexora Logistics, every department has a card with its code and device count. The first card is special. Unassigned Devices collects phones that are newly enrolled and have no employee yet. Its count is shown in amber, so phones that still need an owner are easy to spot.

**[05:46]** Here they are. Each one shows Unassigned as its user. A device that has not finished enrollment yet also shows a Show QR button, which displays its enrollment QR code. Enrollment has its own chapter later in the series.

**[06:00]** Back to Departments returns to the department cards. We open Field Operations. Its devices appear as cards, with a search box above them for the device name, IMEI or user.

**[06:12]** Let's read one card. At the top are the device name and a badge that says online or offline. Remember that online means the phone checked in within the last ninety seconds.

**[06:22]** Below that are the device's unique ID, its IMEI number, the Android version and the battery level.

**[06:29]** Enrollment shows how the phone was enrolled: Normal Enrollment, or Profile Enrollment when an enrollment profile was used. User is the employee the phone is assigned to.

**[06:40]** An Organization Admin sees Lock, Sync and Remove buttons on these cards. The Super Admin sees only View.

**[06:47]** There is a second way to reach these cards. As we saw in chapter two, the Online Devices and Offline Devices cards on the dashboard open the same kind of device cards, filtered by status, with a list to choose the organization and the department.

**[07:03]** To find one phone, type its name in the search box and click Filter. Then click View to open its details.

## Device details

**[07:10]** The details page is titled with the device name and its user. A row of tabs sits under the title: General, Location, Apps, Policy and Commands. The Close button returns to the list. If the phone has no employee yet, the title and the Assigned User row both say Unassigned. A phone without a department shows Unassigned in the Department row as well.

**[07:32]** The General tab is a full profile of the phone. First the device name, its unique ID, and the assigned user with their email address, phone number and job title. Then the department and how the device was enrolled.

**[07:46]** Then the hardware: manufacturer, model, device ID, IMEI, Android version, memory, storage used and total, the current network, and the battery level. These values are reported by the CyberNest Agent on the phone itself, so an offline phone shows what it reported at its last check-in.

**[08:04]** At the end come the status, the time the device was last seen, and the date it was enrolled. Where an Organization Admin would find the Lock, Ring, Sync and Wipe buttons, the Super Admin sees a note instead: Read-only. Super Admin cannot send commands to devices.

**[08:21]** The Policy tab shows the policy currently assigned to the device, with a short summary of its rules. The Super Admin has no control here for applying or removing a policy; that belongs to the Organization Admin. Below it is the assignment history: every policy that was assigned to or removed from this phone, with the date and the person who did it. Here, Field Staff Standard was assigned by Ayesha Siddiqui, Nexora's Organization Admin.

**[08:50]** The Location, Apps and Commands tabs are covered in the chapters on the device map, applications and remote commands. For the Super Admin, the Commands tab shows the same read-only note.

## Summary

**[09:02]** To sum up: Departments, Employees and Devices all begin with a choice of organization. Inside it, the Super Admin can search, filter and sort, and open any device down to its hardware details and policy history, but cannot change anything. This makes the three pages the Super Admin's window into every organization: useful for answering support questions, checking how an organization is set up, or following up a critical security event, without the risk of changing the organization's own data. In the next chapter we look at policies and policy templates.

