# 🐝 StudyHive — Community Learning Platform

A full-stack landing page for a WhatsApp study community with Google Drive resources, email subscription, dark/light mode, and smooth animations.

**Tech Stack:** React + Vite · Tailwind CSS · Framer Motion · Node.js + Express · MongoDB

---

## 📁 Project Structure

```
community-hub/
├── frontend/          # React + Vite app
│   ├── src/
│   │   ├── components/    # Navbar, Hero, Features, Resources, Testimonials, Subscribe, Footer
│   │   ├── context/       # ThemeContext (dark/light)
│   │   └── App.jsx
│   ├── .env.example
│   └── vite.config.js
│
├── backend/           # Node.js + Express API
│   ├── src/
│   │   ├── models/        # Subscriber.js (Mongoose)
│   │   ├── routes/        # subscribe.js
│   │   └── server.js
│   └── .env.example
│
└── README.md
```

---

## ⚡ Quick Start (Local Development)

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm or yarn

---

### 1. Clone & Install

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

---

### 2. Configure Environment Variables

**Frontend** (`frontend/.env`):
```env
VITE_WHATSAPP_LINK=https://chat.whatsapp.com/YOUR_INVITE_LINK
VITE_DRIVE_LINK=https://drive.google.com/drive/folders/YOUR_FOLDER_ID
VITE_API_URL=http://localhost:5000
```

**Backend** (`backend/.env`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/studyhive
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

> **MongoDB Atlas:** Replace `MONGODB_URI` with your Atlas connection string:
> `mongodb+srv://<user>:<pass>@cluster.mongodb.net/studyhive?retryWrites=true&w=majority`

---

### 3. Run the Apps

```bash
# Terminal 1 — Backend
cd backend
npm run dev
# → Server at http://localhost:5000

# Terminal 2 — Frontend
cd frontend
npm run dev
# → App at http://localhost:5173
```

---

### 4. Test the API

```bash
# Health check
curl http://localhost:5000/api/health

# Subscribe
curl -X POST http://localhost:5000/api/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'

# Subscriber count
curl http://localhost:5000/api/subscribe/count
```

---

## 🌐 Deployment

### Frontend → Vercel

1. Push the `frontend/` folder to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Set **Root Directory** to `frontend`
4. Add Environment Variables:
   - `VITE_WHATSAPP_LINK` = your WhatsApp invite link
   - `VITE_DRIVE_LINK` = your Google Drive folder link
   - `VITE_API_URL` = your Render backend URL (e.g. `https://studyhive-api.onrender.com`)
5. Click **Deploy**

---

### Backend → Render

1. Push the `backend/` folder to GitHub
2. Go to [render.com](https://render.com) → New Web Service → Connect repo
3. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
4. Add Environment Variables:
   - `PORT` = `5000`
   - `MONGODB_URI` = your MongoDB Atlas URI
   - `FRONTEND_URL` = your Vercel app URL (e.g. `https://studyhive.vercel.app`)
   - `NODE_ENV` = `production`
5. Click **Create Web Service**

---

### MongoDB → Atlas (Free Tier)

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free M0 cluster
3. Create a database user with a password
4. Whitelist `0.0.0.0/0` in Network Access (for Render)
5. Click **Connect** → **Drivers** → copy the connection string
6. Replace `<password>` with your user's password
7. Use this as `MONGODB_URI` in Render

---

## 🔗 Updating Your Links

Edit `frontend/.env` (local) or Vercel environment variables:

| Variable | Description |
|---|---|
| `VITE_WHATSAPP_LINK` | Your WhatsApp group invite link |
| `VITE_DRIVE_LINK` | Your Google Drive folder link |
| `VITE_API_URL` | Backend API base URL |

---

## 🎨 Customization

### Change brand name
Search and replace `StudyHive` across:
- `frontend/index.html` (title, meta tags)
- `frontend/src/components/Navbar.jsx`
- `frontend/src/components/Footer.jsx`

### Change colors
Edit `frontend/tailwind.config.js` and `frontend/src/index.css` CSS variables.

### Add/remove sections
Edit `frontend/src/App.jsx` — each section is a separate component.

---

## 📡 API Reference

### `GET /api/health`
Returns server status.

### `POST /api/subscribe`
Subscribe an email address.

**Body:**
```json
{ "email": "user@example.com" }
```

**Responses:**
- `201` — Successfully subscribed
- `400` — Invalid email
- `409` — Email already subscribed
- `429` — Rate limited (5 requests per 15 min per IP)
- `500` — Server error

### `GET /api/subscribe/count`
Returns total subscriber count.

---

## ✅ Features Checklist

- [x] Responsive design (mobile + desktop)
- [x] Dark / Light mode toggle (persisted in localStorage)
- [x] Smooth scroll navigation
- [x] Framer Motion animations
- [x] WhatsApp group join button
- [x] Google Drive access button
- [x] Email subscription form
- [x] Toast notifications (success + error)
- [x] SEO meta tags (Open Graph, Twitter Card)
- [x] Rate limiting (API protection)
- [x] MongoDB email storage with duplicate check
- [x] Environment variable configuration
- [x] Vercel + Render deployment ready

---

## 📄 License

MIT — free to use and modify.
