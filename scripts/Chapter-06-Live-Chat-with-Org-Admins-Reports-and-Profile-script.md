# Chapter 06: Live Chat with Org Admins, Reports & Profile

CyberNest | Complete Software Walkthrough

- Video length: 09:45 (title card 0:00–0:04, closing card at 09:39)
- Narration: 1510 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** This is the last chapter for the Super Admin. It covers three pages. Live Chat is a private conversation with each Organization Admin. Reports gives platform-wide reports that you can download as PDF or Excel files, plus a builder for your own reports. And Profile holds your own account settings: your photo, the theme, notification alerts and your password.

## Live Chat

**[00:28]** Open Live Chat from the sidebar. The page has two parts. On the left is the list of conversations. The Super Admin has one private conversation with the Organization Admin of each organization, so there is one row per organization.

**[00:43]** Each row shows the admin's name, the organization underneath, the start of the last message and when it was sent. The list is sorted so the most recent conversation is on top. Here Ayesha Siddiqui of Nexora Logistics wrote to us this morning.

**[00:58]** The small dot next to the Live Chat title shows the connection. Green means messages arrive instantly; if the connection drops, the dot changes and the page reconnects by itself. The bell button next to it mutes or unmutes the sound that plays when a message arrives.

**[01:15]** At the top of the list is the CyberNest AI Assistant. It is a separate help assistant, not a person, and it answers questions about using CyberNest.

**[01:25]** On the right is the open conversation. The header shows Ayesha's name, her role, Organization Admin, the organization on the right, and whether she is online right now. Her status reads Online.

**[01:37]** Messages are grouped by day, with a separator such as Yesterday or Today. The newest messages are at the bottom; in a long conversation, a Load older messages button at the top brings in earlier ones. Her messages are on the left, ours on the right in green. Under each of our messages are tick marks: one tick means sent, two ticks mean she has seen it.

**[02:00]** This morning she asked why two of her field phones show Offline. Let's answer. Type in the box at the bottom. Enter sends the message, and Shift plus Enter starts a new line.

**[02:10]** We explain that a phone shows Offline when it has not sent its heartbeat for more than ninety seconds, which is exactly the rule the dashboard uses.

**[02:20]** The message appears on the right with a single tick, and the preview in the list on the left now shows our reply.

**[02:27]** When Ayesha reads it, the tick turns into two ticks. While she writes her answer, three moving dots show that she is typing. A moment later her reply arrives without reloading the page.

**[02:38]** Next to the message box is the paperclip button for attachments. You can send up to five files at once, each up to twenty-five megabytes: pictures, audio, video, PDF and Office documents, text, CSV and ZIP files. Chosen files wait above the message box, where you can remove one before sending.

**[02:58]** Now a message arrives from another organization. Faraz Ahmed of Indus Health Network writes about new phones. His conversation moves to the top of the list with a red badge counting the unread messages. A small New message box appears in the corner, and the Live Chat item in the sidebar shows the unread count too, so you notice it from any page.

**[03:20]** Click his conversation to open it. The badge clears because the messages are now read. Faraz is not online at the moment, so the header shows when he was last seen.

**[03:30]** With many organizations, use the search box above the list. It matches the admin's name, the organization name and the last message. Typing Margalla finds Hina Rauf of Margalla Telecom.

## Reports

**[03:42]** Now open Reports. There are two tabs: Platform Reports and Custom Report Builder. Platform Reports offers nine ready-made reports as cards. Click a card to show its report below. Organizations Overview is open when the page loads.

**[03:58]** Every report has a PDF button and an Excel button. PDF downloads a landscape table with the report's title. Excel downloads the same rows as a CSV file, which opens in Excel. The Refresh button loads the report again.

**[04:12]** Organizations Overview has one row per organization: its code, status, devices, employees, Department Managers and compliance percentage. Nexora Logistics has forty-eight devices and is seventy-one percent compliant. Karakoram Textiles is suspended and shows zero percent.

**[04:32]** The Compliance Report splits each organization's devices by compliance status: Compliant, Non-Compliant, Pending Sync, Policy Failed and Unknown. A device with no policy is Unknown, and a device that has not checked in since its policy was assigned is Pending Sync. The last row adds up the whole platform: one hundred and eleven devices, sixty-nine percent compliant.

**[04:57]** Device Inventory counts each organization's devices: total, online, offline, still waiting for enrollment, rooted and locked, again with a platform total. Right now eighty devices are online, twenty-nine are offline and two are waiting for enrollment.

**[05:15]** The Security Report lists every risky device across the platform: rooted phones, phones whose policy failed, and non-compliant phones. Each row shows the organization, the device, its user, the issue, the battery level and when it was last seen. Today twenty-four devices are on this list, so it is a good place to start when you want to check on an organization's phones.

**[05:38]** The Application Report shows, per organization, how many apps it has, how many are allowed and blocked, how many APK packages it uploaded, and how many app installs were sent to its phones. Across the platform there are twenty-four apps, and six of them are blocked.

**[05:55]** Some reports have controls. Cross-Org Security Events has a From and To date and an Apply button. It lists failed sign-ins, remote wipes and locks, suspensions and the other critical events from every organization.

**[06:09]** Below it, a second table lists the organizations that are suspended right now. Today that is Karakoram Textiles. Each table has its own PDF and Excel buttons.

**[06:20]** The Activity Report is based on the audit logs. It shows who did what across the platform, with the organization, the user's role, the action and its result.

**[06:29]** Platform Growth counts new organizations and device enrollments over time. Besides the dates, you choose the step: per day, per week or per month. Without dates it covers the last twelve months.

**[06:41]** Inactive Devices and Organizations finds phones and organizations that have sent no heartbeat for a number of days. The default is seven days. Four Karakoram phones have been silent that long, and no whole organization has. Change the number to one and click Apply, and the list grows to every phone that has been silent for at least a day.

## Custom Report Builder

**[07:03]** When none of these fits, use the Custom Report Builder tab. First choose the data source: Organizations, Devices, Security Events, Activity or Audit Logs, or Applications.

**[07:15]** We choose Devices. The form adjusts to the source: the list of columns, the filters, and the date range, which for devices is the enrollment date. Some columns are already ticked as a sensible default.

**[07:28]** Under Scope, keep All organizations, or pick Selected organizations and tick the ones you want. We tick Nexora Logistics and Indus Health Network, add the Battery column, remove Device UID, and set the Online or Offline filter to offline. Then click Run report.

**[07:46]** The preview shows the fourteen offline devices of the two organizations, with exactly the chosen columns in the chosen order. If a report is larger than one thousand rows, it shows the first thousand and asks you to narrow the scope, filters or dates. PDF and Excel download what you see.

## Profile

**[08:05]** Finally, Profile. The page starts with your name and email. Profile picture lets you upload a JPG, PNG or WebP image. It is cropped to a square automatically and appears in the header, the sidebar and Live Chat. Until you upload one, your initials are shown. Once a photo is set, the button changes to Change photo and a Remove button appears next to it.

**[08:28]** Appearance switches the dashboard between Dark and Light. Your choice is saved on this browser.

**[08:33]** Notification alerts can show a desktop notification from the browser for new alerts. Click Enable and the browser asks for permission. If notifications are blocked, the bell in the dashboard header still works as normal.

**[08:47]** Change password needs your current password and a new one. The new password must be at least eight characters and include a lowercase letter, an uppercase letter, a number and a symbol.

**[08:58]** Here the new password has no uppercase letter, so clicking Update password shows exactly which rule is missing. Nothing is changed.

**[09:06]** With a password that meets every rule, the page confirms: Password updated successfully. The two fields are cleared. Use the new password the next time you sign in.

## Summary

**[09:17]** That completes the Super Admin's tools. Live Chat keeps you in direct, private contact with every Organization Admin. Reports give you the platform's numbers, ready to download as PDF or Excel. And Profile keeps your own account in order. In the next chapter we sign in as an Organization Admin and start with their Dashboard, Organization page and Settings.

