---
excerpt: >
  How I configured my Garmin watch for distraction-free indoor workouts and smarter outdoor runs.
title: "Garmin Focus Modes: Achieving Zen on Your Wrist"
date: "2026-12-30 21:07:52 -0500"
categories:
  - tech-tips
tags: # up to 5, compatible with https://medium.com/explore-topics
  - garmin
  - running
  - fitness
  - wearables
  - technology
dev_to:
  id: 5420715
  tags: # up to 4, compatible with https://dev.to/tags
    - garmin
    - fitness
    - wearables
    - tutorial
medium:
  id: "5771707b809c"
---

{% include tech-tips-head-notice.html %}

_How a first-time Garmin user configured his watch for distraction-free indoor workouts and smarter outdoor runs._

I bought my Garmin Forerunner 970 in Soft Gold Titanium on Black Friday 2026 for $649.99. I was also supposed to receive 12% cashback ($78), which I'm currently disputing. But that's a different kind of stress alert. 😅

Since then, I've been busy developing [Zone Theory](https://zonetheory.app), an independent Garmin app for Orangetheory (OTF) workouts. I'm a longtime OTF member and distance runner, and I wanted a better way to record hybrid workouts while preserving my running statistics. If you're interested, [check out the app on Garmin Connect IQ](https://apps.garmin.com/apps/edea2818-ac88-49c3-aa63-54e71bfde440).

As a first-time Garmin user, I wrestled with Focus Modes more than I care to admit. But once I figured them out, they made my workouts much more enjoyable.

No more unexpected announcements of "LAP!" from my phone in the middle of an OTF class. No more manually enabling _Do Not Disturb_ before every workout. And, ideally, no more fiddling with settings before every outdoor run.

The watch can handle much of that automatically. Read on if you, too, wish to attain enlightenment as the Buddha did — or at least achieve a little **Zen on your wrist**.

## What are Garmin Focus Modes?

Focus Modes let you customize your watch's behavior for different situations. Instead of repeatedly changing notifications, sounds, display settings, and other preferences, you can define profiles suited to different activities.

I use 2 of them:

- **Activity:** My default workout profile, optimized for OTF and other indoor workouts.
- **Outdoors:** A custom activity focus for outdoor runs, cycling, walks, and hikes.

The second profile gives me back some useful navigation, pacing, and environmental alerts without reintroducing all the distractions I eliminated indoors.

This guide is based on my **Forerunner 970**. Other Garmin models and software versions may have different menus or features. These are my personal settings, not universal recommendations.

## 1. Getting started

From the watch face:

1. Hold the middle-left (**UP/MENU**) button.
2. Select **Watch Settings → Focus Modes**.
3. Select **Activity** to customize the built-in workout mode.

![Watch menu with Watch Settings highlighted](/assets/images/garmin-focus-modes/menu-watch-settings.png){: width="32%"}
![Watch Settings menu with Focus Modes highlighted](/assets/images/garmin-focus-modes/menu-focus-modes.png){: width="32%"}
![Focus Modes list with Activity highlighted under Activity Focus](/assets/images/garmin-focus-modes/menu-activity-focus.png){: width="32%"}

To create the second profile:

1. Return to **Focus Modes → Add**.
2. Choose **Activity**, rather than Standard, to create a custom activity focus.
3. Name it **Outdoors** and choose an icon and color.
4. Configure your preferences and select **Done**.
5. Open **Outdoors → Auto-Triggered** and select the activities that should activate it.

![Add button below the Activity and Outdoors focus modes](/assets/images/garmin-focus-modes/add-focus-mode.png){: width="49%"}
![Select Focus Type screen with the Activity option outlined](/assets/images/garmin-focus-modes/select-focus-type-activity.png){: width="49%"}

My list includes:

- Run
- Run with Dog
- Track Run
- Trail Run
- Walk with Dog
- Bike
- eBike
- Walk/Hike (a custom _one-stop_ activity I created for both walking and hiking)
- Hike with Dog

![Run, Run with Dog and Track Run checked, Treadmill left unchecked](/assets/images/garmin-focus-modes/auto-triggered-running.png){: width="49%"}
![Walk / Hike and Hike with Dog checked under Outdoor](/assets/images/garmin-focus-modes/auto-triggered-outdoor.png){: width="49%"}

Choose whichever profiles you actually use.

Garmin's [Focus Modes support guide](https://support.garmin.com/en-US/?faq=FJDLkz7bxF843FHYqTge4A) and the [custom focus mode instructions](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-4AAF902E-0703-4066-95FC-5F0EF53C472D.html) are useful starting points.

## 2. My Focus Mode settings

Rather than make you read 2 enormous, nearly identical lists, here's a side-by-side comparison of my configurations and what each setting actually controls.

### General settings

| Setting        | Activity                             | Outdoors                             | What it does                                                                                                                                                                      |
| -------------- | ------------------------------------ | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status         | Off (when checked outside a workout) | Off (when checked outside a workout) | Shows whether the focus mode is active. The built-in Activity focus and configured custom activity focuses can activate automatically when you start their associated activities. |
| Auto-Triggered | Default activity behavior            | Selected outdoor activities          | Determines which activities activate a custom activity focus.                                                                                                                     |
| Satellites     | Auto Select                          | Use Default → Auto Select            | Controls satellite positioning. Auto Select uses Garmin's SatIQ technology to balance reception and battery usage. See the important GPS warning below.                           |
| Name           | Activity                             | Outdoors                             | Identifies the focus mode.                                                                                                                                                        |
| Icon / color   | Default                              | Outdoors / green                     | Makes the profile easier to recognize.                                                                                                                                            |
| Watch Face     | Don't Change                         | Don't Change                         | Keeps the current watch face rather than switching to another.                                                                                                                    |

**A word about Status:** Don't assume an inactive focus mode has been disabled permanently. A [Garmin representative](https://forums.garmin.com/outdoor-recreation/outdoor-recreation/f/fenix-9-series/448090/bug-in-the-default-activity-focus-mode/2081972) confirms that on the fēnix 9, the default Activity focus automatically engages during a timed recording even when it wasn't manually enabled. That is consistent with what I've seen on my Forerunner 970; check the active focus before, during, and after your own recordings.

### An important GPS warning: don't turn satellites off globally!

I learned this the hard way.

Because OTF workouts are indoors, I originally set **Activity → Satellites → Off**. Reasonable, right?

Well, when I subsequently started an outdoor run, the Outdoors focus activated correctly — but satellite positioning was still disabled. My recorded distance was significantly off, and my pace was wildly inaccurate. Nothing like a suboptimal GPS configuration to humble a runner. Zen? Not quite.

Garmin's [satellite settings documentation](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-GB/GUID-9AC5D40D-5CCE-4D21-B8C2-10A04B25E152.html) explains that **Use Default** inherits the satellite setting from the default Activity focus mode.

Here's the setup I now use:

- **Activity → Satellites → Auto Select**
- **Outdoors → Satellites → Use Default (Auto Select)**

![Satellites set to Auto Select in the Activity focus settings](/assets/images/garmin-focus-modes/activity-satellites-auto-select.png){: width="50%"}

The inherited setting is especially important for outdoor activities that aren't assigned to my custom Outdoors focus.

For indoor native activity profiles that expose a satellite setting, turn satellites off at the **individual activity level**, not globally. Auto Select doesn't inherently mean the watch will recognize every indoor situation and disable GPS.

Before recording an outdoor run or ride, verify that its satellite settings are appropriate and that the watch has acquired a satellite signal. The fact that a focus mode activated does not, by itself, prove that GPS is enabled.

### Voice Alerts

These settings control spoken announcements rather than the underlying recording or measurement of your data. Garmin describes the options in its [voice alerts documentation](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-DE1B6B67-8D1D-4E22-9B52-911A78C768A5.html).

| Setting                      | Activity | Outdoors                    | What it does                                                                                                                         |
| ---------------------------- | -------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Audio Output                 | Off      | Connected Devices           | Controls where speech plays: the watch, paired phone, or compatible connected headphones, if available. Off suppresses voice output. |
| Guidance Alerts              | Off      | On                          | Announces navigation instructions.                                                                                                   |
| Lap Alert                    | Off      | On                          | Announces lap events.                                                                                                                |
| Pace/Speed — Recurring Alert | Off      | On: Average Pace/Speed, Lap | Periodic pace or speed announcements; my outdoor setting reports average pace/speed at each lap.                                     |
| PacePro Alerts               | Off      | Off                         | Spoken pacing guidance when using an applicable PacePro strategy.                                                                    |
| Heart Rate Alert             | Off      | On: Heart Rate, Lap         | Announces HR information at the selected frequency; mine is each lap outdoors.                                                       |
| Power Alert                  | Off      | Off                         | Announces power data when available.                                                                                                 |
| Timer Events                 | Off      | On                          | Announces activity timer events, such as starting, stopping, or Auto Pause.                                                          |
| Workout Alerts               | Off      | On                          | Speaks applicable structured-workout notifications.                                                                                  |
| Activity Alerts              | Off      | On                          | Speaks alerts configured for the activity itself.                                                                                    |
| Cycling Safety Alerts        | On\*     | On                          | Speaks alerts from supported connected cycling safety equipment, such as compatible Varia sensors.                                   |

> `*` I currently have Cycling Safety Alerts enabled indoors, but without supported cycling safety sensors and with Audio Output off, it doesn't provide useful announcements. It isn't specifically an alert for the stationary bike at OTF.

I want my coach to do the talking indoors. Outdoors, however, I appreciate hearing my pace and heart rate without repeatedly looking at my wrist.

If you'd rather enjoy the silence on an outdoor run, you can disable those announcements too. Connected Devices may use your paired phone as the output, so choose carefully if you're running without headphones.

### Notifications & Alerts

| Setting             | Activity    | Outdoors          | What it does                                                                                                                                                    |
| ------------------- | ----------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Smart Notifications | Off         | Off               | Suppresses phone notifications mirrored to the watch; it doesn't silence your phone itself.                                                                     |
| Daily Summary       | Off         | Off               | Provides an evening Body Battery summary reflecting the day's activity and stress.                                                                              |
| Stress Alerts       | After Event | After Event       | Reports periods of physiological stress affecting Body Battery. Choose whether to be notified during or after the stressful period (not necessarily a workout). |
| Rest Alerts         | Off         | Off               | Reports restful periods and their effect on Body Battery.                                                                                                       |
| High HR Alert       | Off         | 190 bpm\*         | Abnormal high heart rate alert intended for inactivity, not an exercise threshold.                                                                              |
| Low HR Alert        | Off         | 40 bpm\*          | Abnormal low heart rate alert intended for inactivity, subject to Garmin's sleep-window behavior.                                                               |
| Jet Lag Adviser     | Off         | Off               | Gives trip-related sleep and activity suggestions when jet lag guidance is configured.                                                                          |
| Move Alert          | Off         | Off               | Reminds you to move following extended inactivity.                                                                                                              |
| Goal Alerts         | Off         | Off               | Notifies you when daily steps, floors climbed, or intensity-minute goals are achieved.                                                                          |
| Until Sunset        | Off         | 10 minutes        | Notifies you a specified number of minutes before sunset.                                                                                                       |
| Until Sunrise       | Off         | 10 minutes        | Notifies you a specified number of minutes before sunrise.                                                                                                      |
| Hourly Alert        | Off         | Off               | Alerts you at hourly intervals.                                                                                                                                 |
| Storm Alert         | Off         | 4.0 mbar per 3 hr | Reacts to changes in barometric pressure that may indicate changing weather; it is not a weather forecast.                                                      |
| Phone               | Off         | Off               | Suppresses alerts when the paired phone connects or disconnects via Bluetooth. It does not disconnect the phone.                                                |

> `*` These are values I experimented with, not recommended heart-rate thresholds. Garmin's [abnormal heart rate alerts](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-F00E423A-165E-4557-91EE-DC2EDF737E79.html) are intended to trigger only after at least ten minutes of inactivity. They are not exercise safety alarms or medical diagnostic tools. If you want to receive alerts for crossing a training heart-rate range, configure the [activity-specific Heart Rate alert](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-E9B4413D-28EB-4054-8622-5CCD3F4571D2.html) instead, where supported.

Are _smart_ notifications really that smart? Surely, if they were, they'd know better than to interrupt me while I'm trying to survive an all-out on the treadmill. Nor do I get my kicks reading my Body Battery rundown when I'm sprinting at 15 mph. I have enough to think about, thank you very much.

**BREAKING NEWS:** My heart rate increases when I do cardio. Earth-shattering stuff, I know! But jokes aside, the High/Low HR alerts above are intended for inactivity, so they aren't the right tool for monitoring exercise intensity. Garmin's separate activity-specific HR alerts are the relevant option for training.

As for Stress Alerts, a [Garmin representative](https://forums.garmin.com/sports-fitness/healthandwellness/f/venu-3-series/363143/stress-alerts-during-after-event) clarified that an "event" refers to a stressful period. It doesn't mean the end of an OTF class. I leave mine on After Event, but you can turn them off entirely if you prefer fewer interruptions.

Rest Alerts? No rest for the wicked — or the owner of an OTF membership. And my goal during OTF is not to receive Goal Alerts.

As for Storm Alerts, the only Tornado I'm ordinarily expecting indoors is an OTF Tornado workout template. Outdoors, though, I want whatever environmental awareness my watch can reasonably provide. Always check actual weather forecasts and conditions rather than relying on the barometer alert alone.

### Sound & Vibe

| Setting          | Activity    | Outdoors | What it does                                                                                                                  |
| ---------------- | ----------- | -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Silent Mode      | On          | Off      | Mutes watch sounds.                                                                                                           |
| Alert Volume     | Silent Mode | 50%      | Sets the loudness of audible watch alerts when sound is enabled.                                                              |
| Alert Tones      | Off         | On       | Beeps or plays tones for supported alerts.                                                                                    |
| Button Tones     | Off         | Off      | Plays a sound when you press a physical button.                                                                               |
| System Vibration | Off         | On       | Appears to control general system haptic feedback. Garmin does not explicitly document every action affected by this setting. |
| Alert Vibration  | On          | On       | Enables haptic feedback for supported alerts.                                                                                 |
| Button Vibration | Off         | Off      | Provides vibration feedback when pressing watch buttons.                                                                      |

I like a quiet studio workout without sacrificing useful haptics. On an outdoor run, I prefer a bit more feedback. Button tones? I don't need a round of applause every time I press START.

**A haptic heads-up:** I currently leave Alert Vibration on in both modes and System Vibration off in my default Activity mode. Garmin doesn't spell out exactly which app-generated haptic events are affected, so if you're using Zone Theory or another third-party workout app, verify that important prompts still vibrate before relying on them. If a prompt is missing, try enabling System Vibration and test again.

#### Turning off Alert Tones

Zone Theory — and similar workout tracker apps on Connect IQ — might complain if **Alert Tones** is **ON** while **Do Not Disturb** is **OFF**. Turning on Do Not Disturb clears the warning too, but then you're back to enabling it before every class.

![Zone Theory class screen warning: DND on or alert tones off](/assets/images/garmin-focus-modes/zone-theory-sound-warning.png){: width="50%"}

On my watch, Silent Mode grays out **Alert Tones**. If Silent Mode prevents you from editing an audible alert setting, temporarily turn Silent Mode **OFF**, set your preferences, then re-enable it if desired. Voice alerts and phone notifications have their own controls, so don't assume that Silent Mode alone covers everything.

![Sound & Vibe menu with the Alert Tones setting grayed out](/assets/images/garmin-focus-modes/alert-tones-grayed-out.png){: width="32%"}
![Sound & Vibe menu with Silent Mode set to Off](/assets/images/garmin-focus-modes/silent-mode-off.png){: width="32%"}
![Alert Tones screen with the Off option outlined](/assets/images/garmin-focus-modes/alert-tones-off.png){: width="32%"}

Once **Alert Tones** is **OFF**, the warning — at least on Zone Theory — should disappear, like The Boy Who Lived donning his cloak of invisibility:

![Zone Theory class screen with no warning](/assets/images/garmin-focus-modes/zone-theory-no-warning.png){: width="50%"}

### Display & Brightness

| Setting           | Activity                                     | Outdoors | What it does                                                                                                                                             |
| ----------------- | -------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brightness        | Medium                                       | Medium   | Sets display brightness; brighter settings can consume more battery.                                                                                     |
| Always On Display | On                                           | On       | Keeps supported information visible in a dimmed state rather than immediately blanking the display. It uses more power and can affect display longevity. |
| Text Size         | 5                                            | 5        | Adjusts text size in supported watch interfaces.                                                                                                         |
| Wake On Alert     | Off                                          | On       | Wakes the screen when an alert or notification arrives.                                                                                                  |
| Wake On Gesture   | On                                           | On       | Wakes or brightens the screen when you raise and turn your wrist toward you.                                                                             |
| Timeout           | 15 sec                                       | 8 sec    | Controls how long the screen stays fully awake before dimming or turning off, depending on display mode.                                                 |
| Touch             | On                                           | On       | Enables touchscreen input.                                                                                                                               |
| Touch Lock        | Off                                          | On       | Locks touch input after the screen sleeps; swipe down to unlock it.                                                                                      |
| Color Shift       | Off (Mode: Don't Change / Blue Light Filter) | Same     | Changes the display's colors for low-light viewing or reduces blue light when enabled. With Color Shift off, I don't intentionally apply a filter.       |

I like being able to glance at my stats throughout class, so I keep Always On Display enabled. Medium brightness and a longer indoor timeout work well for me. If I'm holding a 5:45/mile pace on the treadmill, the last thing I want is to be wrestling with my watch just to see how I'm doing.

Outdoors, I use a shorter timeout and enable Touch Lock to reduce inadvertent taps, while keeping the touchscreen available when I need it.

And yes, the watch can still dim with Always On Display enabled. It doesn't mean full brightness all the time. Individual activities and third-party apps may also behave differently.

## 3. Verify that your Focus Modes actually activate

Now comes the important part: making sure the configuration does what you intended.

On my Forerunner 970, holding the upper-left **LIGHT** button opens the Controls menu, where I can check the active Focus Mode.

- **Before an OTF workout:** Open Zone Theory, then check that the Activity focus is active. Start a recording and check again.
- **Before an outdoor run:** Open the native Run activity and make sure Outdoors activates. Confirm satellite reception before starting.
- **After finishing:** Make sure the workout-specific focus is no longer active and your usual settings return.

![Controls menu showing Focus Mode: Activity](/assets/images/garmin-focus-modes/controls-menu-focus-mode.png){: width="50%"}

If you're using Zone Theory, check that its own transition prompts and haptics still behave as intended. Suppressing Garmin's audio announcements is not the same thing as disabling every app-generated alert.

## Final thoughts

The beauty of Focus Modes is that you can spend a little time setting up your watch once and spend a lot less time thinking about it afterward.

When I'm indoors, I want a quiet, readable workout experience. When I'm outdoors, I want accurate satellite tracking and useful feedback. Neither requires me to micromanage my watch before every workout.

Hopefully you've gone from zero to hero with Garmin Focus Modes — and achieved a little more Zen on your wrist. You're welcome. 😄

## Further reading

Official Garmin documentation:

- [Customizing a default focus mode](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-60461C4D-EACC-4457-BD48-448D13C13ABF.html)
- [Health and wellness alerts](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-EB335B47-6770-4A06-8EEC-8E0355507102.html)
- [Time alerts](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-E3FEFEA4-EDF3-4257-8D38-DF3C15AEEB8F.html)
- [Storm alerts](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-9F4E6FB5-8E23-4BEE-B106-252C23803D02.html)
- [Phone connection alerts](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-1E446357-A244-44C2-BF72-DE150D68F292.html)
- [Sound and vibration settings](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-330FB806-53B1-4BAB-8B90-35590535C872.html)
- [Display and brightness settings](https://www8.garmin.com/manuals/webhelp/GUID-025D75CF-3445-49E1-8D81-1AA74AB4E00F/EN-US/GUID-5E2FECFE-27DC-49D3-BFDD-E3D3B0A41575.html)
