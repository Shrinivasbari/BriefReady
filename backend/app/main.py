
import json
import os
import re
from pathlib import Path
from typing import List

from adaption import Adaption
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# Load environment variables from the project root.
PROJECT_ROOT = Path(__file__).resolve().parents[2]
load_dotenv(PROJECT_ROOT / ".env")

MODEL = os.getenv("ADAPTION_MODEL", "qwen3.5-397b")


app = FastAPI(
    title="BriefReady API",
    description="AI-powered project brief generator",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", os.getenv("FRONTEND_URL", "http://localhost:5173")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeRequest(BaseModel):
    request_text: str = Field(min_length=20, max_length=10000)


class AnalyzeResponse(BaseModel):
    project_summary: str
    confirmed_requirements: List[str]
    unclear_requirements: List[str]
    missing_information: List[str]
    client_questions: List[str]
    deliverables: List[str]


SYSTEM_INSTRUCTIONS = """
You are BriefReady, an expert business analyst and project requirements analyst.

Your job is to transform vague client project requests into structured,
accurate and useful project briefs.

IMPORTANT CLASSIFICATION RULES:

1. CONFIRMED REQUIREMENTS:
Only include requirements explicitly stated by the client.
Do not assume, invent or add features.
A requirement is not confirmed merely because it sounds reasonable.

2. UNCLEAR REQUIREMENTS:
Identify vague, ambiguous, contradictory or incomplete statements.
Explain what makes each statement unclear.

3. MISSING INFORMATION:
Identify important project details that the client has not supplied.
Consider deadline, budget, target users, platform, scope, integrations,
security, performance and acceptance criteria where relevant.

4. CLIENT QUESTIONS:
Generate specific, useful questions that resolve the missing or unclear
information. Avoid asking questions that the client has already answered.

5. DELIVERABLES:
Suggest relevant deliverables based on the actual request.
Mark proposed deliverables as suggestions, not client-approved commitments.

6. PROJECT SUMMARY:
Summarize the client's request without inventing facts.

Return ONLY valid JSON. Do not use Markdown fences or additional commentary.

Use exactly this JSON structure:

{
  "project_summary": "A concise summary",
  "confirmed_requirements": ["Requirement explicitly stated by client"],
  "unclear_requirements": ["Unclear statement and why it is unclear"],
  "missing_information": ["Information that has not been provided"],
  "client_questions": ["Specific question for the client"],
  "deliverables": ["Suggested deliverable"]
}

All six fields are required.
All list fields must contain strings.
If a category has no findings, return an empty array.
"""


def extract_json(text: str) -> dict:
    """Extract and validate JSON returned by the model."""

    cleaned = text.strip()

    # Remove Markdown fences if the model adds them.
    cleaned = re.sub(
        r"^```(?:json)?\s*|\s*```$",
        "",
        cleaned,
        flags=re.IGNORECASE
    ).strip()

    try:
        result = json.loads(cleaned)
    except json.JSONDecodeError:
        start = cleaned.find("{")
        end = cleaned.rfind("}")

        if start == -1 or end == -1 or end <= start:
            raise ValueError("The AI did not return valid JSON.")

        result = json.loads(cleaned[start:end + 1])

    if not isinstance(result, dict):
        raise ValueError("The AI response must be a JSON object.")

    required_fields = [
        "project_summary",
        "confirmed_requirements",
        "unclear_requirements",
        "missing_information",
        "client_questions",
        "deliverables"
    ]

    for field in required_fields:
        if field not in result:
            raise ValueError(f"Missing response field: {field}")

    if not isinstance(result["project_summary"], str):
        raise ValueError("Invalid project summary.")

    for field in required_fields[1:]:
        if not isinstance(result[field], list):
            raise ValueError(f"Invalid list field: {field}")

        if not all(isinstance(item, str) for item in result[field]):
            raise ValueError(f"Invalid item in field: {field}")

    return result


def analyze_request(text: str) -> dict:
    """Analyze a client request using Adaption AI."""

    api_key = os.getenv("ADAPTION_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="Adaption API key is not configured."
        )

    try:
        client = Adaption(api_key=api_key)

        response = client.responses.create(
            model=MODEL,
            instructions=SYSTEM_INSTRUCTIONS,
            input=(
                "Analyze the following client project request.\n\n"
                "CLIENT REQUEST:\n"
                f"{text}"
            )
        )

        output = response.output_text

        if not output:
            raise ValueError("The AI returned an empty response.")

        result = extract_json(output)

        return result

    except HTTPException:
        raise

    except Exception as error:
        print("Adaption analysis error:", str(error))

        raise HTTPException(
            status_code=502,
            detail=(
                "AI analysis failed. Check your Adaption API key, "
                "model access, credits and network connection."
            )
        )


@app.get("/")
def home():
    return {
        "application": "BriefReady",
        "status": "running",
        "version": "2.0.0",
        "ai_provider": "Adaption",
        "model": MODEL
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/api/analyze", response_model=AnalyzeResponse)
def analyze(data: AnalyzeRequest):
    return analyze_request(data.request_text)
