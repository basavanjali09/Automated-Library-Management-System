# Automated Library Management System

## Introduction
The Automated Library Management System is a web-based application used to manage library books digitally.

## Objectives
- Manage books easily.
- Add new books.
- View book details.
- Track available books.
- Track issued books.
- Reduce manual work.

## Technologies Used
- HTML
- CSS
- JavaScript
- Git
- GitHub

## Features
1. Library Dashboard
2. Add Books
3. View Books
4. Delete Books
5. Track Total Books
6. Track Available Books
7. Track Issued Books
8. User-friendly Interface

## Project Files
- index.html
- style.css
- script.js

## How to Run
1. Download the project.
2. Open it in Visual Studio Code.
3. Open index.html.
4. Run using Live Server.

## Conclusion
This project makes library management easier, faster and more efficient through digital book records.

## Docker Deployment

This project supports Docker deployment.

### Build Docker Image
docker build -t library-management .

### Run Container
docker run -d -p 8080:80 library-management

### Docker Compose
docker compose up -d

### Stop Container
docker compose down

Access the application at:
http://localhost:8080
