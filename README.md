# Smart Grade Calculator

## Description

A simple browser-based tool that accepts a student's name and score, then instantly displays the corresponding letter grade and a short result message. The interface validates scores and makes it easy to calculate and reset results.

## About

Smart Grade Calculator uses a standard 0-100 grading scale to give students, teachers, and tutors a quick way to check performance. It requires no account, build step, or backend and runs directly in a modern web browser.

## Features

- Calculate grades for scores from 0 to 100
- Validate that scores are whole numbers
- Display the student name, grade, and score
- Reset the form and result
- Responsive interface styled with Tailwind CSS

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
2. Open `grade-calculator.html` in a modern web browser.

The page uses Tailwind CSS from a CDN, so an internet connection is needed to load the styles.

## Project Files

- `grade-calculator.html` - Page structure and user interface
- `grade-calculator.js` - Form validation and grade calculation logic

## Usage

1. Enter the student's name.
2. Enter a score between 0 and 100.
3. Select **Calculate grade** to see the result.
4. Select **Reset** to clear the form and result.
