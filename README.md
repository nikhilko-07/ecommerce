# 🛍️ Next.js E-Commerce Mini Project
**Author:** Your Name  
**Date:** 4 November 2025  

---

## 🚀 Project Setup

### 1️⃣ Install dependencies
```bash
npm install
### 2️⃣ Run the project
npm run dev

## 🏗️ Rendering Strategies Used

| Page | File | Strategy | Reason |
|------|------|-----------|--------|
| Home | `/pages/index.js` | **Static Generation (SSG)** | Homepage loads product cards fast and rarely changes. |
| Product Detail | `/pages/products/[slug].js` | **Incremental Static Regeneration (ISR)** | Each product page revalidates every 60 seconds for fresh data. |
| Admin Panel | `/pages/admin.js` | **Client-Side Rendering (CSR)** | Only admin needs live edit/fetch capabilities. |
| API Routes | `/pages/api/products/...` | **Server-Side API (Node/Express style)** | Handles CRUD operations with MongoDB. |

Name: Nikhil Kohli
Date: 4 November 2025
