# Chapter 08: Departments & Employees

CyberNest | Complete Software Walkthrough

- Video length: 09:35 (title card 0:00–0:04, closing card at 09:30)
- Narration: 1505 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Overview

**[00:04]** In CyberNest, an organization is divided into departments, and every employee belongs to exactly one department. Each department can have one Department Manager, who sees only that department in the dashboard. In this chapter, Ayesha Siddiqui, the Organization Admin of Nexora Logistics, sets up a department, adds an employee, gives that employee a phone, and looks at everything else she can do with a department or an employee.

## Departments

**[00:32]** Departments is the second item under Management. Nexora has six departments, listed in a table. For each one, the table shows the name, the short code, the Department Manager, the default policy, how many employees and devices it has, and how many of those devices are online right now. Field Operations, for example, has fifteen employees and fourteen devices, and seven of them are online.

**[00:57]** The Manager column is not set on this page. A department gets its manager when one of its employees is given the role Department Manager, as we will see on the Employees page. The default policy is set here, and it matters when people move: when an employee moves into this department, their phone receives the department's default policy, and the default policy of the old department is removed from it.

**[01:21]** Let's create a new department. The form at the top has four fields. First the name: Returns and Claims. The name must be three to one hundred characters long, and it must be unique in the organization. Then the code. The code is two to twenty capital letters or numbers; whatever Ayesha types is turned into capitals automatically. The code must also be unique, and it cannot be changed later.

**[01:46]** The description is optional. The last list picks the default policy. It offers No default policy, or any policy of the organization. Ayesha picks Field Staff Standard, and clicks Create department.

**[01:58]** The new department appears at the top of the table, because the list is sorted newest first. It is active, it has no manager yet, and it has no employees or devices.

**[02:09]** Each row has three actions. Edit loads the department into the form at the top. The button now says Update department, and the code field is hidden, because the code cannot change. Ayesha can change the name, the description and the default policy, then click Update department, or click Cancel edit to leave it unchanged.

**[02:29]** Disable switches the department off. Its status changes to disabled, and the button changes to Enable. While a department is disabled, no new employee can be added to it and no employee can be moved into it. The people and phones already in it stay where they are. Enable switches it back on.

**[02:46]** Delete removes a department for good, so the browser asks first. The question explains the rule: deleting is blocked if any employee or device is still linked to the department. Let's try it with Field Operations. After OK, the server refuses: Cannot delete a department with employees assigned. Reassign or remove them first. The same applies to devices.

**[03:09]** The new department is still empty, so deleting it works, and it disappears from the table.

**[03:15]** Above the table is a search bar. The search box finds departments by name, code, or manager name. The first list shows all, active or disabled departments. The second list sorts the table: newest first, by name, by number of employees, or by number of devices. Sorted by devices, Field Operations comes first. The Refresh button at the top right reloads the table, for example after a colleague has made changes.

## Employees

**[03:42]** Now the Employees page, the next item under Management. The form at the top adds an employee, the bar below it searches and filters, and the table lists the employees, twenty per page, newest first. Department Managers are listed here too, because they are employees of their department as well, with Dept. Manager in the Role column.

**[04:03]** If Ayesha clicks Add employee with an empty form, the form does not send anything. Instead, each required field shows a red message, Please fill this field, and the department list asks her to select a department. The required fields are the first and last name, the Employee ID, the email and the department.

**[04:22]** Let's add a new delivery officer for Field Operations. First name Hamza, last name Qureshi. The Employee ID is the company's own staff number, here NX one zero five three. It must be unique in the organization, and the employee will use it later to sign in on the phone.

**[04:40]** Then the email address. Like every email in CyberNest, it must be verified before it is saved. Ayesha clicks Send Code. A six-digit code is sent to that address, and a box for the code appears. Hamza reads the code from his inbox, Ayesha types it in and clicks Verify, and the form shows: Email verified. Without this step, Add employee shows a message asking to verify the email first.

**[05:05]** The phone number and the designation are optional. The next list is the role: Employee or Department Manager. If Ayesha picks Department Manager, a password field appears, because a Department Manager also gets a dashboard login. The password needs at least eight characters, with uppercase and lowercase letters, a number and a symbol. Each department can have only one Department Manager, so this fails for a department that already has one.

**[05:33]** Hamza is a regular employee, so the role stays Employee. The last list picks the department: Field Operations. Then Add employee. The form is cleared, and Hamza appears at the top of the table.

**[05:45]** Each row shows the Employee ID, the name with the designation below it, the email and the phone. The Department and Role columns are lists, so Ayesha can change them directly in the row. Then come the device, the status, and the actions.

## Assigning a device

**[06:00]** Hamza has no phone yet, so his device column says Unassigned, and the actions start with a device list. It shows only phones that no employee has, in two groups. Unassigned Devices are phones that do not belong to any department yet. Department Unassigned Devices are free phones already in Hamza's department. Field Operations has none right now.

**[06:23]** Ayesha picks NX NEW forty-six and clicks Assign. The phone now appears in Hamza's row, and it is moved into his department, Field Operations. One phone can belong to only one employee at a time, and a suspended employee cannot receive a phone.

**[06:40]** Where the device list was, there is now an Unassign Device button. It frees the phone again, after a confirmation. The phone keeps its department, so afterwards it is offered to other employees as a Department Unassigned Device.

## Changing and removing employees

**[06:55]** The Department list in the row moves the employee to another department. The phone moves with them. As we saw, the old department's default policy is removed from the phone, and the new department's default policy is applied. A Department Manager can only be moved to a department that has no manager yet, and the manager role moves with them.

**[07:16]** The Role list in the row turns an employee into a Department Manager, or back. Choosing Dept. Manager asks for a dashboard password for that person, with the same rules as before. Choosing Employee for a manager makes the department manager-less again and suspends their dashboard login.

**[07:35]** Suspend marks the employee as suspended, and the button changes to Reinstate. A suspended employee cannot receive a new phone. Reinstate makes them active again.

**[07:45]** Set Password sets the password for the Employee Login in the CyberNest app on the phone. As the note says, the employee signs in there with their Employee ID or email. Ayesha types the new password twice and clicks Set Password. The same password rules apply. For a Department Manager, this password is also their dashboard password.

**[08:06]** Edit opens the employee's details: name, email, phone number and designation, and optionally a new password. The Employee ID cannot be changed. If Ayesha changes the email, the new address must be verified with a code again before it is saved.

**[08:22]** Delete removes the employee. While the employee still has a phone, CyberNest refuses: Please unassign the employee's device before deleting this employee. Once the phone is unassigned, Delete asks for confirmation and then removes the employee.

## Finding employees

**[08:38]** The bar above the table finds employees. The search box matches the name, Employee ID, email or phone number. The lists filter by department, by status, active or suspended, and by role, and the last one sorts by newest, name or department. Refresh reloads the table. For example, Warehouse together with Department Manager shows exactly one person, Ahmed Aslam.

## Summary

**[09:02]** To sum up: departments group the organization's people and phones, each with an optional default policy and one Department Manager. Employees are added with a verified email and an Employee ID, and get a phone from the list of free devices. In the row, Ayesha can move them, change their role, suspend them, set their phone login password, edit or delete them. In the next chapter, we enroll new phones into CyberNest.

