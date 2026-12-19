# REGRETISTRATION™

> Can you be Rage Baited Enough?
> 
**Hackathon problem:** BUG_01, [Ragebait UI] The Never-Ending Club Registration Portal.

Signing up for a college club should take under a minute. REGRETISTRATION™, run by the fictional *Department of Registration, Verification & Unnecessary Complications*, turns it into a funny but fully solvable obstacle course.

> ⚠️ **Do not enter real personal details or passwords.** This is a fictional registration simulation. Nothing is stored or sent anywhere.

## What's inside

- **3-step form:** Info, Preferences, Confirm, with swapped placeholder hints. The labels stay correct.
- **Backwards progress bar:** it goes down as you advance (Confirm shows "Step 3 of 2"). A small accurate step indicator runs alongside it.
- **Five live rules:** revealed one at a time, each with a clear fix and a sarcastic line. All of them are solvable.
- **Club Pass preview:** updates live and complains when your input is invalid.
- **Dodging Submit button:** it moves exactly five times, then goes still. Click "FINE. SUBMIT." to see **Registration Approved!** and your pass receipt.

## Design principles

- The jokes target the form and the department, never the person.
- Every rule can be completed. A patient user always finishes.
- No flashing effects. Honours `prefers-reduced-motion`. Keyboard accessible.
- Front-end only: no backend, database, cookies or network calls.

## Run it

    npm install
    npm run dev

## Quick path for judges

Use the **Fill sample data** button on each step, then catch the Submit button.

## Tech

React, Vite, plain CSS. No external fonts or CDNs.

## Disclaimer

A hackathon parody. Every name, email and "department" is fictional.
