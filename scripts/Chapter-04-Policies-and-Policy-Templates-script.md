# Chapter 04: Policies & Policy Templates

CyberNest | Complete Software Walkthrough

- Video length: 09:32 (title card 0:00–0:04, closing card at 09:27)
- Narration: 1504 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** In this chapter we look at the first two pages of the Super Admin's Security group: Policies and Policy Templates. They sound alike, but they do different jobs. A policy is a set of rules for a phone, such as blocking the camera or USB transfer. A policy template is a bundle of apps that the Super Admin prepares once and then gives to organizations.

**[00:27]** Policies are written by each organization's own admins, so for the Super Admin the Policies page is read-only. Policy Templates is the opposite: only the Super Admin can see it, and everything on it can be created, changed and deleted.

## Policies

**[00:43]** Open Policies. As on the Departments and Employees pages, the Super Admin first picks an organization. Each card shows the organization's name, its code, and how many policies it has. Nexora Logistics has four.

**[00:58]** Click the Nexora Logistics card to see its policies in a table. There is no Create Policy button and no Actions column here: editing, assigning, duplicating, disabling and deleting policies are Organization Admin tasks, and later chapters show them. Back to Organizations returns to the cards.

**[01:17]** The columns are the policy name, its code, and a short description written by the admin who made it. Next come two counts: Devices is the number of phones the policy is assigned to, and Departments is the number of departments that use it as their default policy. Then the status, active or disabled, and the date the policy was last updated.

**[01:39]** For example, Field Staff Standard covers the phones of drivers and field executives. It is assigned to twenty-two devices and is the default policy of two departments. Warehouse Scanner Kiosk locks shared scanners to the warehouse apps. Reading this table, the Super Admin can see at a glance how an organization protects its phones.

**[02:00]** Above the table are the search and filter controls. The search box matches a policy's name or code. Type fin and click Search, and only Finance Secure is left.

**[02:10]** The status filter shows all policies, only active ones, or only disabled ones. A disabled policy stays assigned to its devices, but its restrictions are lifted from them until it is enabled again. The sort menu orders the list by the most recently updated policy first, or by name.

**[02:29]** Go back and choose another organization, and the same table shows that organization's policies. Indus Health Network has two: Standard Device Policy and Restricted Devices. How policies are built, with every restriction, password rule, kiosk and working-hours option, is the subject of chapter eleven.

## Policy Templates

**[02:49]** Now open Policy Templates. The note under the title explains the idea. A template is a bundle of APKs, the install files of Android apps. The Super Admin assigns a template to an organization when creating or editing that organization, as we saw in chapter two.

**[03:07]** Once assigned, three things happen. The template's apps become that organization's Locked applications. They are installed on every phone the organization already has. And every phone enrolled later gets them as soon as its setup finishes. Locked means the employee cannot uninstall the app from the phone, and the Organization Admin cannot change or remove it either: only the Super Admin can, by editing the template.

**[03:34]** Each template is a card. At the top are its name and a badge: In use when at least one organization has it, Unassigned when none does. Below are the template code, the industry, and a short description.

**[03:47]** The small table shows how many APKs the template holds and their total size, how many organizations use it, and when it was last updated. Logistics Field Kit has four apps and is used by one organization, Nexora Logistics. When a template is used by several organizations, hovering over the count shows their names. Cards are listed in alphabetical order, and at the bottom of each are the Edit and Delete buttons.

**[04:14]** The search box filters the cards as you type, matching the name, the code or the industry. Type health, and only Healthcare Essentials remains.

## Creating a template

**[04:23]** To make a new template, click Create Template. The dialog has two parts: general information at the top, and the applications below.

**[04:31]** Enter the template name; it needs at least three characters. Here we make a kit for shops, called Retail Store Kit. Then the template code. It is typed in capital letters automatically and may use letters, numbers, hyphens and underscores, two to forty characters long. Codes must be unique: a second template with the same code is refused.

**[04:52]** The industry field offers suggestions such as Education, Logistics, Healthcare and Retail, but any text is allowed. The description is a free note about what the template is for.

**[05:04]** Below is the Applications section. Its heading is a reminder that these apps are installed as Locked on every device of the assigned organizations. Drag APK files onto the dashed area, or click it to choose files. Several files can be added at once.

**[05:20]** We choose two APKs and, by mistake, a text file. Only APK files are accepted. The text file is skipped, and a red line names it. The two apps are listed as new, with their file sizes. Their package name and version are not known yet: the server reads them from each APK when you save.

**[05:38]** Click Create Template. The template is saved first, then the APKs are uploaded one at a time, each with a progress figure. An APK can be up to one hundred and fifty megabytes, and a file the server cannot read as an Android app is rejected with an error on its row. If an upload fails, the template is kept, so you can fix that file and click Save again.

**[06:01]** When everything is saved, a message confirms each app that was added, and the new card appears. Retail Store Kit holds two APKs and shows Unassigned, because no organization uses it yet.

## Editing a template

**[06:14]** Editing works on the same dialog. Click Edit on Logistics Field Kit. The general information is filled in, and the table lists the apps already in the template: the app name, its package name, its version and its size, all read from the APK when it was uploaded.

**[06:30]** Because this template is in use, a note under the table names the organization, Nexora Logistics. It warns that added APKs are installed, and removed APKs are uninstalled, on all of that organization's enrolled devices as soon as you save.

**[06:48]** We add one more app, SafeRoute Tracker, and click Save. The message reports the result: the app was added, synced to one organization, and an install was sent to forty-seven devices, which are the enrolled phones of Nexora Logistics. The card now counts five APKs. One rule applies to every upload: a template can hold each app only once. If the package is already in the template, the upload is refused, and you must remove the old copy before adding a new version.

**[07:17]** Removing an app works the other way. Open the template again and click Remove on an app's row. Nothing changes yet: the row is only crossed out, and its button turns into Undo.

**[07:28]** When you click Save, and the template is in use, a confirmation appears first. It names the app and explains that it will be removed from the organizations using this template and uninstalled from all of their devices. If you confirm, the app is removed and uninstall commands go to those phones. Here we cancel, click Undo, and close the dialog, so the template keeps the app.

## Deleting a template

**[07:52]** A template can only be deleted when no organization uses it. Click Delete on Healthcare Essentials, which is in use, and a dialog explains that the template cannot be deleted and lists the organization that has it.

**[08:06]** It also tells you what to do: go to Organizations, click Edit, set Policy Template to No Policy Template, or to another template, and save. As chapter two showed, changing the template sends uninstall commands for the old template's apps to that organization's phones. After that, the template can be deleted. Organizations that were themselves deleted do not count as using a template; they are simply unlinked from it when the template is removed.

**[08:34]** An unassigned template is deleted after a confirmation. Click Delete on Retail Store Kit. The dialog warns that the template and its two APKs will be permanently deleted, and that this cannot be undone. Click Yes, Delete, and a message confirms it. The card is gone.

## Summary

**[08:51]** To sum up: the Policies page lets the Super Admin read every organization's policies, with their assignments and status, but not change them. Policy Templates is the Super Admin's own tool. A template bundles apps, an organization receives it from the Organizations page, and from then on its apps are installed and locked on every phone of that organization, including phones enrolled later. Adding or removing an app in a template reaches all those phones as soon as you save. In the next chapter we look at audit logs, critical security events and the device map.

