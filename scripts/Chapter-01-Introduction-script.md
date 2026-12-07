# Chapter 01: Introduction

CyberNest | Complete Software Walkthrough

- Video length: 09:35 (title card 0:00–0:04, closing card at 09:30)
- Narration: 1501 words. Each paragraph starts at its timestamp; the captions (.srt) follow the narration sentence by sentence.

## Welcome

**[00:04]** Welcome to the complete walkthrough of CyberNest. CyberNest is an Android Mobile Device Management system, or MDM for short. It lets an organization enroll its company phones, apply security policies to them, send remote commands, and keep an eye on every device from one place. In this first chapter we look at how the system is built, who uses it, and how to sign in. The later chapters then go through every screen, role by role. All the data you will see is demo data: a fictional company called Nexora Logistics in Islamabad, and three more organizations for the Super Admin chapters.

**[00:43]** CyberNest has three parts that work together. The first is the CyberNest Dashboard. This is the web application you will see in most of this series. It is built with React and runs in the browser. Administrators use it to manage organizations, departments, employees, devices, policies, commands and reports.

**[01:02]** The second part is the CyberNest Backend. It is a Node.js REST API with a PostgreSQL database behind it. Everything you create in the dashboard is saved here, and the backend also checks who is allowed to see and change what. When a command has to reach a phone, the backend sends it through Firebase Cloud Messaging, Google's push messaging service.

**[01:25]** The third part is the CyberNest Agent, an Android app written in Kotlin. It is installed on each employee's company phone and set up as the Device Owner. That special Android status is what allows the app to lock the phone, block features such as the camera, and enforce the rules an administrator chooses.

## How a command travels

**[01:45]** To see how the three parts connect, let's follow a single command. It starts in the dashboard, where an administrator clicks a button such as Lock on one of the devices.

**[01:55]** The dashboard sends the request to the backend, together with the administrator's session token, so the backend knows who is asking and whether they are allowed to. The backend saves the command for that device with the status pending, and then hands it to Firebase.

**[02:11]** Firebase Cloud Messaging delivers the command to the phone as a push message. As soon as Firebase accepts it, the status of the command changes to sent.

**[02:21]** On the phone, the CyberNest Agent receives the message and carries out the command. It then reports back to the backend, and the status becomes executed, or failed if the phone ran into an error.

**[02:33]** You will meet these status words, pending, sent, executed and failed, in the command history on the dashboard. A command that is no longer needed can also be cancelled. The chapter on remote commands covers all of this in detail.

## The four roles

**[02:47]** CyberNest has four kinds of users, and each one sees a different part of the system.

**[02:53]** The Super Admin owns the whole platform. The Super Admin creates organizations, can suspend them, manages policy templates, and watches critical security events across every organization. A Super Admin can open any organization's departments, employees and devices, but only to view them.

**[03:12]** The Organization Admin runs one company. Inside that organization they create departments and employees, enroll devices, write and assign policies, send commands, manage applications, and read the reports.

**[03:26]** The Department Manager is limited to a single department. A manager sees only the employees and devices of their own department, and can send commands, check compliance and handle alerts for them.

**[03:39]** Finally, the Employee does not use the dashboard at all, and has no dashboard account. Employees use the CyberNest Agent app on the phone their company enrolled, and policies and commands arrive there automatically.

## Signing in

**[03:53]** Now let's sign in. The sign-in page has two halves. On the left is a short summary of what CyberNest does: enrollment and remote device commands, policy enforcement and compliance, and real-time alerts with audit trails. On the right is the sign-in form, where all three dashboard roles sign in.

**[04:11]** The first field is Role. It offers three choices: Super Admin, Organization Admin and Department Manager. Choose the role that belongs to your account.

**[04:21]** Next, type your email address and your password. In this example we sign in as Muhammad Ramzan, the Super Admin of our demo platform.

**[04:30]** The eye icon at the end of the password field shows the password, so you can check what you typed. Click it again to hide it.

**[04:38]** The role you pick must match your account. Here the role is still set to Organization Admin, so the sign-in is refused, and a message explains that this account is not an Organization Admin. A wrong email or password shows the message Invalid email or password instead. After five wrong passwords in a row the account is locked for fifteen minutes, unless the organization has set different limits in its security settings.

**[05:05]** We change the role to Super Admin and click Sign in. The dashboard opens and greets the user by name.

**[05:11]** The session belongs to this browser tab. Reloading the page does not sign you out. The session ends when you sign out, when you close the tab, or when you stay inactive for longer than the session timeout your organization has set.

## Forgot password

**[05:25]** If you forget your password, click Forgot password on the sign-in page. Enter your registered email address and click Send code.

**[05:33]** CyberNest emails you a six-digit verification code. Type the code and click Verify code. If the email does not arrive, you can request a new code after sixty seconds. Each code stays valid for five minutes.

**[05:46]** Then choose a new password and type it a second time to confirm it. The same password rule applies everywhere in CyberNest: at least eight characters, with an uppercase letter, a lowercase letter, a number and a symbol. Click Reset password. The page confirms the change, and you can go back to the sign-in page and use your new password.

## One dashboard, three views

**[06:07]** Every role lands on the same Dashboard page, but what it contains depends on the role. This is the Super Admin's view. Its cards count devices, online and offline devices, organizations, active and suspended organizations, employees, and critical events from the last seven days. Chapter two looks at each of them. Under Management the sidebar lists Organizations, Departments, Employees, Devices and Device Map. Under Security it lists Policies, Policy Templates, Audit Logs and Critical Security Events. Then come Live Chat, Reports and Profile.

**[06:42]** Here is the same page for Ayesha Siddiqui, the Organization Admin of Nexora Logistics, our demo company. Her role and organization appear under the greeting. Her sidebar adds an Operations group with Commands, Applications and Notifications, along with Compliance, Alerts and Settings. Policy Templates and Critical Security Events are missing, because they belong to the Super Admin.

**[07:08]** And this is Sana Malik, the manager of the Field Operations department. Her dashboard counts only Field Operations devices. Her sidebar is shorter again: there is no Organization, Departments, Policies, Applications, Audit Logs or Settings. Everything she sees is limited to her own department.

## Around the screen

**[07:27]** Before we finish, let's look at the parts of the screen that stay the same on every page. Along the top is the header.

**[07:34]** The bell collects notifications. Super Admins and Organization Admins receive alerts here, such as a failed sign-in or a security event, and unread chat messages appear here too. The red badge counts what is unread. Click the bell to open the list, where you can mark items as read or delete them.

**[07:53]** Next to it is the theme switch, which changes the dashboard between a light and a dark look. Your choice is remembered in this browser. In this series we use the light theme.

**[08:03]** Then come your name and role, and the Sign out button. Signing out also ends the session on the server, so it cannot be reused.

**[08:11]** On the left is the sidebar. Its pages are arranged in groups, such as Management and Security. Click the name of a group to open or close it.

**[08:20]** The arrow button at the top makes the sidebar narrow, with icons only, which gives the page more room. Click it again to bring the labels back.

**[08:29]** Finally, the round button in the bottom-right corner opens the CyberNest AI Assistant, which answers questions about using the dashboard. We look at it in chapter seventeen.

## The employee's phone

**[08:40]** For employees, everything happens in the CyberNest Agent app. Once the phone is enrolled, the Status screen shows whether the device is protected and in compliance, together with its policy, department, last sync time and organization.

**[08:55]** At the bottom are four tabs. Sync shows the last sync and has a Sync now button. Alerts lists the messages sent by administrators. More holds Support, About and the request to unenroll the device. Chapters twenty-two and twenty-three cover the app in full.

## Summary

**[09:11]** That's the overview. CyberNest is a web dashboard, a backend and an Android agent, used by four roles, each with its own scope. In the next chapter we sign in as the Super Admin and explore the Dashboard and the Organizations page, where new organizations are created, edited and suspended.

