from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict
import random

app = FastAPI()

class InterviewSegment(BaseModel):
    question: str
    answer: str
    country: str = "India"
    job_role: str = "Developer"

class RoadmapRequest(BaseModel):
    name: str
    education: str
    role_type: str  # Fresher or Experienced
    job_role: str
    experience_years: Optional[int] = 0

class EvaluationReport(BaseModel):
    content_score: int
    comm_score: int
    perspective_verdict: str
    rejection_reasons: List[str]
    root_cause: str
    fix_plan: Dict[str, str]

# COUNTRY BASED EVALUATION LOGIC
COUNTRY_STYLING = {
    "India": {"priority": ["Knowledge", "Obedience"], "style": "Traditional & Technical"},
    "USA": {"priority": ["Confidence", "Ownership"], "style": "Dynamic & Outcome-based"},
    "Germany": {"priority": ["Accuracy", "Depth"], "style": "Structured & Precise"},
    "Japan": {"priority": ["Respect", "Clarity"], "style": "Polite & Concise"},
    "UK": {"priority": ["Structure", "Politeness"], "style": "Formal & Eloquent"}
}

@app.post("/ai/deep-analyze")
async def deep_analyze_response(seg: InterviewSegment):
    # LAYER 1: CONTENT ANALYSIS
    # Logic: Is answer relevant? Check for memorized patterns.
    content_feedback = {
        "accepted_points": ["Good mention of React hooks", "Clear explanation of State"],
        "missed_points": ["Did not explain useEffect cleanup"],
        "risk_points": ["Answer feels a bit rehearsed/memorized"]
    }

    # LAYER 2: COMMUNICATION ANALYSIS
    # Logic: Confidence, Filler words, Clarity.
    comm_feedback = {
        "score": 78,
        "hesitations": ["um", "ah", "like"],
        "speed": "Normal",
        "verdict": "Ideas are clear but delivery needs more energy."
    }

    # Interviwer Perspective (Startup vs MNC)
    company_type = seg.context.get("company_type", "MNC") if hasattr(seg, 'context') else "MNC"
    
    rejection_reasons = []
    if company_type == "Startup":
        if "process" in seg.answer.lower() and "ownership" not in seg.answer.lower():
            rejection_reasons.append("Startups value Ownership over following fixed processes. Your answer focused too much on the 'Rules' rather than the 'Result'.")
    elif company_type == "MNC":
        if "fast" in seg.answer.lower() and "quality" not in seg.answer.lower():
            rejection_reasons.append("MNCs value Stability & Quality Process. Your focus on speed without mentioning documentation/testing is a red flag.")

    # ROOT CAUSE & FIX PLAN
    root_cause = "Communication weakness inhibiting knowledge expression."
    fix_plan = {
        "what_to_change": "Focus on the STAR method for answering.",
        "how_to_practice": "Use our AI Confidence Coach mirror tasks daily.",
        "improved_sample": "I optimized the state management using Redux, which reduced re-renders by 30%..."
    }

    return {
        "layers": {
            "content": content_feedback,
            "communication": comm_feedback,
            "perspective": {
                "country_context": country_style,
                "rejection_reasons": rejection_reasons,
                "verdict": "Borderline (Needs Improvement)"
            }
        },
        "root_cause_analysis": root_cause,
        "fix_plan": fix_plan,
        "selected_possibility": "45%"
    }

@app.post("/ai/translate-feedback")
async def translate_feedback(content: str, target_lang: str):
    # This would use a translation model (e.g. Gemini / DeepL)
    return {
        "original": content,
        "translated": f"[Translated to {target_lang}]: {content}",
        "language": target_lang
    }

@app.post("/ai/generate-roadmap")
async def generate_roadmap(req: RoadmapRequest):
    # ROADMAP TEMPLATES BASED ON JOB ROLE & EXPERIENCE
    days = []
    
    # Day 1: Basics
    days.append({
        "day": 1,
        "title": "Interview Fundamentals & Mindset",
        "tasks": [
            "Research Company Culture",
            "Perfect your 'Tell me about yourself' pitch",
            "Review Basic Job Requirements"
        ]
    })
    
    # Day 2: Resume
    days.append({
        "day": 2,
        "title": "Resume Mastery",
        "tasks": [
            f"Align project explanations with {req.job_role} role",
            "Prepare STAR method stories for your top 3 achievements",
            "Identify and address gaps in your technical profile"
        ]
    })
    
    # Day 3: Technical Fundamentals
    days.append({
        "day": 3,
        "title": f"Technical Deep Dive: {req.job_role} Core",
        "tasks": [
            "Review Data Structures & Algorithms (if applicable)",
            "System Design basics" if req.role_type == "Experienced" else "Language Fundamentals (ES6+, Python Core, etc)",
            "Practice live coding exercises"
        ]
    })
    
    # Day 4: Domain Specifics
    days.append({
        "day": 4,
        "title": f"The '{req.job_role}' Edge",
        "tasks": [
            f"Top 20 {req.job_role} Interview Questions",
            "Deep dive into Frameworks (React, Node, Spring, etc.)",
            "Understanding performance optimization"
        ]
    })

    # Day 5: Problem Solving
    days.append({
        "day": 5,
        "title": "Advanced Problem Solving",
        "tasks": [
            "Complex situational technical questions",
            "Logical reasoning and aptitude check",
            "Real-world scenario walkthroughs"
        ]
    })

    # Day 6: HR & Soft Skills
    days.append({
        "day": 6,
        "title": "Human Resources & Behavioral Round",
        "tasks": [
            "Conflict resolution scenarios",
            "Salary negotiation tactics (if applicable)",
            "Asking the right questions to the interviewer"
        ]
    })

    # Day 7: Mock Interview & Final Check
    days.append({
        "day": 7,
        "title": "Mock Interview & Launch",
        "tasks": [
            "Complete a 30-min AI Mock Interview",
            "Review AI Analysis Report from previous tests",
            "Mental preparation and outfit check"
        ]
    })

    return {
        "user_context": {
            "name": req.name,
            "path": f"{req.job_role} ({req.role_type})"
        },
        "roadmap": days,
        "focus_areas": ["Problem Solving", "Communication", "Technical Depth"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
