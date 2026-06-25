# DoodleDash

**DoodleDash** is a real-time multiplayer drawing and guessing game developed by **Aashman Shukla**. Players join with a name and avatar, take turns drawing random words, and compete by guessing correctly through live chat.

---



> Open the app in two separate tabs or windows to test multiplayer mode.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Running The Project](#running-the-project)
- [How To Play](#how-to-play)
- [Project Purpose](#project-purpose)
- [License](#license)

---

## Features

- Real-time multiplayer drawing and guessing gameplay
- Live canvas drawing updates
- Random word selection for the drawing player
- In-game chat for guesses
- Player avatars
- Score tracking system
- Redesigned user interface
- Full-stack JavaScript implementation

---

## Tech Stack

- **Frontend:** React, CSS, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Real-Time Communication:** Socket.IO
- **Version Control:** Git and GitHub

---

## Installation

To get a local copy running on your system, follow these steps:

Clone the repository:

```sh
git clone https://github.com/aashman105/doodledash.git
cd doodledash
```

Install root dependencies:

```sh
npm install
```

Install frontend dependencies:

```sh
npm install --prefix frontend
```

Install backend dependencies:

```sh
npm install --prefix backend
```

---

## Running The Project

You need two terminals in VS Code.

Start backend:

```sh
cd backend
npm start
```

The backend runs on:

```text
http://localhost:3001
```

Start frontend:

```sh
cd frontend
npm start
```

The frontend runs on:

```text
http://localhost:3000
```

---

## How To Play

1. Open the app in your browser.
2. Enter your name and choose an avatar.
3. Click the play button.
4. Open the app in another tab or window and join as a second player.
5. Once two players are connected, the game starts automatically.
6. One player chooses a word and draws it.
7. Other players type guesses in the chat box.
8. Correct guesses earn points.
9. Players take turns drawing.

---

## Project Purpose

This project was created as a senior project to demonstrate:

- Real-time web communication
- Multiplayer game logic
- Canvas-based drawing
- Full-stack JavaScript development
- React frontend development
- Node.js and Express backend handling
- Socket.IO event communication

---

## License

This project uses the MIT License. See the [LICENSE](LICENSE) file for details.
