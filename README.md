# ✨ BriefReady

### Clarity Before Development.

**An AI-powered project briefing platform that transforms vague, incomplete client requests into clear, structured and actionable project briefs.**

**Project:** BriefReady  
**Event:** BuildX Hackathon  
**Status:** MVP Development  
**Repository:** [GitHub – BriefReady](https://github.com/Shrinivasbari/BriefReady)

---

## 📌 1. Overview

BriefReady is an AI-powered project briefing platform designed to help developers, project managers and agencies understand client requirements before starting development.

Clients often describe their project ideas vaguely or leave important details unanswered. This can lead to misunderstandings, scope changes, delays and unnecessary development costs.

BriefReady addresses this problem by analysing client requests and organising the information into a structured project brief.

The platform identifies what is confirmed, what is unclear, what information is missing and what questions should be asked before development begins.

## 🎯 2. Problem Statement

**One Line PS:**

Build a system that turns vague project requests into clear briefs, highlighting confirmed requirements, missing details, and client questions.

Traditional project discussions often contain incomplete descriptions, ambiguous expectations and conflicting requirements.

Without proper clarification, development teams may make incorrect assumptions, resulting in wasted time and project rework.

BriefReady aims to solve this communication gap through AI-powered requirement analysis.

## 💡 3. Proposed Solution

BriefReady accepts a client's project description as natural language and uses an AI model to analyse the request.

It produces an organised briefing workspace containing:

| Section | Description |
|---|---|
| Project Summary | Overview of the requested project. |
| Confirmed Requirements | Requirements explicitly mentioned by the client. |
| Unclear Requirements | Ambiguous, vague or contradictory information. |
| Missing Information | Important details that have not been provided. |
| Client Questions | Questions that help clarify expectations. |
| Suggested Deliverables | Potential project outputs identified from the request. |

**Important:** Suggested deliverables are recommendations, not automatically approved client commitments.

## ⚙️ 4. Key Features

### AI-Powered Requirement Analysis
- Analyses natural-language project descriptions.
- Identifies explicitly stated requirements.
- Highlights ambiguous and contradictory information.
- Detects missing project details.
- Generates relevant clarification questions.
- Produces structured analysis using the Adaption AI API.

### Interactive Brief Workspace
- Edit the generated project summary.
- Add, modify and remove analysis items.
- Review the complete project brief.
- Organise suggested deliverables.
- Track deliverable completion.

### Productivity and Export
- Copy the generated project brief.
- Export the brief in TXT format.
- Export the brief in Markdown format.
- Export structured analysis in JSON format.
- Export the deliverables checklist.

### Workspace Management
- Save workspace progress locally using browser storage.
- Restore the previous workspace after refreshing.
- Start a new project.
- Reset the current workspace.

### Input Validation and Reliability
- Validate client request length.
- Handle invalid and incomplete inputs.
- Display API errors.
- Handle repeated analysis attempts.
- Separate confirmed information from unclear requirements.

## 🔄 5. Application Workflow

1. The user opens the BriefReady application.
2. The user enters a natural-language project description.
3. The frontend validates the input.
4. The request is sent to the FastAPI backend.
5. The backend sends the project description to the configured Adaption AI model.
6. The AI analyses the request using structured instructions.
7. The backend validates and processes the AI response.
8. The frontend displays the structured project brief.
9. The user can edit the results, manage deliverables and export the brief.

## 🏗️ 6. Technical Architecture

BriefReady follows a frontend-backend architecture with an external AI service.

### Architecture Overview

```text
             USER
               |
               v
       REACT + TYPESCRIPT
        Frontend Interface
               |
               v
          FASTAPI
        Backend API
               |
               v
       REQUEST VALIDATION
               |
               v
        ADAPTION AI API
               |
               v
        CONFIGURED LLM
               |
               v
      STRUCTURED AI OUTPUT
               |
               v
       BACKEND VALIDATION
               |
               v
       FRONTEND WORKSPACE
               |
               v
       EDIT / CHECK / EXPORT
```

### Architecture Components

**Frontend:** Provides the interface for entering project requests, reviewing AI analysis, editing results and managing deliverables.

**Backend:** Receives requests, validates input, communicates with the AI service and returns structured responses.

**AI Service:** Analyses project descriptions and identifies confirmed requirements, unclear information, missing details, client questions and suggested deliverables.

**Browser Storage:** Stores the user's workspace locally to support restoration after refreshing the application.

## 🛠️ 7. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| TypeScript | Type-safe frontend code |
| Vite | Frontend development and build tool |
| CSS | Interface styling and responsive layout |
| Lucide React | Interface icons |
| Python | Backend programming |
| FastAPI | Backend REST API |
| Pydantic | Request and response validation |
| Adaption AI API | AI-powered requirement analysis |
| Qwen 3.5 397B | Configured AI model |
| Python-dotenv | Environment variable management |
| Pytest | Automated backend testing |
| Git | Version control |
| GitHub | Source code repository |

## 📁 8. Project Structure

```text
BriefReady/
│
├── backend/
│   ├── app/
│   │   └── main.py
│   │
│   ├── tests/
│   │   └── test_api.py
│   │
│   ├── requirements.txt
│   └── .venv/
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── style.css
│   │   ├── workspace.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   └── vite.config.ts
│
├── docs/
│
├── scripts/
│
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 9. Installation and Setup

### Prerequisites

Install the following:

- Python 3.12
- Node.js and npm
- Git
- Adaption API credentials

### Step 1: Clone the Repository

```cmd
git clone https://github.com/Shrinivasbari/BriefReady.git
cd BriefReady
```

### Step 2: Backend Setup

Create and activate a virtual environment:

```cmd
py -3.12 -m venv backend\.venv
backend\.venv\Scripts\activate
```

Install backend dependencies:

```cmd
cd backend
pip install -r requirements.txt
```

### Step 3: Configure Environment Variables

Create a `.env` file in the project root.

Add your own API credentials locally:

```env
ADAPTION_API_KEY=your_adaption_api_key
ADAPTION_MODEL=qwen3.5-397b
```

**Security:** Never commit your `.env` file or expose your API key publicly.

### Step 4: Start the Backend

From the `backend` directory:

```cmd
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend address:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### Step 5: Frontend Setup

Open another terminal:

```cmd
cd frontend
npm install
npm run dev
```

Frontend address:

`http://localhost:5173`

### Step 6: Production Build

```cmd
npm run build
```

The production build is generated in the frontend `dist` directory.

## 🔌 10. API Documentation

The backend provides REST API endpoints for application health checks and AI-powered requirement analysis.

### Available Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API information |
| GET | `/health` | Health check |
| POST | `/api/analyze` | Analyse a project request |

### Analyse Request

**Endpoint:**

```http
POST /api/analyze
```

**Request Body:**

```json
{
  "request_text": "Build a website for a fitness studio where customers can view membership plans and book fitness classes."
}
```

**Response Structure:**

```json
{
  "project_summary": "A project summary...",
  "confirmed_requirements": [
    "Customers can view membership plans."
  ],
  "unclear_requirements": [
    "The exact booking process is not specified."
  ],
  "missing_information": [
    "Project budget",
    "Launch deadline"
  ],
  "client_questions": [
    "What payment gateway should be used?"
  ],
  "deliverables": [
    "Customer-facing website",
    "Membership management functionality"
  ]
}
```

*The example illustrates the response structure. Actual content depends on the submitted request and AI analysis.*

## 🧪 11. Testing and Validation

BriefReady has undergone automated backend testing and manual functional testing.

### Automated Backend Tests

**Test framework:** Pytest

Run the tests:

```cmd
cd backend
python -m pytest tests\test_api.py -v
```

**Recorded test results: 6 passed.**

| Test Case | Result |
|---|---|
| Health endpoint | Passed |
| Root endpoint | Passed |
| Short request rejection | Passed |
| Long request rejection | Passed |
| Empty request rejection | Passed |
| Missing request field rejection | Passed |

### Manual Functional Testing

The following workflows have been tested:

- AI analysis of a sample project request.
- Editing generated project summaries.
- Adding and removing analysis items.
- Editing deliverables.
- Deliverable completion tracking.
- TXT, Markdown and JSON exports.
- Workspace persistence after refresh.
- Starting a new project and resetting the workspace.
- Invalid input validation.
- Contradictory requirement identification.
- Repeated analysis attempts.

### Reliability Considerations

- Input length validation.
- Structured AI response validation.
- API error handling.
- Separation of confirmed and unclear requirements.
- Local workspace persistence.

## 🔐 12. Security Considerations

BriefReady follows basic security practices for its MVP architecture.

- API credentials are stored in environment variables.
- Sensitive environment files are excluded from Git.
- Backend request validation is performed using Pydantic.
- AI output is checked before being returned to the frontend.
- The application avoids treating suggested deliverables as confirmed commitments.

Further security improvements, including production-grade API protection, rate limiting and stronger data handling, are planned for future development.

## 📈 13. Roadmap and Future Development

### Current MVP

- AI-powered project request analysis.
- Structured requirement classification.
- Missing information identification.
- Client clarification questions.
- Editable project workspace.
- Deliverables checklist.
- Export functionality.
- Local workspace persistence.

### Future Development

- Downloadable PDF project briefs.
- Multiple project workspace management.
- Advanced requirement prioritisation.
- Improved contradiction detection.
- Customisable briefing templates.
- Secure cloud-based workspace storage.
- Team collaboration.
- Integration with project management platforms.
- Advanced AI evaluation and validation.

Future features will be developed based on user feedback and project requirements.

## 👥 14. Team Members

**Team Name: BriefReady**

| Name | Role |
|---|---|
| Shrinivas Bari | Team Leader |
| Yogesh Dhebe | Team Member |
| Aaditya Yadhav | Team Member |
| Aditya Sumbe | Team Member |

*Team responsibilities are based on the proposed project roles and should reflect actual contributions.*

## 🔄 15. Development Progress Against the Original Proposal

BriefReady is being developed in alignment with its original Round 1 proposal.

The central concept remains unchanged: transforming vague project requests into structured briefs with confirmed requirements, unclear requirements, missing information and client questions.

The MVP implementation focuses on completing the core workflow and making the results editable and useful.

Additional implementation details and any deviations from the original proposal will be documented in the final hackathon submission.

## 📌 16. Project Information

**Project Name:** BriefReady

**Tagline:** Clarity Before Development.

**Hackathon:** BuildX Hackathon

**Project Category:** AI-powered project briefing and requirement analysis

**Primary Goal:** Improve clarity between clients and development teams before development begins.

**Source Code:** [GitHub Repository](https://github.com/Shrinivasbari/BriefReady)

---

### BriefReady

**Clarity Before Development.**