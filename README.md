# CyberNest | Complete Software Walkthrough

A narrated, captioned video walkthrough of **CyberNest**, an Android Mobile Device Management (MDM) system. CyberNest has three parts:

- **CyberNest Dashboard**: a React web app for administrators.
- **CyberNest Backend**: a Node.js REST API with a PostgreSQL database. It reaches the phones through Firebase Cloud Messaging.
- **CyberNest Agent**: an Android app (Kotlin) that runs as Device Owner on each company phone.

The series goes through every screen, role by role: Super Admin, Organization Admin, Department Manager, and the employee phone app. Every chapter has English narration, English captions and a full script. All the data shown is demo data for a fictional company, Nexora Logistics.

**Watch online:** https://ramzankhan-dev.github.io/cybernest-walkthrough/

23 chapters, 3:12:59 in total, 1080p.

## Chapters

### Introduction

| # | Chapter | Length |
|---|---|---|
| 01 | Introduction | 9:36 |

### Super Admin

| # | Chapter | Length |
|---|---|---|
| 02 | Super Admin: Dashboard & Organizations | 10:23 |
| 03 | Departments, Employees & Devices across Organizations | 9:44 |
| 04 | Policies & Policy Templates | 9:32 |
| 05 | Audit Logs, Critical Security Events & Device Map | 9:54 |
| 06 | Live Chat with Org Admins, Reports & Profile | 9:45 |

### Organization Admin

| # | Chapter | Length |
|---|---|---|
| 07 | Dashboard, Organization page & Settings | 9:52 |
| 08 | Departments & Employees | 9:35 |
| 09 | Device Enrollment | 9:39 |
| 10 | Devices & Device Details | 9:16 |
| 11 | Creating Policies | 9:22 |
| 12 | Assigning Policies & Compliance | 9:23 |
| 13 | Remote Commands & Command Center | 7:14 |
| 14 | Applications | 7:29 |
| 15 | Device Map, Location & Geofencing | 7:44 |
| 16 | Alerts & Audit Logs | 7:07 |
| 17 | Notifications, Live Chat & AI Assistant | 7:43 |
| 18 | Reports & Custom Report Builder | 6:39 |

### Department Manager

| # | Chapter | Length |
|---|---|---|
| 19 | Department Manager: Login, Dashboard & Employees | 6:18 |
| 20 | Department Manager: Devices, Device Map & Commands | 6:02 |
| 21 | Department Manager: Compliance, Alerts, Notifications, Chat & Reports | 5:38 |

### Employee App

| # | Chapter | Length |
|---|---|---|
| 22 | Employee App: Enrollment, Setup & Main Screens | 9:25 |
| 23 | Employee App: Lock Screen, Kiosk, Mobile Data & App Blocking | 5:39 |

## Files

- `videos/`: the chapter videos (MP4, H.264/AAC, 1920×1080)
- `captions/`: English captions, as `.srt` and as `.vtt` (WebVTT, used by the player)
- `scripts/`: the narration script of each chapter, with timestamps (Markdown)
- `posters/`: the title card of each chapter, used as the video poster
- `index.html` and `assets/`: the page (no outside libraries; fonts are self-hosted)

To watch locally, serve the folder with any static server (for example `npx serve .` or `python -m http.server`) and open it in a browser. Opening `index.html` straight from disk also works, but some browsers block captions on `file://` pages.
