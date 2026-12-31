\# BriefReady



\### Turn vague project requests into clear, actionable project briefs.



BriefReady is an AI-powered project briefing assistant that transforms unstructured client requests into organized project requirements. It helps teams distinguish confirmed requirements from unclear statements, identify missing information, and prepare useful clarification questions before development begins.



\## Problem



Clients often describe software projects using incomplete, vague, or contradictory requirements. Development teams can misunderstand expectations, overlook important details, and waste time clarifying project scope.



\## Solution



BriefReady analyzes a client's project request and generates:



\- \*\*Project Summary\*\* — A concise overview of the requested project.

\- \*\*Confirmed Requirements\*\* — Requirements explicitly stated by the client.

\- \*\*Unclear Requirements\*\* — Ambiguous, incomplete, or contradictory statements.

\- \*\*Missing Information\*\* — Important project details that have not been provided.

\- \*\*Client Questions\*\* — Targeted questions to resolve uncertainties.

\- \*\*Suggested Deliverables\*\* — A checklist of potential project deliverables.



Users can edit the generated brief, manage checklist items, track completion, and export their results.



\## Features



\- AI-powered project request analysis using Adaption.

\- Structured requirement classification.

\- Identification of vague and contradictory statements.

\- Editable project summary and analysis sections.

\- Add and remove requirements and questions.

\- Interactive deliverables checklist.

\- Automatic checklist completion tracking.

\- Local workspace persistence.

\- Export briefs in TXT, Markdown and JSON formats.

\- Export deliverables checklist.

\- Input validation and API error handling.

\- Responsive web interface.



\## Technology Stack



\### Frontend

\- React

\- TypeScript

\- Vite

\- Lucide React

\- CSS



\### Backend

\- Python

\- FastAPI

\- Pydantic

\- Uvicorn

\- Python-dotenv



\### AI Integration

\- Adaption API

\- Configurable language model



\## Architecture



```text

&#x20;            USER

&#x20;              |

&#x20;              v

&#x20;      REACT + TYPESCRIPT

&#x20;       BriefReady UI

&#x20;              |

&#x20;              | HTTP POST

&#x20;              v

&#x20;         FASTAPI

&#x20;       /api/analyze

&#x20;              |

&#x20;              v

&#x20;      REQUEST VALIDATION

&#x20;              |

&#x20;              v

&#x20;        ADAPTION API

&#x20;              |

&#x20;              v

&#x20;      STRUCTURED AI OUTPUT

&#x20;              |

&#x20;              v

&#x20;      JSON VALIDATION

&#x20;              |

&#x20;              v

&#x20;      BRIEFREADY WORKSPACE

&#x20;              |

&#x20;      +-------+--------+

&#x20;      |       |        |

&#x20;      v       v        v

&#x20;     EDIT   CHECKLIST EXPORT

```



\## Project Structure



```text

BriefReady/

|

|-- backend/

|   |-- app/

|   |   |-- main.py

|   |-- tests/

|   |   |-- test\_api.py

|   |-- requirements.txt

|   |-- .venv/

|

|-- frontend/

|   |-- src/

|   |-- public/

|   |-- package.json

|

|-- docs/

|

|-- scripts/

|

|-- .env.example

|-- .gitignore

|-- README.md

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd BriefReady

```



\### 2. Configure the backend



Create and activate a Python virtual environment:



```bash

py -3.12 -m venv backend/.venv

backend/.venv/Scripts/activate

```



Install dependencies:



```bash

cd backend

pip install -r requirements.txt

```



Create a `.env` file in the project root using `.env.example` as a template.



Configure:



```env

ADAPTION\_API\_KEY=your\_api\_key

ADAPTION\_MODEL=qwen3.5-397b

```



Never commit your real `.env` file.



\### 3. Start the backend



From the project root:



```bash

backend/.venv/Scripts/activate

cd backend

python -m uvicorn app.main:app --reload

```



Backend:



`http://127.0.0.1:8000`



API documentation:



`http://127.0.0.1:8000/docs`



\### 4. Start the frontend



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Frontend:



`http://localhost:5173`



\## API



\### POST `/api/analyze`



Analyzes a client project request.



Example request:



```json

{

&#x20; "request\_text": "We need a website for our fitness studio with membership plans and class bookings."

}

```



The API returns a structured response containing:



\- project\_summary

\- confirmed\_requirements

\- unclear\_requirements

\- missing\_information

\- client\_questions

\- deliverables



\### GET `/health`



Checks backend health.



\## Testing



Run backend tests:



```bash

cd backend

python -m pytest tests/test\_api.py -v

```



The initial automated test suite covers:



\- Health endpoint

\- Root endpoint

\- Short input rejection

\- Long input rejection

\- Empty input rejection

\- Missing request field rejection



Manual testing also covers AI analysis, contradictory requirements, repeated requests, editing, checklist tracking, exports and browser refresh persistence.



\## Security and Reliability



\- API credentials are stored in environment variables.

\- Input length is validated using Pydantic.

\- AI output is parsed and checked before returning it.

\- Suggested deliverables are not treated as client-approved commitments.

\- Unclear requirements are kept separate from confirmed requirements.



\## Current Scope



BriefReady focuses on converting a single client request into an editable structured project brief.



Authentication, payment processing, project management integrations and multi-user collaboration are outside the current MVP scope.



\## Future Roadmap



\- More advanced requirement classification.

\- Improved contradiction detection.

\- Downloadable professional PDF briefs.

\- Project-specific templates.

\- Better validation and evaluation of AI-generated results.

\- Collaboration and team workspaces.

\- Deployment monitoring and performance improvements.



\## Team



\*\*Team BriefReady\*\*



\- Shrinivas Bari — Team Leader

\- Yogesh Dhebe — Team Member

\- Aaditya Yadhav — Team Member

\- Aditya Sumbe — Team Member



\## Project Status



MVP development and initial testing completed. Deployment, final documentation and submission preparation are in progress.



\---



Built for the BuildX Hackathon.



