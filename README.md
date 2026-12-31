# BriefReady

**Turn vague project requests into clear, structured and actionable project briefs.**

BriefReady is an AI-powered project requirement analysis tool that transforms unstructured client requests into organized project briefs. It identifies confirmed requirements, unclear requirements, missing information, client questions and suggested deliverables.

The goal is to help development teams understand what a client actually needs before starting implementation.

## Project Links

| Resource | Link |
|---|---|
| Live Application | https://briefready-ve52.onrender.com |
| GitHub Repository | https://github.com/Shrinivasbari/BriefReady |
| Backend API | https://briefready-api-9ppe.onrender.com |
| API Documentation (Swagger) | https://briefready-api-9ppe.onrender.com/docs |
| Backend Health Check | https://briefready-api-9ppe.onrender.com/health |
| BuildX Submission Form | https://forms.gle/NdJy2MovRvF1x1t78 |

## Problem Statement

Clients often describe their project requirements through incomplete messages, informal conversations and vague descriptions.

These requests may contain missing information, unclear expectations and conflicting requirements. Development teams must spend additional time clarifying these details before beginning work.

This can lead to misunderstandings, incorrect estimates, scope changes and project delays.

## Our Solution

BriefReady uses an AI-powered analysis workflow to convert an unstructured project request into a structured project brief.

Users submit their project description, and the system analyzes it to identify:

1. Project summary
2. Confirmed requirements
3. Unclear requirements
4. Missing information
5. Questions to ask the client
6. Suggested deliverables

The generated brief can then be reviewed, edited, organized and exported.

## Features

### AI-Powered Requirement Analysis
- Converts natural-language project descriptions into structured briefs.
- Uses the Adaption API with the configured Qwen 3.5 397B model.
- Identifies explicitly confirmed requirements.
- Highlights ambiguous, incomplete and contradictory information.
- Identifies important missing project details.
- Generates relevant clarification questions.
- Suggests potential project deliverables.

### Interactive Brief Management
- Edit the generated project summary.
- Edit individual requirements and clarification questions.
- Add new items to analysis sections.
- Remove unnecessary items.
- Manage suggested deliverables.
- Mark deliverables as completed.
- Track deliverable completion progress.

### Data Management
- Automatically saves workspace information in browser local storage.
- Retains saved information across page refreshes in the same browser.
- Allows users to start a new project.
- Provides a reset option for the current workspace.

### Export and Sharing
- Export the project brief as a TXT file.
- Export structured Markdown.
- Export analysis data as JSON.
- Export a deliverables checklist.
- Copy the generated brief.

### User Experience
- Responsive interface for desktop and mobile devices.
- Input validation and error handling.
- Loading indicators during AI analysis.
- Organized sections for easier requirement review.
- Clean and consistent interface.

## How It Works

1. Open the BriefReady application.
2. Enter a project description in natural language.
3. Submit the description for AI analysis.
4. The backend validates the request.
5. The AI model analyzes the project description.
6. The backend processes and validates the structured response.
7. The frontend displays the generated project brief.
8. Review and edit the identified requirements.
9. Add or remove information where necessary.
10. Manage deliverables and track completion.
11. Export or copy the final project brief.

## Technical Architecture

BriefReady follows a frontend-backend architecture.

### Architecture Overview

```text
                 USER
                   |
                   v
          REACT FRONTEND
          TypeScript + Vite
                   |
                   v
          PROJECT DESCRIPTION
                   |
                   v
             FASTAPI
             BACKEND
                   |
                   v
          REQUEST VALIDATION
              Pydantic
                   |
                   v
             ADAPTION API
                   |
                   v
           QWEN 3.5 397B
             AI MODEL
                   |
                   v
          STRUCTURED ANALYSIS
                   |
                   v
          RESPONSE VALIDATION
                   |
                   v
           REACT FRONTEND
                   |
          ---------------------
          |        |          |
          v        v          v
       REVIEW    EDIT      EXPORT
          |
          v
     LOCAL STORAGE
```

### Frontend

The frontend provides the user interface and handles project input, analysis results, editing, workspace management and exports.

Technologies:
- React
- TypeScript
- Vite
- CSS
- Lucide React

### Backend

The backend handles incoming requests, validates user input, communicates with the AI service and returns structured analysis results.

Technologies:
- Python
- FastAPI
- Pydantic
- Python-dotenv
- Uvicorn

### AI Integration

The project uses:
- Adaption API
- Qwen 3.5 397B model

The AI instructions are designed to distinguish explicitly confirmed requirements from unclear or missing information and to generate relevant client clarification questions.

### Deployment

The application is deployed using Render.

- Frontend: Render
- Backend: Render
- AI processing: Adaption API
- Workspace persistence: Browser local storage

## Technology Stack

| Component | Technology |
|---|---|
| Frontend framework | React |
| Programming language | TypeScript |
| Frontend build tool | Vite |
| Styling | CSS |
| Icons | Lucide React |
| Backend framework | FastAPI |
| Backend language | Python |
| Data validation | Pydantic |
| AI service | Adaption API |
| AI model | Qwen 3.5 397B |
| Frontend hosting | Render |
| Backend hosting | Render |
| Version control | Git and GitHub |
| Testing | Pytest |

## Project Structure

```text
BriefReady/
|
|-- backend/
|   |-- app/
|   |   |-- main.py
|   |
|   |-- tests/
|   |   |-- test_api.py
|   |
|   |-- requirements.txt
|   |-- .venv/
|
|-- frontend/
|   |-- src/
|   |   |-- App.tsx
|   |   |-- index.css
|   |   |-- style.css
|   |   |-- workspace.css
|   |
|   |-- package.json
|   |-- vite.config.ts
|
|-- docs/
|   |-- BriefReady_Final_Product_Report.pdf
|
|-- scripts/
|
|-- .env
|-- .env.example
|-- .gitignore
|-- README.md
```

## Local Installation and Setup

### Prerequisites

Install the following:

- Python 3.12 or compatible version
- Node.js and npm
- Git
- A valid Adaption API key

### 1. Clone the Repository

```cmd
git clone https://github.com/Shrinivasbari/BriefReady.git
cd BriefReady
```

### 2. Configure the Backend

```cmd
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Configure the environment variables in the project root `.env` file:

```env
ADAPTION_API_KEY=your_adaption_api_key
ADAPTION_MODEL=qwen3.5-397b
```

Do not commit your actual API key to GitHub.

### 3. Start the Backend

From the `backend` directory:

```cmd
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 4. Configure the Frontend

Open another CMD window:

```cmd
cd /d K:\BriefReady\frontend
npm install
```

Create a `.env.local` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

### 5. Start the Frontend

```cmd
npm run dev
```

Open the local application:

```text
http://localhost:5173
```

### 6. Build for Production

```cmd
npm run build
```

The production build is generated in the frontend `dist` directory.

## API Documentation

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend service information |
| GET | `/health` | Health check |
| POST | `/api/analyze` | Analyze project requirements |

### Analyze Project Requirements

**Endpoint**

```text
POST /api/analyze
```

**Request body**

```json
{
  "request_text": "We need a website for our business with customer registration and online payments."
}
```

**Response structure**

```json
{
  "project_summary": "A structured project summary.",
  "confirmed_requirements": [],
  "unclear_requirements": [],
  "missing_information": [],
  "client_questions": [],
  "deliverables": []
}
```

The actual response contains the AI-generated analysis items.

### Input Validation

The API validates project descriptions before processing.

- Minimum length: 20 characters.
- Maximum length: 10,000 characters.
- Empty requests are rejected.
- Missing request fields are rejected.
- Invalid requests return appropriate validation errors.

## Testing and Verification

The backend includes automated tests using Pytest.

### Automated Tests

Run:

```cmd
cd /d K:\BriefReady\backend
python -m pytest tests\test_api.py -v
```

The implemented test suite covers:

1. Backend health endpoint.
2. Root endpoint.
3. Rejection of short requests.
4. Rejection of excessively long requests.
5. Rejection of empty requests.
6. Rejection of missing request fields.

**Recorded test result:** 6 tests passed.

### Manual Testing

The following workflows have been tested during development:

- Successful AI-powered project analysis.
- Editing generated project summaries.
- Adding and removing analysis items.
- Managing deliverables.
- Updating deliverable completion status.
- Exporting TXT, Markdown and JSON files.
- Exporting deliverables checklists.
- Copying the generated brief.
- Refreshing the application and checking persistence.
- Starting a new project.
- Resetting the workspace.
- Testing invalid input lengths.
- Testing contradictory project requirements.
- Repeated AI analysis attempts.
- Checking API health and Swagger documentation.

## Changes from the Original Proposal

The project maintains its original objective: converting vague project requests into structured briefs.

During implementation, the following practical adjustments were made:

- Implemented the frontend using custom CSS instead of the originally proposed Tailwind CSS.
- Integrated the Adaption API for AI-powered analysis.
- Added editable analysis sections and deliverable management.
- Added browser-based workspace persistence.
- Added multiple export formats.
- Deployed the frontend and backend separately using Render.
- Added automated backend validation tests.

These changes were made to complete the proposed workflow and improve usability without changing the core problem statement.

## Security and Current Limitations

The application uses environment variables for backend AI credentials. The API key should never be included in frontend code or committed to the public repository.

Current limitations:

- No user authentication or role-based access control.
- Workspace persistence is browser-local rather than shared cloud storage.
- No multi-user collaboration.
- No client approval or project sign-off workflow.
- No production-grade monitoring dashboard.
- AI-generated results should be reviewed before being treated as final project requirements.

## Future Roadmap

Potential future improvements include:

1. User authentication and secure project accounts.
2. Cloud-based project storage.
3. Multiple project workspaces.
4. Team collaboration and shared briefs.
5. Client review and approval workflows.
6. PDF export with improved formatting.
7. Project requirement version history.
8. Integration with project management platforms.
9. Advanced requirement conflict detection.
10. Monitoring, logging and performance improvements.

## Team

**Team Name:** BriefReady

| Name | Role |
|---|---|
| Shrinivas Bari | Team Leader |
| Yogesh Dhebe | Team Member |
| Aaditya Yadhav | Team Member |
| Aditya Sumbe | Team Member |

## Project Information

**Project:** BriefReady

**Problem Statement:** One Line PS — Build a system that turns vague project requests into clear briefs, highlighting confirmed requirements, missing details, and client questions.

**Repository:** https://github.com/Shrinivasbari/BriefReady

**Live Application:** https://briefready-ve52.onrender.com

**Backend:** https://briefready-api-9ppe.onrender.com

**API Documentation:** https://briefready-api-9ppe.onrender.com/docs

---

**BriefReady — From vague requests to clear project briefs.**