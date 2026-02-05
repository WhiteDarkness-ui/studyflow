# StudyFlow — Student Task Manager + Pomodoro

StudyFlow is a lightweight, single-page web app that helps students manage study tasks and use the Pomodoro technique to focus. It was built for Build4Students to address common student pain points: fragmented task lists, difficulty focusing, and trouble linking focused work sessions to concrete tasks.

## Why this solves a student problem
- **Problem:** Students juggle assignments, reading, and revision but often lose context about what to focus on and for how long. Distractions and poor session tracking reduce productivity.
- **Solution:** StudyFlow combines a simple task tracker with a Pomodoro timer so students can quickly add tasks, estimate time, start focused sessions, and optionally mark tasks as done when a session completes.

## How it works (short)
- Add tasks with a title, optional course, and estimated minutes.
- Configure Pomodoro durations (work, short break, long break).
- Select a task from the "Link to task" dropdown to associate the timer with that task.
- Start the timer — when a work session finishes, the app offers to mark the linked task done and automatically switches to the appropriate break.

## Judging criteria coverage
- **Creativity & Impact:** Addresses a daily problem for students (focus + task tracking). The task-linking feature directly maps focused time to progress on tasks.
- **Code Quality & Functionality:** Single-file front-end with clear separation between UI, storage, and timer logic. Persistent storage via `localStorage`.
- **Aesthetics & UX:** Clean, responsive UI; minimal steps to add tasks and start sessions.

## Files
- `index.html` — main UI
- `style.css` — styling
- `app.js` — logic for tasks and Pomodoro

## Run locally
1. Option A — open locally
   - Double-click `index.html` or open it in your browser.
2. Option B — run a simple HTTP server (recommended for Notification API):
```bash
cd studyflow
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Notes for submission
- Include this repository link or a short demo video.
- To be eligible for prizes, join the Build4Students Discord as required by the hackathon.

## Next steps (ideas)
- Add account sync (GitHub/Google) so tasks persist across devices.
- Add automatic session history and analytics (time spent per course).
- Add teammate pairing / study-group matching.

---
Built during a hackathon submission. If you want, I can push this to a GitHub repo and create a short demo video.
