---
id: notifications
title: Notifications
---

## Recurring reminders

Use recurring reminders when you want a task to notify you repeatedly until it is completed.

Tap on `+` to create a new task, tap on `Add reminder`, then tap on `Custom...`. On the first screen
you will configure the initial reminder. For example, `0 minutes before due` will notify you at the due time.

Now tap on `Does not repeat`. On this screen you will configure the repeating reminder interval and the repeating
reminder limit. For example, `Repeats every 15 minutes, 4 times` will generate new notifications every 15 minutes
for one hour after the task is due.

## Persistent notifications

Persistent notifications keep reminders in the notification shade until you complete or snooze the task. On
Android 14 and later, you first need to give Tasks a system exemption. On earlier versions, you can turn on
**Persistent notifications** in the app's notification settings without this step.

1. [Set up ADB](https://developer.android.com/tools/adb#Enabling) and connect your phone with USB debugging enabled.
2. For Tasks installed in your phone's main profile, run:

   ```sh
   adb shell cmd appops set --user 0 --uid org.tasks SYSTEM_EXEMPT_FROM_DISMISSIBLE_NOTIFICATIONS allow
   ```

3. Open **Settings > Notifications** in Tasks and turn on **Persistent notifications** if it is off.

Some Android builds block this command from ADB shell. If you get a `SecurityException` mentioning
`MANAGE_APP_OPS_MODES`, this method is not available on your device without root. You can use **Swipe to snooze**
in Tasks instead.

To remove the exemption, run the same command with `default` in place of `allow`.
