# Flashcard Quiz App

A simple, clean flashcard app built with plain HTML, CSS and JavaScript. No frameworks or installs needed.

## Features
- Question on the front, answer revealed with a **Show answer** button
- **Next** and **Previous** buttons to move between cards (arrow keys also work)
- **Add**, **edit** and **delete** your own flashcards
- Cards are saved in your browser (`localStorage`), so they're still there after a refresh
- **Dark mode** toggle that remembers your choice (and follows your system setting by default)
- Responsive layout, keyboard accessible

## How to run
1. Download or clone this repository
2. Open `index.html` in any modern browser

## Keyboard shortcuts
| Key | Action |
| --- | --- |
| Right arrow | Next card |
| Left arrow | Previous card |
| Space | Show / hide answer |

## Project structure
```
flashcard-quiz-app/
├── index.html   # page structure and dialogs
├── style.css    # styling
├── script.js    # app logic and storage
└── README.md
```

## Tech used
HTML5, CSS3, vanilla JavaScript (ES6), Web Storage API

## Author
**Abdullah Saleem Rana** - Code Alpha Internship, Task 1

## Development notes
I built this app  as a learning aid. I tested it,
customized the design and sample cards, and studied the code to understand how
it works, including state management, localStorage and DOM rendering.
