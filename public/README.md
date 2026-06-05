# 💪 Fitness Buddy — AI-Powered Health & Fitness Coach

> **IBM SkillsBuild Internship Project** | Problem Statement #13  
> Built with React · IBM Granite 13B Chat · watsonx.ai

---

## 📋 Table of Contents
- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [IBM Cloud Setup](#ibm-cloud-setup)
- [Running Locally](#running-locally)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Team](#team)

---

## 🎯 About the Project

Fitness Buddy is a conversational AI-powered health and fitness coach that helps users maintain a healthy lifestyle through:
- **On-demand fitness advice** tailored to individual needs
- **Personalized home workout recommendations**
- **Nutrition guidance and meal suggestions**
- **Daily motivation and habit-building tips**

Developed as part of the IBM SkillsBuild Internship program, this project uses **IBM Granite** (a foundation model) via **IBM watsonx.ai** to power intelligent, context-aware conversations.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 Home Workouts | Personalized routines for all fitness levels — no equipment needed |
| 🥗 Nutrition Tips | Simple, nutritious meal ideas and diet guidance |
| 💪 Motivation | Daily fitness inspiration and habit-building encouragement |
| 🧘 Flexibility | Stretching and recovery routines |
| ⚡ Quick Prompts | One-tap suggestions for common fitness questions |
| 📱 Responsive | Works on desktop, tablet, and mobile |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, CSS3 |
| AI Model | IBM Granite 13B Chat v2 |
| AI Platform | IBM watsonx.ai |
| Auth | IBM Cloud IAM |
| Deployment | GitHub Pages / Vercel / Netlify |

---

## 📁 Project Structure

```
fitness-buddy/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── App.js              # Main app component + IBM Granite integration
│   ├── App.css             # All styles
│   └── index.js            # React entry point
├── .env.example            # Template for environment variables
├── .gitignore              # Git ignore rules
├── package.json            # Project dependencies
└── README.md               # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16 or higher ([download](https://nodejs.org))
- npm v8+ (comes with Node.js)
- IBM Cloud account ([register free](https://cloud.ibm.com/registration))
- Git ([download](https://git-scm.com))

---

## ☁️ IBM Cloud Setup

Follow these steps **carefully** to get your IBM credentials:

### Step 1 — Create IBM Cloud Account
1. Go to [cloud.ibm.com/registration](https://cloud.ibm.com/registration)
2. Sign up for a **free Lite account** (no credit card required)
3. Verify your email and log in

### Step 2 — Get Your API Key
1. In IBM Cloud dashboard, click your profile icon (top right)
2. Select **"IBM Cloud API keys"**
3. Click **"Create an IBM Cloud API key"**
4. Name it `fitness-buddy-key` and click **Create**
5. **Copy and save the API key immediately** (it won't be shown again!)

### Step 3 — Create a watsonx.ai Project
1. Go to [dataplatform.cloud.ibm.com](https://dataplatform.cloud.ibm.com)
2. Click **"New project"** → **"Create an empty project"**
3. Name it `Fitness Buddy`
4. Click **Create**
5. Go to **Manage** tab → copy your **Project ID**

### Step 4 — Enable watsonx.ai
1. In your IBM Cloud dashboard, search for **"Watson Machine Learning"**
2. Select the **Lite plan** (free) and click **Create**
3. Associate it with your watsonx project:
   - In your watsonx project → **Manage** → **Services & integrations**
   - Click **"Associate service"** → select your Watson ML instance

---

## 💻 Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/fitness-buddy.git
cd fitness-buddy

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Now open .env and fill in your IBM credentials:
# REACT_APP_WATSONX_API_KEY=your_actual_api_key
# REACT_APP_WATSONX_PROJECT_ID=your_actual_project_id

# 4. Start the development server
npm start
# App opens at http://localhost:3000
```

---

## 📦 Deployment

### Option A — Vercel (Recommended, Free)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Add environment variables when prompted, or go to:
# vercel.com → your project → Settings → Environment Variables
```

### Option B — Netlify (Free)
```bash
# Build the project
npm run build

# Drag the /build folder to netlify.com/drop
# Then add env vars: Site Settings → Environment Variables
```

### Option C — GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build"
# "deploy": "gh-pages -d build"

# Also add "homepage": "https://YOUR_USERNAME.github.io/fitness-buddy"

npm run deploy
```

> ⚠️ **Important**: Always add your `.env` variables as **Environment Variables** in your hosting platform. Never commit the `.env` file!

---

## 📸 Screenshots

*Add screenshots of your running app here after testing!*

---

## 📄 License

This project is part of the IBM SkillsBuild Internship Program.

---

## 👤 Team

| Name | Role |
|---|---|
| [Your Name] | Developer |

*IBM SkillsBuild Internship · Problem Statement #13 · Fitness Buddy*
