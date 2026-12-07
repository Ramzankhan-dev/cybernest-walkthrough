# Chapter 09: Device Enrollment

CyberNest | Complete Software Walkthrough

- Video length: 09:38 (title card 0:00–0:04, closing card at 09:33)
- Narration: 1523 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** Before CyberNest can manage a phone, the phone must be enrolled. In CyberNest, only company-owned phones can be enrolled. Each phone is first registered by its serial number as a pre-approved device. Then the Organization Admin generates a QR code that is bound to that one phone. The CyberNest app on the phone scans the code, and the server checks that the phone's hardware matches. In this chapter, Ayesha Siddiqui goes through these steps for Nexora Logistics, and also creates an enrollment profile.

**[00:37]** Everything starts on the Devices page, under Management. It first shows one card per department, with its name, code and number of devices. The amber card in front is Unassigned Devices: phones that are not in any department yet. Clicking a card opens that department's devices. At the top right are Refresh and the Pre-Approved Devices button, which only the Organization Admin sees.

## Pre-Approved Devices

**[01:02]** Pre-Approved Devices opens a window. As the note explains, these are company-owned phones, registered before enrollment. When a QR code is generated for one of them, only a phone whose serial number, and IMEI if one was entered, matches can enroll with it. Personal phones are refused.

**[01:20]** At the bottom is the list of registered devices, with the total and how many are still available for a QR code. Each row shows the device name, serial number, IMEI and status. Available means the phone has not enrolled yet. Enrolled means it has, and below the badge are the phone's model and the enrollment date. The search box finds a device by name, serial number or IMEI.

**[01:44]** To register one phone, Ayesha fills in Add a device. The device name is required and must be unique, for example NX FLD seventeen. The serial number is required too. It is found on the phone under Settings, About phone. It may contain three to sixty-four letters, digits, dots, dashes or underscores.

**[02:03]** The IMEI is optional. Without it, only the serial number is checked. If it is entered, it must be fifteen digits. With fourteen digits, the form says: IMEI must be fifteen digits, or leave it empty. The server also checks that the IMEI is a real one. A mistyped digit is caught here: IMEI must be a valid fifteen-digit IMEI.

**[02:24]** With the correct IMEI, Ayesha clicks Add Device. A message confirms: NX FLD seventeen added, and the form is cleared for the next phone. A serial number or IMEI that is already registered is refused, with the name of the device that has it.

**[02:40]** For many phones at once there is the bulk upload. It accepts a CSV or Excel file of up to one megabyte, with the columns device name, serial number and IMEI. The IMEI may be empty, and the device name must be unique. Download sample gives a ready-made example file. Ayesha can drag the file onto the box, or click the box to choose it. The first row must be the header with these column names, and one file can hold up to one thousand devices. In an Excel file, an IMEI stored as a number is read as plain digits, so it is not spoiled by scientific notation.

**[03:16]** Her file has four rows. The result: two devices imported, two rows rejected. The table explains each row by its line in the file. Line four uses a name that already exists, and line five has a serial number that is too short. The good rows are saved, and only the rejected ones need fixing.

**[03:35]** Delete removes a pre-approved device, after a confirmation. NX NEW forty-seven already has a QR code that has not been used yet, so the question warns that this code will stop working. This is also the way to cancel a QR code that is no longer wanted, for example for a phone that was lost before it enrolled. For a phone that has already enrolled, the phone stays enrolled; only the pre-approval record is removed.

## Enrollment profiles

**[04:03]** Now Ayesha opens the Field Operations card. Above the device cards is the enrollment panel. Its first row generates QR codes, and below it are the organization's enrollment profiles. Nexora already has two: Warehouse Scanners and Field Phones. Below the panel, the search box finds this department's devices by name, IMEI or user, and the device cards follow; the next chapter covers them.

**[04:29]** An enrollment profile is a set of enrollment settings that can be reused. Each one has a name, an optional default policy, the number of hours its QR codes stay valid, and whether the employee must sign in on the phone. The list shows all of this: Field Phones, for example, uses Field Staff Standard, expires after forty-eight hours, and requires login.

**[04:53]** New Profile opens the profile form. Ayesha names it Courier Phones, and picks Field Staff Standard as the default policy. The default policy is applied to the phone as soon as it finishes enrolling. The token expiry is a whole number of hours, one or more; empty means twenty-four. She enters seventy-two.

**[05:12]** Require Employee Login means that, after enrollment, the phone shows the Employee Login screen, and the employee must sign in with their Employee ID or email and the password set on the Employees page. There is no way to skip it. Without this setting, the phone goes straight to the CyberNest home screen after enrollment. Ayesha ticks it and clicks Save Profile. Courier Phones now appears in the list, with Login required.

**[05:39]** Delete next to a profile removes it, after the browser asks: Delete profile Courier Phones? The profiles belong to the whole organization, so the same list appears in every department.

## Generating an enrollment QR code

**[05:51]** Now the QR code. The button is called Bulk Enroll, and it stays disabled until a pre-assigned device is chosen. Every QR code must be bound to one pre-approved phone; each click generates one code for one phone.

**[06:06]** The first field is the employee name. It is optional, and it is shown on the device card until the phone is assigned to an employee. Ayesha types Hamza Qureshi, the new delivery officer from the previous chapter.

**[06:19]** The first list picks the enrollment profile. Ayesha picks Field Phones, so the code is valid for forty-eight hours, and the phone gets Field Staff Standard and the login screen. Without a profile, the code expires after the Default QR expiry set in System Settings, twenty-four hours by default.

**[06:38]** The second list shows only pre-approved phones that are still available, including the ones just added. Ayesha picks NX FLD fifteen, and clicks Bulk Enroll.

**[06:49]** The panel now shows the result. The enrollment code is a sixteen-character code, and the QR image below contains it. In the CyberNest app, the employee scans the QR, or types the code by hand. The line in bold says that the code is bound to NX FLD fifteen: only that phone, with a matching serial number or IMEI, can enroll with it.

**[07:11]** A new card for NX FLD fifteen appears among the department's devices. It is waiting for enrollment, so it has no IMEI, Android version or battery yet, and the user is the name Ayesha typed. Because the phone has not connected yet, the card has a Show QR button. It stays there until the phone enrolls, so the code can be opened again at any time, for example if the first QR was closed too early.

**[07:38]** Show QR opens the code again, with a countdown: expires in forty-eight hours. When the time is up, the QR is greyed out and the window says Token expired. An expired code cannot be used; Ayesha would simply generate a new one.

## What happens on the phone

**[07:53]** On the phone, the CyberNest app must first be set up as Device Owner; chapter twenty-two shows this. It then reads the phone's serial number and IMEI and sends them with the code. If they do not match the pre-approved device, enrollment is refused: Device hardware verification failed. A code that was already used, or has expired, is refused too.

**[08:15]** If everything matches, the phone is enrolled and comes online. The pre-approved device changes from Available to Enrolled. First, the apps of the organization's Policy Template, from chapter four, are installed on the phone. Then the profile's default policy is applied, and the organization admins get a notification: New device enrolled. On the device card, the Enrollment row shows Profile Enrollment for a phone enrolled with a profile, and Normal Enrollment otherwise.

**[08:45]** Phones enrolled with a QR code generated from the Unassigned Devices card land there, without a department. NX NEW forty-seven is such a phone; it is still waiting to enroll. Once a phone is enrolled, Ayesha gives it to an employee on the Employees page, as chapter eight showed, and it moves into that employee's department.

## Summary

**[09:08]** To sum up: register company phones as pre-approved devices, one by one or from a file. Optionally create enrollment profiles with a default policy, a QR expiry and employee login. Then, in a department, choose a pre-assigned device and click Bulk Enroll to get a QR code bound to that phone. In the next chapter we look at the enrolled devices and every tab of the device details.

