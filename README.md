# Muzammil Ahmed — Developer Portfolio

This repository contains the source code for my personal developer portfolio.

The project is primarily frontend-focused and built using React and JavaScript, with a small backend utility layer to support specific features such as serving static assets.

---

## Project Overview

The portfolio showcases my work, skills, and experience through a clean and component-based user interface.

The focus of this project is on:
- Structured frontend development
- Maintainable and readable code
- Responsive UI and smooth interactions

---

## Tech Stack

### Frontend
- React
- JavaScript
- Tailwind CSS
- Custom CSS for animations and layout

### Backend (Utility Layer)
- Python
- FastAPI

The backend is used for limited purposes, such as serving the resume file and handling basic API routes.

---

## Project Structure

```text
├── frontend
│   ├── App.js
│   ├── index.js
│   ├── components
│   └── styles
│
├── backend
│   ├── server.py
│   ├── requirements.txt
│   ├── static
│   │   └── resume
│   │       └── Muzammil_Ahmed_CV.pdf
│   └── .env
│
└── README.md
```

---

## Resume

The resume is served as a static file via a backend endpoint:

```text
GET /api/resume/download
```

---

## Purpose

This portfolio is intended to demonstrate:
- Practical frontend development skills
- Familiarity with modern JavaScript workflows
- Basic backend integration where required
- Clean and organized project structure

---

## Author

**Muzammil Ahmed**  
Developer
