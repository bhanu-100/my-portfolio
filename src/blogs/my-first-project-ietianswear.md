---
title: "Building My First Real Project: Ietianswear"
description: "How I developed my first full-stack eCommerce application using the MERN stack."
date: "2025-01-10"
tags: ["MERN", "Next.js", "MongoDB", "Full Stack", "JavaScript"]
slug: "my-first-project-ietianswear"
---

# How It All Started

Ietianswear was the first project that made me feel like a real developer.  
Before this project, I had only built small apps, simple UIs, or basic backend APIs.  
But I always wanted to create something real—something that looked like a true eCommerce website.

That idea turned into **Ietianswear**, an online store for T-shirts, hoodies, mugs, and college merchandise.

---

# Choosing the Tech Stack

I decided to build it using the **MERN stack**:

- **Next.js** for frontend & SSR  
- **MongoDB Atlas** for database  
- **Node.js + Express.js** for backend  
- **JWT** for authentication  
- **CryptoJS** for data protection  
- **Paytm** for payment gateway  
- **NodeMailer** for automated email notifications  

At first, integrating so many technologies was intimidating, but step-by-step, I figured everything out.

---

# Building the Core Features

### 1. Authentication System
I implemented signup/login using **JWT**.  
Passwords were encrypted using **AWS encryption + CryptoJS** for better security.

### 2. Admin Panel
Admin could:

- Add products  
- Update products  
- Change admin access  
- Manage orders  

This feature made the project feel like a professional system.

### 3. Product Listings
I created three collections in MongoDB:

- `users`  
- `products`  
- `orders`  

Products could be filtered based on categories like T-shirts, hoodies, caps, etc.

### 4. Payment Integration
The most challenging part was integrating **Paytm**.  
Making secure transactions work smoothly taught me a lot about APIs, callbacks, and server verification.

### 5. Email Automation
Whenever a user signs up or places an order, they receive an automatic email through **NodeMailer**.  
This was the first time I worked with real email services.

---

# What I Learned

Ietianswear taught me more than any tutorial ever could:

- How real-world APIs work  
- How to design secure authentication  
- How to structure a full MERN project  
- How to handle errors and logs  
- How to think like a full-stack developer  

Most importantly, it built my confidence.

---

# How This Project Changed Me

Ietianswear wasn’t just a project—it was a turning point.  
It showed me that I could build something complete from start to finish.  
It pushed me to learn **Next.js** deeply, understand backend architecture, and handle real-world problems.

This project made me believe:

> 👉 If I can build this, I can build anything.
