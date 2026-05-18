# Deployment Guide for LegalNexus Chatbot

This guide will help you deploy your Flask application to various platforms.

---

## 🚀 Quick Deployment Options

### Option 1: Railway (Recommended - Easiest)
**Free tier available, easy setup**

1. **Sign up**: Go to [railway.app](https://railway.app) and sign up with GitHub

2. **Create New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `legalnexus` repository

3. **Configure**:
   - Railway auto-detects Python projects
   - It will automatically install dependencies from `requirements.txt`
   - Set environment variable if needed: `PORT` (usually auto-set)

4. **Deploy**:
   - Railway will automatically deploy
   - You'll get a URL like: `https://your-project-name.up.railway.app`

5. **Add to Portfolio**:
   ```html
   <a href="https://your-project-name.up.railway.app" target="_blank">
     LegalNexus - AI Legal Assistant Chatbot
   </a>
   ```

---

### Option 2: Render (Free Tier Available)

1. **Sign up**: Go to [render.com](https://render.com) and sign up

2. **Create New Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select your `legalnexus` repo

3. **Configure**:
   - **Name**: `legalnexus` (or any name)
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python app.py`
   - **Plan**: Free

4. **Deploy**:
   - Click "Create Web Service"
   - Render will build and deploy
   - URL: `https://legalnexus.onrender.com` (or your custom name)

5. **Note**: Free tier spins down after inactivity (takes ~30 seconds to wake up)

---

### Option 3: Heroku (Requires Credit Card for Free Tier)

1. **Install Heroku CLI**: [devcenter.heroku.com/articles/heroku-cli](https://devcenter.heroku.com/articles/heroku-cli)

2. **Login**:
   ```bash
   heroku login
   ```

3. **Create App**:
   ```bash
   heroku create legalnexus-chatbot
   ```

4. **Deploy**:
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push heroku main
   ```

5. **Open**:
   ```bash
   heroku open
   ```

---

### Option 4: PythonAnywhere (Free Tier)

1. **Sign up**: [www.pythonanywhere.com](https://www.pythonanywhere.com)

2. **Upload Files**:
   - Go to "Files" tab
   - Upload all project files

3. **Configure Web App**:
   - Go to "Web" tab
   - Click "Add a new web app"
   - Select Flask and Python 3.10
   - Set source code path: `/home/yourusername/legalnexus`
   - Set WSGI file: `/var/www/yourusername_pythonanywhere_com_wsgi.py`

4. **Update WSGI File**:
   ```python
   import sys
   path = '/home/yourusername/legalnexus'
   if path not in sys.path:
       sys.path.append(path)
   
   from app import app as application
   ```

5. **Reload Web App**: Click the green reload button

---

## 📝 Pre-Deployment Checklist

### ✅ Files to Commit to GitHub:

1. ✅ `app.py` (updated for production)
2. ✅ `requirements.txt`
3. ✅ `Procfile` (for Heroku/Railway)
4. ✅ `runtime.txt` (Python version)
5. ✅ `.gitignore`
6. ✅ All project files

### ✅ Important Notes:

1. **Java Requirement**: `tabula-py` requires Java. Some platforms may need:
   ```bash
   # Add to build script if needed
   apt-get update && apt-get install -y default-jre
   ```

2. **File Paths**: Make sure CSV file path is correct:
   ```python
   # In trainedModel.py, use relative path
   df = pd.read_csv("modules/doj_queries.csv")
   ```

3. **Port Configuration**: Updated `app.py` to use environment variable for port

---

## 🔧 Troubleshooting

### Issue: "Module not found"
**Solution**: Ensure all dependencies are in `requirements.txt`

### Issue: "Port already in use"
**Solution**: Use environment variable `PORT` (already configured)

### Issue: "CSV file not found"
**Solution**: Ensure CSV file is committed to GitHub

### Issue: "Java not found" (for tabula-py)
**Solution**: 
- Railway/Render: Usually auto-installed
- If not, add buildpack or use alternative PDF library

---

## 🌐 Adding to Your Portfolio

### HTML Example:

```html
<div class="project">
  <h3>LegalNexus - AI Legal Assistant</h3>
  <p>An intelligent chatbot that helps citizens find legal information, 
     check case status, file complaints, and access government schemes.</p>
  <p><strong>Tech Stack:</strong> Python, Flask, Machine Learning, NLP</p>
  <div class="project-links">
    <a href="https://your-deployed-url.com" target="_blank" class="btn">
      🌐 Live Demo
    </a>
    <a href="https://github.com/yourusername/legalnexus" target="_blank" class="btn">
      📂 GitHub
    </a>
  </div>
</div>
```

### Markdown Example (for GitHub README):

```markdown
## 🚀 Live Demo
[Visit LegalNexus Chatbot](https://your-deployed-url.com)

## 📂 Repository
[View on GitHub](https://github.com/yourusername/legalnexus)
```

---

## 🎯 Recommended: Railway.app

**Why Railway?**
- ✅ Free tier with generous limits
- ✅ Auto-deploys from GitHub
- ✅ No credit card required
- ✅ Easy setup
- ✅ Custom domains available
- ✅ Good for portfolio projects

**Steps:**
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. New Project → Deploy from GitHub
4. Select your repo
5. Done! Get your URL

---

## 📧 Need Help?

If you encounter issues:
1. Check platform logs
2. Verify all files are committed
3. Ensure `requirements.txt` is complete
4. Check Python version compatibility

Good luck with your deployment! 🎉

