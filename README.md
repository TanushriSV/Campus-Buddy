# Campus-Buddy

Campus-Buddy is a lightweight, browser-based dashboard for keeping common student tasks together. Sign in locally to access assignment reminders, a notes list, and campus events or study groups.

[Live Demo](https://tanushrisv.github.io/Campus-Buddy/)

## Key Features

- Register and log in using a browser-local account.
- Add assignments with due dates and receive a simulated reminder alert.
- Select a notes file and subject to add its filename to the notes list.
- Add campus events or study groups with a date.
- Switch between the timetable, notes, and events sections from the dashboard.

## Tech Stack

- HTML5 for the dashboard structure and forms
- CSS3 for layout and styling
- Vanilla JavaScript for interactions and browser `localStorage`

There is no backend, package manager, or build step. User credentials and the current login state are stored in the browser's `localStorage`. Assignment, note, and event entries are displayed in the current page session only; note selection does not upload a file to a server. This is a demo application, not production authentication or cloud storage.

## Local Installation & Setup

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/TanushriSV/Campus-Buddy.git
   cd Campus-Buddy
   ```

2. Open `index.html` in a modern web browser.

No additional dependencies or build commands are required. Alternatively, serve the folder with any static file server and open its local URL.