---
title: "\"Testers were not engaged\": why Google rejected your production access, and what to do"
metaTitle: "\"Testers Were Not Engaged\" Google Play Rejection: What It Means & How to Fix It"
description: "Google rejected your production access request after the 14-day closed test? Here's what Google actually says about tester engagement, what it doesn't say, and a step-by-step plan for your second attempt."
eyebrow: "Fix"
date: 2026-12-06
keywords:
  - testers were not engaged with your app during your closed test
  - google play production access rejected
  - insufficient tester engagement
  - google play apply for production rejected
answer: "Google rejects production access when you had fewer than 12 opted-in testers or 'insufficient tester engagement during the testing period.' Google doesn't publish how it measures engagement. To fix it: run another 14-day closed test with real testers who open the app regularly, collect feedback through Play Console, ship at least one update based on that feedback, and answer the application questions with specifics from your test."
related:
  - keep-testers-for-14-days
  - how-to-get-12-testers-google-play
  - google-play-closed-testing
faq:
  - q: "How long do I have to wait before applying for production access again?"
    a: "Google doesn't publish a waiting period. The rejection emails developers have shared ask you to test with closed testing for an additional 14 days with real testers before applying again."
  - q: "Do I need new testers after a rejection?"
    a: "Not necessarily, but you need testers who will actually use the app. If your first group installed and went quiet, replacing them with people who open the app regularly is more important than the number."
  - q: "How does Google measure tester engagement?"
    a: "Google doesn't say. Claims about exact thresholds, such as a set number of testers on a set number of days, come from tester services and developers guessing, not from Google."
  - q: "How long does Google take to review the production application?"
    a: "Google says review usually takes seven days or less but can occasionally take longer."
---

You ran your closed test, kept 12 testers for 14 days, applied for production access, and got an email that your app needs more testing. You're not alone, and the fix is usually another, better 14 days, not a different app.

## What Google actually says

Google's help page lists two reasons it may ask you to keep testing ([Play Console Help](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)):

1. **Fewer than 12 opted-in testers**, or
2. **"Insufficient tester engagement during the testing period."**

Developers who've been rejected have posted the email text ([Unreal Engine forum](https://forums.unrealengine.com/t/android-testing-failed-in-google-playstore/2572963)):

> *Testers were not engaged with your app during your closed test.*
> *You didn't follow testing best practices, which may include gathering and acting on user feedback through updates to your app.*
> *Before applying again, test your app using closed testing for an additional 14 days with real testers.*

## What Google doesn't say

Google **doesn't publish how it measures engagement**. You'll find confident claims online, like "8 of 12 testers must open the app on 5 to 7 days," but they come from developers guessing or from services selling testers. Treat any exact threshold as a guess.

What we can say from Google's own wording: it looks at whether testers **used** the app, whether you **gathered feedback**, and whether you **acted on it with updates**. Twelve names on a list only covers the first reason.

## Why it usually happens

- **Testers installed and disappeared.** Common with friends who lose interest and with low-quality paid testers.
- **A tester opted out mid-test.** Google's FAQ says a tester who opts out and back in has to restart their 14 consecutive days, so your count may have dipped below 12 without you noticing.
- **No updates during the test.** "Acting on feedback through updates" is in the email itself. Shipping zero builds in 14 days looks like nobody tested.
- **Thin answers on the application.** Google asks specific questions about your test; one-line answers don't help your case.

## Your plan for the second attempt

### 1. Fix the tester group

Keep the testers who were genuinely active and replace the rest. Aim for **15–20** so one drop-out doesn't push you under 12. Choose a method where you can see activity, not just a count. See [every way to get 12 testers](/blog/how-to-get-12-testers-google-play).

### 2. Give testers something to do

Send a short checklist: which features to try, what to report, how to send feedback. Google's own best practices recommend instructions, a feedback channel, and encouraging testers to use as many features as possible.

### 3. Collect feedback where Google can see it

Google's best practices tell you to review and act on what testers send through the **Testing feedback** page in Play Console. Feedback by email, chat or in-app is just as useful to you. Whatever the channel, write down what you heard as it comes in, so you can summarize it on your application.

### 4. Ship at least one update

Fix a bug or polish something testers mentioned, and release it to the closed track during the test. Then you can truthfully say what changed and why.

### 5. Answer the application questions properly

Google's production access application asks ([Play Console Help](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)):

| Section | Questions | What a good answer includes |
|---|---|---|
| About your closed test | How easy was it to recruit testers? Did testers use all the features, and did usage match what you expect in production? Summary of feedback and how you collected it | Where testers came from, which features got used, 2–3 concrete pieces of feedback |
| About your app | Target audience, value proposition (for games, what makes it unique), expected installs in the first year | A specific audience, one honest sentence on why someone would choose your app, a realistic install range |
| Production readiness | What changed based on the test? How did you decide it was ready? | The update you shipped, the bugs you fixed, and how you checked it was stable |

Each section has its own save button, and Google says review **usually takes seven days or less**.

## How we handle this at Test4Test

> **Disclosure:** this section is about our app.

Every Test4Test tester uploads a screenshot taken that day, every day, for 14 days, and you approve or flag each one. That doesn't guarantee Google's decision (no service can), but it means you know who actually opened your app during the test, and you have a record to draw on when you write your application. If you're starting a second attempt, [here's how it works](/#how).

For keeping testers active the whole way through, read [why testers drop out and how to keep 12 for 14 days](/blog/keep-testers-for-14-days).
