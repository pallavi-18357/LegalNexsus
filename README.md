# LegalNexus Project

A Flask-based web application for legal information queries including case pendency, judges information, and live court streaming.

## Prerequisites

- Python 3.7 or higher
- pip (Python package installer)

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd legalnexus
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   
   On Windows:
   ```bash
   venv\Scripts\activate
   ```
   
   On macOS/Linux:
   ```bash
   source venv/bin/activate
   ```

4. **Install required dependencies:**
   ```bash
   pip install flask pandas numpy scikit-learn requests
   ```

   **Note:** If `requirements.txt` is empty, use the command above to install all necessary packages.

## Running the Application

### Quick Start (Windows)

1. **Navigate to the project directory:**
   ```bash
   cd d:\legalNexsus_Project
   ```

2. **Create and activate virtual environment:**
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install flask pandas numpy scikit-learn requests
   ```

4. **Run the Flask application:**
   ```bash
   python app.py
   ```

5. **Open your browser and visit:**
   ```
   http://localhost:5000
   ```
   or
   ```
   http://127.0.0.1:5000
   ```

### Quick Start (macOS/Linux)

1. **Navigate to the project directory:**
   ```bash
   cd path/to/legalnexus
   ```

2. **Create and activate virtual environment:**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install flask pandas numpy scikit-learn requests
   ```

4. **Run the Flask application:**
   ```bash
   python app.py
   ```

5. **Open your browser and visit:**
   ```
   http://localhost:5000
   ```

### What to Expect

Once the server is running, you'll see output like:
```
 * Serving Flask app 'app'
 * Debug mode: off
 * Running on http://127.0.0.1:5000
 * Running on http://192.168.1.x:5000
Press CTRL+C to quit
```

The chatbot will be fully functional and ready to answer queries about:
- Legal rights and constitutional information
- Case pendency details
- Judge appointments
- Legal services and aid
- Government schemes
- Court-related information

## Project Structure

```
legalnexus/
├── app.py                 # Main Flask application
├── modules/               # Application modules
│   ├── trainedModel.py    # ML model for query classification
│   ├── case_pendency.py   # Case pendency data retrieval
│   ├── judges_appointed.py # Judges information retrieval
│   ├── live_streaming.py  # Live streaming links
│   ├── court_code.py      # Court code mappings
│   └── doj_queries.csv    # Training data for ML model
├── templates/             # HTML templates
│   ├── index.html
│   └── index2.html
├── static/                # Static files (CSS, JS, images)
│   ├── css/
│   ├── js/
│   └── img/
└── requirements.txt       # Python dependencies
```

## Features

- **Query Classification**: Uses machine learning to classify user queries
- **Case Pendency**: Retrieves case pendency data from NJDG (National Judicial Data Grid)
- **Judges Information**: Fetches and displays information about appointed judges
- **Live Streaming**: Provides links to live court streaming

## Troubleshooting

1. **Port already in use:**
   - If port 5000 is already in use, you can modify `app.py` to use a different port:
     ```python
     app.run(debug=True, port=5001)
     ```

2. **Tabula-py installation issues:**
   - Ensure Java JDK is installed on your system
   - On Windows, you may need to set JAVA_HOME environment variable

3. **Module import errors:**
   - Ensure you're running the application from the project root directory
   - Verify all dependencies are installed correctly

## Development Mode

The application runs in debug mode by default, which enables:
- Automatic reloading on code changes
- Detailed error messages
- Debug console

**Note:** Debug mode should be disabled in production environments.

## 🚀 Deployment

This application can be deployed to various platforms. See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed instructions.

### Quick Deploy Options:

1. **Railway** (Recommended - Easiest)
   - Sign up at [railway.app](https://railway.app)
   - Connect GitHub repo
   - Auto-deploys!

2. **Render**
   - Sign up at [render.com](https://render.com)
   - Create Web Service from GitHub repo
   - Free tier available

3. **Heroku**
   - Use Heroku CLI
   - `heroku create` and `git push heroku main`

### Live Demo
Once deployed, add your live URL to your portfolio:
```html
<a href="https://your-deployed-url.com" target="_blank">
  LegalNexus - AI Legal Assistant
</a>
```

