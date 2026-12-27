---
id: sync_microsoft
title: Microsoft To Do
---

Microsoft To Do is a popular task service offered by Microsoft. To Do can be accessed from a variety of first-party
apps.

:::warning
Microsoft says the [To Do apps retire on June 30, 2027](https://support.microsoft.com/planner/to-do-to-planner).
It says the service and APIs behind them will retire later, on dates it hasn't announced. Keep your own copy of your
tasks before the apps go. Microsoft says it will offer an export, but hasn't published it yet. Until then, one option
is this [free script](https://traqxsoftware.com/microsoft-to-do-retiring-export), made by TRAQX Software, which saves your lists, tasks, steps and notes to a zip.
:::

Microsoft To Do does not support all of Tasks.org's features so it important to understand the limitations.

| Feature | Supported | Notes                                                                                 |
|---------|-----------|---------------------------------------------------------------------------------------|
| Title | ✅ |                                                                                       |
| Start date | ❌ |                                                                                       |
| Due date | ✅ |                                                                                       |
| Recurrence | ⚠️ | To Do does not support all of Tasks.org's recurrence options                          |
| Priority | ⚠️ | `High` priority tasks are starred. `None`, `Low`, and `Medium` priority not supported |
| Tags | ✅ |                                                                                       |
| Subtasks | ⚠️ | Microsoft subtasks are simple checklists. Nested subtasks not supported.              |
| Reminders | ⚠️ | To Do only supports one reminder per task. Repeating reminders not supported          |
| Description | ✅ |                                                                                       |
| Location reminders | ❌ |                                                                                       |
| Attachments | ❌ | Tasks.org does not support attachment sync yet                                        |
| Timer | ❌ |                                                                                       |
| Comments | ❌ |                                                                                       |

### Manual sorting not supported

* The Microsoft Graph API does not support [manual sort
  mode](manual_sort_mode.md)
  * If you rearrange items in an official Microsoft To Do app this will not be reflected in Tasks.org
  * If you rearrange items in Tasks.org this will not be reflected in official Microsoft To Do apps

### Additional metadata

Icons, colors, custom filters, and places are not synchronized
