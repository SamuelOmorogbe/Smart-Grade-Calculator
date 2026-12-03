# Smart Grade Calculator

## Description

Smart Grade Calculator is a browser-based tool that accepts a student's name and score, then displays the corresponding letter grade and a short result message.

## About

The calculator uses a 0-100 grading scale to give students, teachers, and tutors a quick way to check performance. It requires no account, build step, or backend and runs directly in a modern web browser.

## Features

- Calculate grades for scores from 0 to 100
- Validate that scores are whole numbers within the supported range
- Display the student name, grade, and score
- Reset the form and result
- Responsive layout styled with Tailwind CSS and `style.css`
- Accessible form labels and keyboard-visible focus states

## Grade Scale

| Score | Grade |
| --- | --- |
| 70-100 | A |
| 60-69 | B |
| 50-59 | C |
| 45-49 | D |
| 40-44 | E |
| 0-39 | F |

Scores outside this range or scores that are not whole numbers are reported as invalid.

## Getting Started

No build step or package installation is required.

1. Clone or download this repository.
2. Open `index.html` in a modern web browser.

The page loads Tailwind CSS from a CDN, so an internet connection is needed for the Tailwind styling.

## Project Files

- `index.html` - Page structure, form, and responsive Tailwind classes
- `style.css` - Global styling and grade badge transition
- `grade-calculator.js` - Form validation and grade calculation logic
- `assets/` - Favicon and app icon files

## Usage

1. Enter the student's name.
2. Enter a score between 0 and 100.
3. Select **Calculate grade** to see the result.
4. Select **Reset** to clear the form and result.
