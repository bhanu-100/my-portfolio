---
title: "Building the CLC Portal: My Journey Into Microservices"
description: "How I developed a college-level counselling portal using Java, Spring Boot, PostgreSQL, and microservices."
date: "2025-01-10"
tags: ["Java", "Spring Boot", "Microservices", "PostgreSQL", "College Project"]
slug: "clc-portal-project"
---

# How the CLC Portal Started

The CLC (College Level Counselling) Portal is one of the most meaningful projects I have worked on.  
It wasn’t just an assignment—it was a solution designed to simplify the entire counselling process in colleges.

I worked on this project with my teammates, under the guidance of project owner **Pratham Joya**.  
Together, our goal was to create a secure, smooth, and efficient platform where:

- Students can apply for admission  
- Admission Officers can verify documents  
- Admins can manage the entire counselling workflow  

This project pushed me deeper into backend engineering, microservices, and database design.

---

# Choosing the Tech Stack

We built the CLC Portal using:

- **Java (Spring Boot)**  
- **Microservices architecture**  
- **PostgreSQL**  
- **HTML, CSS, JavaScript** (for frontend)  
- **REST APIs** for service communication  

It was the first time I worked with microservices in a real project, so I learned a lot about modularity and service communication.

---

# Three User Roles

The portal supports three major user roles:

### 1. Student
- Register & login  
- Fill counselling form  
- Upload documents  
- View application status  
- Check seat allotment  

### 2. Admission Officer
- Verify student documents  
- Approve or reject applications  
- Check student details  
- Manage seat availability  

### 3. Admin
- Manage courses  
- Control seat matrix  
- Handle officer accounts  
- Monitor the complete counselling system  

Each role has different permissions, so we designed separate APIs and access control logic.

---

# Architecture & Microservices

The project follows a **microservice architecture**, divided into:

- Student Service  
- Officer Service  
- Admin Service  
- Authentication Service  
- Database Service  

Each service has its own controller, service layer, repository, and database tables.  
This separation made the system:

- Easier to maintain  
- More scalable  
- More secure  

---

# Database & Backend Logic

Using **PostgreSQL**, we created structured tables for:

- Users  
- Courses  
- Applications  
- Documents  
- Seat matrix  
- Verification status  

I wrote backend logic for:

- Form submission  
- Document upload  
- Role-based authentication  
- Application status tracking  
- Seat allotment workflow  

This helped me understand **relational data modeling** deeply.

---

# Challenges I Faced

- Managing separate services and making them communicate correctly  
- Handling role-based authentication  
- Designing database relationships  
- Managing state and transitions (pending → verified → allotted)  
- Testing APIs with multiple user roles  

Each challenge made me a better developer.

---

# What This Project Taught Me

The CLC Portal improved my skills in:

- Spring Boot & Java  
- REST API design  
- Microservice communication  
- PostgreSQL schema design  
- Team collaboration  
- Problem-solving & debugging  

More than anything, it taught me how **large-scale backend systems** are planned and built.

---

# Final Thoughts

The CLC Portal wasn’t just a college project—it felt like a real production system.  
Working on it expanded my confidence, taught me professional development practices, and strengthened my backend career path.

And it confirmed one thing:

> 👉 Backend development is where I truly enjoy building.
