# Chapter 07: Dashboard, Organization page & Settings

CyberNest | Complete Software Walkthrough

- Video length: 09:52 (title card 0:00–0:04, closing card at 09:46)
- Narration: 1508 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** From this chapter on, we work as an Organization Admin. This is the person who runs CyberNest for one company. In our demo that is Ayesha Siddiqui, the administrator of Nexora Logistics. She signs in on the same sign-in page as everyone else, with the role set to Organization Admin. Everything she sees and changes belongs to Nexora Logistics only. In this chapter we look at her Dashboard, the Organization page and the System Settings.

**[00:33]** First, the sidebar. It is longer than the Super Admin's, because the Organization Admin manages the daily work. Under Management are Organization, Departments, Employees, Devices and Device Map. Under Security are Policies, Compliance, Alerts and Audit Logs. Under Operations are Commands, Applications and Notifications. Then come Live Chat, Reports, Profile and Settings. Each of these pages has its own chapter in this series. As for the Super Admin, the arrow at the top collapses the sidebar to icons, and each group can be folded.

**[01:07]** The header is the same as for every role. The bell shows her unread notifications, the sun and moon switch the light or dark theme, and her name and role open her profile. Sign out ends the session. The round button in the bottom-right corner opens the CyberNest AI Assistant, which chapter seventeen covers together with notifications and Live Chat.

## Dashboard

**[01:30]** The Dashboard opens after sign-in. At the top is the greeting, the role badge, Organization Admin, and the organization's name. The line underneath shows when the numbers were last loaded. The dashboard refreshes itself every minute, and the Refresh button on the right reloads it at once.

**[01:47]** Below are ten summary cards. They count Nexora's own phones and people only; nothing from other organizations appears here. Every card is also a shortcut: click it and the matching page opens. Total Devices counts every phone of the organization, forty-eight for Nexora, including one that is still waiting to be enrolled. Online Devices and Offline Devices split the enrolled phones by their heartbeat. A phone that has not checked in for more than ninety seconds counts as offline. Both cards also show their share of the fleet: thirty-six phones, or seventy-five percent, are online, and eleven are offline.

**[02:26]** Employees and Departments count the people and departments of the organization. Active Policies counts its active policies. Policy Violations counts the phones that report root access, which is a serious security problem. Two Nexora phones do right now. Pending Commands counts remote commands that were sent but have not been confirmed by the phone yet.

**[02:49]** Today's Alerts counts one alert for every problem on every phone: offline, battery under fifteen percent, or root access. A phone with two problems counts twice. Device Requests counts the unenroll and support requests that employees sent from their phones in the last seven days.

**[03:07]** Let's click Offline Devices. The device list opens, already filtered to the offline phones, so Ayesha can see at once which ones they are. The note above the cards confirms the filter and how many phones were found, and Clear status filter shows all devices again. We look at this list in detail in the Devices chapter.

**[03:28]** Back on the Dashboard, the green Fleet Overview card sums up the fleet. It shows how many phones are online out of the total, the share of phones that have a policy, and the number of pending commands. The ring on the right is the average battery level across the fleet. The two buttons open the device list and the Reports page.

**[03:47]** On the right, Security Alerts lists those alerts by device, for example a phone that is offline or a phone with root access. View all opens the Alerts page. Below it, Recent Device Requests lists the latest requests from employees' phones, each with its type, its details and the time it arrived. New requests are counted on the Device Requests card until Ayesha opens them; View all, or a click on the card, opens the Notifications page, where requests are handled. Nexora has none at the moment.

**[04:19]** Quick Actions are shortcuts to the most common tasks: Enroll Device, Add Employee, Create Policy, Add Application, Send Notification, Audit Logs and Generate Report. Each one simply opens the page where that task is done. For example, Generate Report opens the Reports page, which chapter eighteen covers.

**[04:40]** Further down are four charts. Device Status compares online and offline phones right now. It counts every phone that is not online as offline, including the one still waiting for enrollment, so it shows twelve instead of eleven. Policy Compliance counts the phones that have a policy assigned as compliant, and the rest as non-compliant. At Nexora, forty-three of the forty-five phones checked have a policy, or ninety-six percent. Android Versions shows how many phones run each Android version, which helps when an app needs a newer version. Most Nexora phones run Android thirteen. Device Distribution shows how many phones each department has. Field Operations has the most, with fourteen phones. Hovering over a bar or a slice shows its exact number.

**[05:28]** At the bottom, Recent Activities has two tabs. Commands lists the latest remote commands sent to the phones, with the time, the command and the device. Audit Logs lists the latest entries of the audit log instead, with the time, the action and the user who did it. These tables show only the latest entries; the complete history is on the Commands and Audit Logs pages.

## Organization page

**[05:51]** Next, the Organization page, the first item under Management. For the Super Admin this item lists every organization. For the Organization Admin it shows only her own organization. The title is the organization's name, Nexora Logistics.

**[06:07]** Four cards count what the organization has, the same totals the Dashboard uses: forty-eight devices, six departments, six Department Managers and fifty-two employees. The Refresh button reloads the numbers. The page is read-only: there is nothing to edit here. The organization's name, code and contact details are managed by the Super Admin, as chapter two showed. The Super Admin can also suspend the organization; as long as it is suspended, Ayesha and her colleagues cannot sign in.

## System Settings

**[06:39]** Finally, Settings, at the bottom of the sidebar. The System Settings page holds the organization's own settings, in three groups: General, Security and Enrollment. Only the Organization Admin can save them, and they apply to her organization only.

**[06:56]** General has two lists. The time zone decides in which local time dates and times are shown in the dashboard: Asia Karachi, UTC, Asia Dubai or America New York. The date format decides how dates are written: day first, month first, or year first. For example, if Ayesha chose UTC, a time shown as nine forty in Karachi would be shown as four forty, five hours earlier.

**[07:22]** Security has three values. Max failed login attempts is how many wrong passwords in a row lock a dashboard account. The field accepts three to ten. Lockout duration is how many minutes that account then stays locked. Together they are the sign-in rule from chapter one: by default five attempts and fifteen minutes. They apply to the dashboard accounts of this organization, so another organization can choose stricter or milder values.

**[07:50]** Session timeout is how long a sign-in stays valid before the user must sign in again, in minutes or hours. As the note explains, a new value applies to new sign-ins only; existing sessions keep their expiry. The default is twenty-four hours, and the allowed range is five minutes to thirty days.

**[08:09]** Enrollment has one value: Default QR expiry, in hours. It is used when a QR code for enrolling a phone is generated without choosing an Enrollment Profile. QR codes and profiles are covered in chapter nine.

**[08:24]** Below the form is About System, Health. It shows whether the database is healthy, whether the API server is running, whether the notification service, Firebase Cloud Messaging, is connected, and the server's current time. If a service has a problem, its badge changes, for example to Unhealthy or Not configured, so this table is a quick first check when something does not work. The Refresh button at the top reloads both the settings and this health check.

**[08:52]** Let's change the date format to year first and click Save Settings. A message confirms: Settings saved. The new format is used straight away, on this page and in every other page of the dashboard. The server time below is now written year, month, day.

**[09:07]** To undo every change, click Restore Defaults. The browser asks: Restore all settings to their defaults? After OK, a message confirms that the settings were restored, and the form shows the default values again, including the date format, day first.

## Summary

**[09:22]** To sum up: the Dashboard gives the Organization Admin the state of her whole fleet at a glance, and every card leads to the page behind it. The Organization page counts what the organization has, and System Settings controls the time zone, date format, sign-in security and the default QR expiry. In the next chapter we set up the organization's departments and employees.

