# 🍔 CHEZUP — Premium Restaurant Website

**Lahore's boldest fast food — Taste the Heat.**

A full-stack restaurant website with a dark luxury 3D animated frontend and a Node.js + Express backend.

---

## 📁 Project Structure

```
chezup/
├── index.html          ← Main frontend page
├── style.css           ← Dark luxury glassmorphism styles
├── script.js           ← Animations, filters, form logic
├── server.js           ← Express backend entry point
├── package.json        ← Node dependencies
├── vercel.json         ← Vercel deployment config
├── .env.example        ← Environment variable template
├── .gitignore
├── routes/
│   ├── contact.js      ← POST /api/contact
│   └── auth.js         ← POST /api/auth/login, GET /api/auth/me
└── assets/
    └── images/         ← Add your food images here
```

---

## ⚡ Quick Start (Local)

### 1. Prerequisites
- [Node.js 18+](https://nodejs.org/) installed
- A terminal (Command Prompt, PowerShell, or Terminal)

### 2. Install dependencies
```bash
cd chezup
npm install
```

### 3. Set up environment variables
```bash
# Windows
copy .env.example .env

# Mac / Linux
cp .env.example .env
```
Then open `.env` and update the values (especially `JWT_SECRET`).

### 4. Run the development server
```bash
npm run dev
```
Open your browser at → **http://localhost:3000**

### 5. Run in production
```bash
npm start
```

---

## 🌐 Deploy to Vercel (Recommended — Free)

1. **Create a Vercel account** at https://vercel.com
2. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```
3. **Login:**
   ```bash
   vercel login
   ```
4. **Deploy from the project folder:**
   ```bash
   vercel
   ```
5. **Set environment variables** in Vercel Dashboard → Project → Settings → Environment Variables:
   - `JWT_SECRET` → your secret key
   - `NODE_ENV` → `production`
   - `PORT` → `3000`

6. **Redeploy after setting env vars:**
   ```bash
   vercel --prod
   ```

---

## 🌐 Deploy to Netlify (Static Frontend Only)

If you only need the frontend (no backend):

1. Go to https://netlify.com → New Site from Git
2. Drag & drop the `chezup/` folder into Netlify
3. Done! The contact form will work in demo mode (no backend needed)

---

## 📤 Upload to GitHub

```bash
# 1. Initialize git (inside chezup folder)
git init

# 2. Add all files
git add .

# 3. First commit
git commit -m "🍔 Initial commit — Chezup restaurant website"

# 4. Create a new repo on GitHub (github.com → New Repository)
#    Then link it:
git remote add origin https://github.com/YOUR_USERNAME/chezup.git

# 5. Push
git push -u origin main
```

> ⚠️ Make sure `.env` is in `.gitignore` — **never push your secrets to GitHub!**

---

## 🔑 Admin Login (API)

Default credentials (change in `.env`):
- Email: `admin@chezup.pk`
- Password: `chezup_admin_2025`

**Login request:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@chezup.pk","password":"chezup_admin_2025"}'
```

---

## 🛠 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | HTML5, CSS3, Vanilla JavaScript   |
| Backend   | Node.js, Express.js               |
| Auth      | JSON Web Tokens (JWT), bcryptjs   |
| Security  | Helmet, CORS, Rate Limiting       |
| Fonts     | Bebas Neue, Syne, DM Sans (Google)|
| Deploy    | Vercel / Netlify                  |

---

## 📞 Contact & Support

- WhatsApp: +92 300 0000000
- Email: hello@chezup.pk
- Location: Main Blvd, Lahore, Pakistan

---

*Made with 🔥 in Lahore, Pakistan*
