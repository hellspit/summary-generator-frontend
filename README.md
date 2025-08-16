# AI Meeting Notes Summarizer

A full-stack application that uses AI to summarize meeting notes and transcripts based on custom instructions, with the ability to edit and share summaries via email.

## Features

- **Text Input**: Paste meeting transcripts or notes directly
- **File Upload**: Drag and drop or select text files (.txt)
- **Custom Instructions**: Specify how you want the summary formatted (e.g., "bullet points for executives", "action items only")
- **AI-Powered Summarization**: Uses Groq API (with OpenAI fallback) for intelligent summarization
- **Editable Summaries**: Edit generated summaries before sharing
- **Email Sharing**: Share summaries with multiple recipients via email
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management

### Backend
- **FastAPI** - Python web framework
- **Groq API** - Primary AI service (Llama 3.5)
- **OpenAI API** - Fallback AI service
- **SMTP** - Email functionality
- **CORS** - Cross-origin resource sharing enabled

## Prerequisites

- Node.js 18+ and npm
- Python 3.8+
- Groq API key (or OpenAI API key as fallback)
- SMTP credentials for email functionality

## Setup Instructions

### 1. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file with your API keys
echo "GROQ_API_KEY=your_groq_api_key_here" > .env
echo "OPENAI_API_KEY=your_openai_api_key_here" >> .env
echo "SMTP_HOST=smtp.gmail.com" >> .env
echo "SMTP_PORT=587" >> .env
echo "SMTP_USER=your_email@gmail.com" >> .env
echo "SMTP_PASSWORD=your_app_password" >> .env

# Run the backend server
python main.py
```

The backend will run on `http://localhost:8000`

### 2. Frontend Setup

```bash
cd summary

# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

### 3. Environment Variables

Create a `.env.local` file in the `summary` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Usage

1. **Input Content**: Either paste text directly or upload a .txt file
2. **Add Instructions**: Specify how you want the summary formatted
3. **Generate Summary**: Click "Generate Summary" to create an AI-powered summary
4. **Edit**: Use the "Edit" button to modify the generated summary
5. **Share**: Click "Share" to send the summary via email

## API Endpoints

- `POST /api/summarize` - Generate summary from text and instructions
- `POST /api/summarize-upload` - Generate summary from uploaded file
- `POST /api/share` - Share summary via email
- `GET /api/health` - Health check endpoint

## Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy to Vercel or your preferred hosting service
```

### Backend (Railway, Render, or similar)
```bash
# Update CORS origins in main.py
# Set environment variables on your hosting platform
# Deploy the Python application
```

## Project Structure

```
summary/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── FileUpload.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── globals.css
├── package.json
└── README.md

backend/
├── main.py
├── requirements.txt
└── .env
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
