# 🔳 QR Code Generator

A responsive QR code generator built with HTML, CSS, and JavaScript that allows users to instantly generate QR codes from text or URLs using an external API.

This project was developed to improve my understanding of JavaScript event handling, API integration, DOM manipulation, and responsive frontend development.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Technologies Used](#technologies-used)
- [How It Works](#how-it-works)
- [What I Learned](#what-i-learned)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [License](#license)

---

## Overview

This application allows users to generate QR codes instantly by entering text or URLs into an input field.

The application dynamically generates QR code images using an external QR generation API and updates the interface in real time based on user input.

The project focuses on frontend development concepts including event handling, DOM manipulation, API integration, input validation, and responsive UI design.

---

## Features

- 🔳 Generate QR codes instantly
- 🔗 Supports both text and URLs
- ⌨️ Generate QR codes using the Enter key
- 🖱️ Button click support
- ⚠️ Input validation for empty values
- 📱 Responsive user interface
- 🎨 Clean and modern layout

---

## Project Structure

```bash
QR-code-generator/
├── index.html
├── style.css
├── app.js
└── README.md
```

---

## Getting Started

No build tools or additional dependencies are required.

### Installation

1. Clone the repository

```bash
git clone https://github.com/Ujjwal-Darnal/QR-code-generator.git
```

2. Navigate to the project folder

```bash
cd QR-code-generator
```

3. Open `index.html` in any modern browser

The application runs directly without additional setup.

---

## Usage

1. Enter text or a URL into the input field
2. Press Enter or click the Generate QR Code button
3. The application will instantly generate and display a QR code
4. If the input field is empty, a validation message will appear

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure and markup |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6+) | Application logic and DOM manipulation |
| QR Server API | Dynamic QR code generation |

---

## How It Works

### User Input

The application reads user input from the text field and removes unnecessary whitespace before processing.

---

### QR Code Generation

When the user clicks the button or presses Enter, JavaScript creates a dynamic API request using the entered text and displays the generated QR code image inside the interface.

---

### Input Validation

If the input field is empty, the application displays a validation message instead of generating an invalid QR code.

---

### Responsive Interface

The application uses a centered responsive card layout with gradient styling and hover effects to improve the user experience across different screen sizes.

---

## What I Learned

Through this project, I improved my understanding of:

- JavaScript event listeners
- DOM manipulation
- Dynamic API requests
- User input validation
- Responsive frontend development
- Working with external APIs
- Dynamically updating UI elements using JavaScript

---

## Known Limitations

- Requires an internet connection to access the QR code API
- No download functionality for generated QR codes
- No customization options for QR code size or colors
- The application depends on a third-party API service

---

## Future Improvements

- ⬇️ Download QR code as image
- 🎨 QR color customization
- 📏 Adjustable QR code sizes
- 🌙 Dark/light mode toggle
- 📱 Enhanced mobile responsiveness
- 🖼️ QR code history section

---

