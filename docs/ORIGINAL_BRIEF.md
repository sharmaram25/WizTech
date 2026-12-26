# 🧠 WizTech — The Ultimate Full-Stack Showcase Project

A **fictional tech company website** designed as a **showcase project** to demonstrate mastery in **full-stack web development, automation, and scalable architecture**.  
WizTech combines **e-commerce**, **social media**, **content**, and **administration** into a single cohesive system that highlights end-to-end technical capability.

---

## 🌍 Company Overview

**WizTech** is a **technological innovation company** in a parallel universe, similar in scope to Samsung.  
We specialize in **software and hardware products**, all powered by our proprietary software systems.  
Our product ecosystem includes:

- **Operating Systems** for PCs, mobile devices, and smart electronics.  
- **Electronics**: smartphones, smart TVs, wearables, and home automation devices.  
- **Marketplace**: a functional e-commerce system for WizTech products.  
- **Social Media Hub**: a community where users can share feedback, reviews, and engage with the brand.  

### 💡 Core Values
- **Customer First:** We value our customers and prioritize their voices and feedback.  
- **Innovation:** Cutting-edge technology drives every product we release.  
- **Integration:** Our hardware and software work seamlessly together for an intuitive experience.  
- **Transparency:** Feedback is visible, and our processes are open for learning and showcase purposes.  

### 🌟 Mission
> “To build a connected technological ecosystem that empowers users, integrates software and hardware flawlessly, and celebrates customer engagement.”

---

## ⚙️ Core Modules / Pages

### 1. 🏠 Home Page
- Cinematic hero section with animated glassmorphic overlays.
- Company intro highlighting WizTech’s software and hardware ecosystem.
- CTA sections linking to Shop, Social Hub, and Careers.
- Quick analytics summary (site visits, trending products, etc., pulled dynamically).

### 2. 🛍️ Shop
- Browse products built by WizTech (hardware powered by WizTech OS).
- Search, sort, and filter options.
- Product detail pages with features and technical specs.
- Cart and checkout simulation (no real payments).
- Dynamic stock updates (admin-controlled).

### 3. 💬 Social Hub
- User-generated posts for reviews, feedback, and discussion.
- Real-time updates (Socket.io) to reflect new posts and comments.
- Profile pages showing user activity and contributions.
- Post moderation tools (admin can manage content).

### 4. 📰 Blog / Updates Page
- Admin-published news about WizTech innovations and product launches.
- Markdown-based blog creation system with categories and tags.

### 5. 💼 Careers Page
- Fictional job openings in tech, marketing, design, and engineering.
- Users can submit mock applications (stored in DB with auto-response email).
- Admin can manage job listings.

### 6. 📊 Analytics Page
- Public-facing site analytics (user engagement, social activity, sales trends).
- Graphs and charts using Recharts or Chart.js.
- Live updates from backend metrics.

### 7. 🧾 Declaration Page
- Explicit statement that **WizTech is fictional** and this is a personal developer showcase.  
- Mentions all products, social media, and job listings are mock data.

### 8. 🔐 Admin Dashboard
Accessible only to admin users (JWT + role-based auth).  
Sections include:

- **Dashboard Overview**: key metrics across the platform.
- **User Management**: CRUD users, assign roles.
- **Product Management**: CRUD products and manage inventory.
- **Social Media Moderation**: manage posts/comments.
- **Blog Management**: create and edit news/blog posts.
- **Careers Management**: add, edit, or remove jobs.
- **Analytics**: site-wide metrics for engagement, sales, and social activity.
- **Automation Center**: run cron jobs for recommendations, backups, and simulated analytics.
- **System Logs**: view backend events and operations.

---

## 🧩 Tech Stack

**Frontend:** React + Vite + Tailwind CSS + Framer Motion + Zustand  
**Backend:** Node.js + Express.js + MongoDB Atlas + Socket.io + Cloudinary + JWT + bcrypt  
**Payments:** Stripe (test mode only)  
**Email:** Nodemailer / SendGrid for application responses  
**Hosting:** Frontend → Netlify, Backend → Render.com  

---

## 🎨 UI & Theme Guidelines

- **Theme:** Dark with glassmorphic overlays and neon highlights.
- **Primary Color:** `#1E1E2F` (Deep navy-black)
- **Accent Color:** `#4ADE80` (Lime green glow)
- **Secondary Accent:** `#60A5FA` (Sky blue)
- **Glassmorphism Elements:** Navbar, cards, modals, admin widgets, analytics panels
- **Fonts:** "Poppins" or "Inter"
- **Mood:** Futuristic, cinematic, polished

---

## 🔄 Hosting & Deployment Plan

- Frontend → **Netlify**  
- Backend → **Render.com**  
- DB → **MongoDB Atlas Free Tier**  
- Images → **Cloudinary**  
- Automation → **Node-Cron** for analytics, recommendations, and mock workflows

---

## 🧠 Authentication and Roles

- JWT authentication with `HttpOnly` cookies
- Roles: `user` and `admin`
- Admin portal restricted to `role: admin` only
- Non-admin access to `/admin` → `/403` page

---

## 🧱 Database Structure (MongoDB)

- **Users:** _id, name, email, passwordHash, role, avatarURL, bio  
- **Products:** _id, name, description, category, price, stock, imageURL  
- **Posts:** _id, userId, caption, imageURL, likes[], comments[]  
- **Comments:** _id, postId, userId, text, createdAt  
- **Jobs:** _id, title, department, location, type, description, applicants[]  
- **Applications:** _id, jobId, name, email, resumeURL, status  
- **Blogs:** _id, title, content, tags[], authorId, createdAt  
- **Analytics:** _id, type, value, timestamp  
- **Logs:** _id, eventType, details, status, timestamp  

---

## 🚀 Development Setup

```bash
# Clone repository
git clone https://github.com/your-username/wiztech.git
cd wiztech

# Backend
cd server
npm install
npm run dev

# Frontend
cd client
npm install
npm run dev



