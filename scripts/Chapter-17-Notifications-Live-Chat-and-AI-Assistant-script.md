# Chapter 17: Notifications, Live Chat & AI Assistant

CyberNest | Complete Software Walkthrough

- Video length: 07:43 (title card 0:00–0:04, closing card at 07:37)
- Narration: 1179 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** This chapter is about communication. The bell tells Ayesha Siddiqui when something important happens. The Notification Center sends messages to the employees' phones. Live Chat connects her with her Department Managers and with the Super Admin. And the AI Assistant answers questions about using CyberNest.

## The bell

**[00:23]** The bell at the top of every page collects notifications for the Organization Admin. The red badge counts what is unread. Ayesha clicks it. The panel says three new: one alert, and two unread chat messages.

**[00:36]** Unread chat messages come first, marked Message, with the conversation's name and the latest message. Clicking one opens Live Chat.

**[00:45]** Then the alerts, newest first. Each has a priority, Critical, High, Medium or Low, a category, the time, a title and the details. The server creates them by itself when something happens in the organization: a new device enrolled, a phone leaving its geofence, a support ticket or an unenroll request from a phone, an account locked after repeated failed sign-ins, and critical actions such as a remote wipe or a removed device.

**[01:13]** The top alert says that NX WHS twenty-three was enrolled in the Warehouse two hours ago. The tick marks it as read, and the count drops. The bin deletes a notification; Ayesha deletes the old Device removed alert. Mark all read marks everything as read at once.

**[01:30]** Clicking an alert opens the page it belongs to. Ayesha clicks the geofence violation, and the Device Map opens.

## Notification Center

**[01:38]** Notifications, in the Operations group of the menu, opens the Notification Center. It sends messages to the employees' phones. The cards count all notifications, those sent today, those scheduled for later, those delivered, and those that failed.

**[01:54]** Below, Device requests lists the requests that employees sent from their phones: here, the unenroll request for NX WHS fifty, because the phone was being replaced. Support tickets appear here too.

**[02:07]** The main depot gate is closed today, so Ayesha writes a notification for the field staff. She types a title, Use the north gate today, and the message.

**[02:17]** The first list sets the type: Announcement, Security Alert, Policy Update, Maintenance Notice, Emergency Alert, or Custom Message. She chooses Announcement. The second sets the priority, from Low to Critical; she chooses High.

**[02:32]** The third list chooses who receives it: Everyone, one department, or one device, listed with its employee. She chooses Field Operations.

**[02:41]** She clicks Send notification. The server sends it straight away through Firebase to every enrolled phone in Field Operations. On each phone it appears as a normal Android notification, and in the notifications list of the CyberNest app, as chapter twenty-two shows.

**[02:58]** Notification history lists every notification: the title, type, target, priority, who sent it, when, and the status. Hers is at the top: Delivered, fourteen, the number of phones it was sent to. If no phone could receive it, the status is Failed. The history also shows notifications from Department Managers, such as Sana Malik's vehicle checklist for Field Operations.

## Scheduling

**[03:21]** A notification can also go out later. Ayesha writes a reminder for everyone about the quarterly phone check, ticks Schedule for later, and picks Thursday, the tenth of December, at nine in the morning. The button now says Schedule notification.

**[03:36]** The new row shows Scheduled, with the time. The server checks every thirty seconds for scheduled notifications that are due, and sends them then. Until that moment, a scheduled notification can be cancelled. Ayesha clicks Cancel, and its status changes to Cancelled. The time must be in the future; a time in the past is refused.

**[03:55]** Delivered and failed notifications have Resend, which sends the same notification to the same target again. Ayesha resends the fire drill message for the Warehouse, and its sent time changes to now. The list above the history filters by status, for example only Scheduled. The cards now show two sent today and one scheduled.

## Live Chat

**[04:16]** Live Chat works as in chapter six, but the Organization Admin has two tabs. Department Coordination is the group chat of the organization: Ayesha and all her Department Managers. Super Admin is her private conversation with the Super Admin. The green dot shows the live connection.

**[04:35]** In the group, each message shows the sender's name and role. Sana Malik reports two Field Operations phones that went offline last night, and Rabia Mughal says Customer Support will need two more phones. Ayesha types an answer and presses Enter. Every manager sees it straight away.

**[04:52]** For a private word with one manager, Message a manager lists every Department Manager with their department. Ayesha picks Sana Malik. A direct conversation opens, and it appears in the list under the group. The manager only sees it once Ayesha has written something.

**[05:09]** She asks Sana to check NX FLD zero five, which has been offline for three days. The ticks show when Sana has read it, and a typing indicator appears while she answers. Her reply arrives a moment later: Jawad is on leave, and she will pick up his phone this afternoon.

**[05:26]** On the Super Admin tab is the conversation from chapter six. Ayesha asked about phones showing offline, the Super Admin explained the ninety-second heartbeat, and Ayesha thanked him.

## AI Assistant

**[05:38]** The round button in the bottom right corner, on every page, opens the CyberNest AI Assistant. It is also listed at the top of the chat list. It answers questions about using CyberNest; it is a help tool, not a person.

**[05:53]** The header shows the mode. Here it says Knowledge base mode: no AI service is connected to this server, so every answer is a verified entry from the CyberNest FAQ, written against the real product. When an AI service is configured, it says AI configured, and the answers are written by the AI, based on the same knowledge. Each answer is labelled Verified FAQ or AI.

**[06:18]** The welcome text offers suggested questions for the Organization Admin. Ayesha clicks How do I install an app on devices? The answer covers both ways from chapter fourteen: Install to Device for one phone, and Assign for many. It also suggests related questions.

**[06:35]** She types her own question: How do I set a geofence? The answer lists the steps from chapter fifteen, and adds that the Organization Admin gets an alert in the bell when a phone leaves its area. If the knowledge base has no answer, the assistant says so instead of guessing.

**[06:52]** Enter sends a question, and Shift and Enter starts a new line. The bin at the top clears the conversation, after asking first. The assistant only describes what the Organization Admin can do; a Department Manager or an employee gets answers for their own role.

## Summary

**[07:09]** To sum up: the bell collects alerts and unread chat messages, and each alert opens the page it belongs to. The Notification Center sends or schedules messages to everyone, a department or one phone, with a history to resend or cancel. Live Chat connects the Organization Admin with her managers and the Super Admin, and the AI Assistant answers questions on every page. In the next chapter, we look at reports and the custom report builder.

