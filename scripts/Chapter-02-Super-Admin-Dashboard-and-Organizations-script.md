# Chapter 02: Super Admin: Dashboard & Organizations

CyberNest | Complete Software Walkthrough

- Video length: 10:23 (title card 0:00–0:04, closing card at 10:17)
- Narration: 1561 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## The Super Admin dashboard

**[00:04]** In this chapter we work as the Super Admin, Muhammad Ramzan. We start on the Dashboard, the first page after sign-in, and then move to the Organizations page, where organizations are created, edited, suspended and deleted.

**[00:19]** Under the greeting, a line shows when the figures were last updated. The dashboard refreshes itself every minute, and the Refresh button on the right reloads it straight away.

**[00:29]** Below are eight summary cards, and they count across every organization on the platform. The first row shows the total number of devices, how many are online, how many are offline, and how many organizations exist.

**[00:43]** A device counts as online when it has checked in with the backend within the last ninety seconds. The second row shows how many organizations are active and how many are suspended, the total number of employees, and the number of critical security events in the last seven days.

**[01:00]** Every card can be clicked. The organization cards open the Organizations page, Total Employees opens Employees, and Critical Events opens the Critical Security Events page. The Online and Offline cards open a filtered list of devices, which we look at in a moment.

**[01:18]** Further down, the Fleet overview panel repeats the most important figures: devices online out of the total, devices still waiting to finish enrollment, and active organizations out of the total. Its buttons open the Devices page and the Reports page.

**[01:34]** Quick Actions are shortcuts to common tasks. For the Super Admin they are Create Organization, View Departments, View Devices, Audit Logs, Refresh Dashboard and Generate Report.

**[01:46]** On the right, the Critical Security Events card lists the latest events from all organizations. Each entry shows the organization, or the word Platform for events that do not belong to one organization, such as a failed sign-in on an unknown account. View all opens the full Critical Security Events page.

**[02:06]** Next come four charts. Device Status compares online and offline devices. Policy Compliance shows how many assigned devices are compliant with their policy. Android Versions counts devices per Android version, and Devices per Organization compares the size of each organization's fleet.

**[02:25]** At the bottom, Recent Activities lists the latest activity across the platform, with the time, the type of activity, and the organization and user who caused it.

## Online and offline devices

**[02:35]** Let's click the Online Devices card. This page lists every online device across all organizations, as cards. The note above the cards confirms the filter and the number of devices found.

**[02:47]** The filter bar has two status buttons, Online and Offline, a list of organizations, and a search box for the device name, IMEI or user.

**[02:57]** We choose Nexora Logistics from the organization list. A second list appears, so we can narrow the results to one department or to unassigned devices.

**[03:07]** Each card shows the device name and status, its unique ID, IMEI, Android version, battery level, enrollment type and assigned user. For the Super Admin these cards are read-only: the View button opens the device's details, but there are no command buttons here. Click Offline to switch to the devices that are not online. Clear status filter leaves this view.

## The Organizations page

**[03:30]** Now open Organizations from the sidebar. Every organization on the platform appears as a card. The newest organizations come first.

**[03:39]** Let's read the Nexora Logistics card. At the top are the name and the status badge. Below them are the organization code, the industry and the country.

**[03:48]** The table counts the organization's departments, employees and devices, and names its Organization Admin and its policy template. At the bottom are the Edit, Suspend and Delete buttons.

**[04:00]** Karakoram Textiles has a red Suspended badge. Its button reads Activate instead of Suspend. We come back to suspension later in this chapter.

**[04:09]** Above the cards is the filter bar. Type part of a name, code, email address or industry in the search box and click Search. Here, typing n e x finds Nexora Logistics.

**[04:21]** The status list shows only active, suspended or inactive organizations. With Suspended selected, only Karakoram Textiles remains.

**[04:30]** The sort list orders the cards by newest, name, device count or status. Sorted by device count, Nexora Logistics, with the largest fleet, comes first.

## Creating an organization

**[04:40]** Now let's create a new organization: Ravi Agro Foods, a food processing company in Lahore. Click Create Organization. The form opens in a window.

**[04:50]** Type the organization name. Then the organization code, a short unique code. Whatever you type here is turned into capital letters automatically. Then the industry.

**[05:00]** Next is the organization's email address. This one matters: it also becomes the Organization Admin's sign-in email. Before the form can be saved, the address has to be verified.

**[05:12]** Click Send Code. CyberNest emails a six-digit code to that address, and the button changes to a sixty-second countdown before a new code can be requested. The message under it says the code expires in ten minutes.

**[05:26]** Type the code from the email and click Verify. The row is replaced by a green line: Email verified. If the email address is changed afterwards, it has to be verified again.

**[05:37]** The contact number, city and address are optional. The country is required.

**[05:42]** Then pick a policy template. The list shows each template's name, code and number of apps. A template's apps are added to the organization as Locked applications and installed on all of its devices. We choose Corporate Baseline, which has two apps. Policy templates have their own chapter later in the series.

## Assigning the Organization Admin

**[06:00]** The last part of the form creates the organization's first Organization Admin. There is no separate Assign Admin button in CyberNest. This is where the admin account is made, and these fields are optional. If you leave them empty, the organization is created without an admin.

**[06:17]** Type the admin's name, Saima Rashid, and a password. The hint under the password field gives the rule: at least eight characters, with an uppercase letter, a lowercase letter, a number and a symbol.

**[06:29]** If the password breaks the rule, Save shows the reason under the field. Here the password is too short.

**[06:36]** So we type a stronger password, and the same password again in Confirm Admin Password. The eye button shows what was typed. Now click Save.

**[06:45]** A message in the corner confirms that the organization was created and that the template's two apps were synced. No install was sent yet, because the organization has no devices. The new card appears first in the list, with Saima Rashid as its admin and Corporate Baseline as its template.

**[07:03]** Saima can now sign in. She chooses Organization Admin, and uses the organization's email address and the password set in the form.

**[07:12]** Her dashboard opens for Ravi Agro Foods. All the counts are zero for now. From here she builds the organization: departments, employees, devices and policies, as the Organization Admin chapters show.

## Editing an organization

**[07:26]** Back as the Super Admin, click Edit on the Ravi Agro Foods card. The same form opens with the current values. The organization code is not shown, and the email address is locked: the form notes that the email cannot be changed.

**[07:41]** We update the contact number, and change the policy template to Logistics Field Kit.

**[07:46]** When the template changes, Save first asks for confirmation. The message explains that the new template's four apps will be installed as Locked on all of this organization's devices, and that apps from the old template that are not in the new one will be uninstalled.

**[08:03]** We click OK. The confirmation message reports both parts: four template apps synced, and two apps from the old template removed. The card now shows Logistics Field Kit.

## Suspending and activating

**[08:14]** Suspending an organization blocks it from CyberNest without deleting anything. Let's suspend Margalla Telecom. Click Suspend on its card. There is no confirmation step: the badge changes to Suspended at once, and the button changes to Activate.

**[08:29]** While an organization is suspended, its Organization Admin and Department Managers cannot sign in. They see the message: Your organization has been suspended. Contact CyberNest support. Anyone already signed in is refused on their next request, so the block takes effect immediately. Employees cannot sign in to the CyberNest Agent app either.

**[08:52]** To lift the suspension, click Activate. The badge returns to Active, and the organization's users can sign in again.

## Deleting an organization

**[08:59]** Delete removes an organization permanently, so CyberNest protects it. An organization can only be deleted when it has no devices, no employees and no managers. If we click Delete on Nexora Logistics, a message lists what is still there, and nothing is deleted.

**[09:17]** Ravi Agro Foods is still empty, so it can be deleted. Click Delete, and confirm. The warning explains that the organization and its dashboard users are removed from the database, and that this cannot be undone. That includes the admin account we created.

**[09:33]** After we click OK, the card is gone. The status filter also offers Inactive. The backend treats an inactive organization like a deleted one: its dashboard users can no longer sign in. The cards themselves only switch between Active and Suspended.

## Summary

**[09:49]** To sum up: the Super Admin dashboard counts devices, organizations, employees and critical events across the whole platform. On the Organizations page you search, filter and sort organizations; create them with a verified email, a policy template and their first admin; edit them; suspend and activate them; and delete them once they are empty. In the next chapter we look at departments, employees and devices across organizations.

