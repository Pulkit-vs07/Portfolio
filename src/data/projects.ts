import type { ProjectCaseStudy } from '../types/portfolio';

import dumeChatImg from '../assets/dume/dume-chat.png';
import dumeDocumentsImg from '../assets/dume/dume-documents.png';
import dumeSettingsImg from '../assets/dume/dume-settings-llm.png';

import aurafitDashboardImg from '../assets/aurafit/aurafit-dashboard.png';
import aurafitNutritionImg from '../assets/aurafit/aurafit-nutrition-overview.png';
import aurafitPlanImg from '../assets/aurafit/aurafit-fitness-plan.png';
import aurafitCoachImg from '../assets/aurafit/aurafit-ai-coach.png';
import aurafitWorkoutImg from '../assets/aurafit/aurafit-workout-session.png';

export const PROJECTS: ProjectCaseStudy[] = [
  {
    number: '01',
    id: 'dum-e',
    title: 'DUM-E',
    subtitle: 'Agentic RAG Document Intelligence Platform',
    category: 'FULL-STACK / DOCUMENT INTELLIGENCE',
    accentColor: 'ice',
    theme: 'dark',
    summary:
      'Multi-user document workspace to upload files, run hybrid semantic + keyword retrieval, and generate citation-grounded answers, summaries, quizzes, and reports.',
    problem:
      'Standard LLM chats hallucinate over large files. DUM-E grounds every response in hybrid Qdrant + BM25 retrieval with LangGraph orchestration and validated source citations.',
    repoUrl: 'https://github.com/Pulkit-vs07/DUM-E',
    stack: [
      'React',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'Qdrant',
      'LangGraph',
      'Ollama',
      'Gemini API',
    ],
    screens: [
      {
        id: 'chat',
        label: 'Document Chat',
        caption: 'Workspace chat with LangGraph workflows & live source context panel',
        src: dumeChatImg,
        alt: 'DUM-E document chat workspace showing workspace prompt actions and sources panel',
      },
      {
        id: 'documents',
        label: 'Documents & Chunks',
        caption: 'Multi-format ingestion (PDF, DOCX, TXT, CSV) with extracted chunk inspection',
        src: dumeDocumentsImg,
        alt: 'DUM-E documents view showing indexed DOCX file and extracted token chunks',
      },
      {
        id: 'settings',
        label: 'LLM Provider Layer',
        caption: 'Configurable switching between Google Gemini and local Ollama (Qwen 2.5 7B)',
        src: dumeSettingsImg,
        alt: 'DUM-E settings and profile view showing Gemini and Ollama provider configuration',
      },
    ],
    highlights: [
      {
        title: 'DOCUMENT INGESTION',
        description:
          'Parses PDF, DOCX, TXT, and CSV files (up to 25 MB) via PyMuPDF and python-docx.',
      },
      {
        title: 'HYBRID RETRIEVAL',
        description:
          'Merges 384-dim BGE-small Qdrant vectors and BM25Okapi using RRF + cross-encoder reranking.',
      },
      {
        title: 'LANGGRAPH WORKFLOWS',
        description:
          'Orchestrates 5 stateful agent flows: Q&A, summarization, comparison, quizzes, and reports.',
      },
      {
        title: 'VALIDATED CITATIONS',
        description:
          'Ties generated claims back to exact retrieved document chunks for verifiable answers.',
      },
      {
        title: 'PROVIDER ABSTRACTION',
        description:
          'Switches cleanly between Google Gemini and local Ollama (Qwen 2.5 7B) via config.',
      },
      {
        title: 'AUTH & PERSISTENCE',
        description:
          'PostgreSQL + SQLAlchemy + Alembic with Argon2 hashing, JWT, and rotating HttpOnly cookies.',
      },
    ],
    architecture: [
      {
        id: 'upload',
        label: 'DOCUMENT UPLOAD',
        tech: 'React + FastAPI',
        detail: 'Authenticated workspace upload supporting PDF, DOCX, TXT, and CSV up to 25 MB.',
      },
      {
        id: 'parsing',
        label: 'PARSING & CHUNKING',
        tech: 'PyMuPDF + python-docx',
        detail: 'Extracts structured text and splits documents into overlapping token chunks.',
      },
      {
        id: 'embedding',
        label: 'BGE EMBEDDINGS',
        tech: 'BAAI/bge-small-en-v1.5',
        detail: 'Computes 384-dimensional dense embeddings stored in persistent Qdrant collections.',
      },
      {
        id: 'retrieval',
        label: 'HYBRID RETRIEVAL',
        tech: 'Qdrant + BM25Okapi',
        detail: 'Runs semantic vector search and lexical keyword matching in parallel.',
      },
      {
        id: 'reranking',
        label: 'RRF + RERANKING',
        tech: 'MiniLM Cross-Encoder',
        detail: 'Fuses candidates via Reciprocal Rank Fusion and reranks top passages.',
      },
      {
        id: 'langgraph',
        label: 'LANGGRAPH AGENTS',
        tech: 'StateGraph (5 Flows)',
        detail: 'Routes intent across QA, summarization, comparison, quiz, and report workflows.',
      },
      {
        id: 'citations',
        label: 'CITED RESPONSE',
        tech: 'Gemini / Ollama + Validator',
        detail: 'Generates grounded responses with clickable source citations.',
      },
    ],
  },
  {
    number: '02',
    id: 'aurafit',
    title: 'AuraFIT',
    subtitle: 'AI-Assisted Fitness & Nutrition Platform',
    category: 'FULL-STACK / HEALTH & NUTRITION',
    accentColor: 'emerald',
    theme: 'light',
    summary:
      'Full-stack fitness and nutrition platform combining deterministic BMR/TDEE calculations with MongoDB-backed meal planning and Gemini food-swap assistance.',
    problem:
      'AI nutrition tools often invent unreliable calorie counts. AuraFIT computes BMR, TDEE, and macros deterministically and grounds Gemini food swaps strictly in MongoDB Atlas.',
    repoUrl: 'https://github.com/Pulkit-vs07/AuraFIT',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'MongoDB Atlas',
      'Gemini API',
      'JWT Auth',
    ],
    screens: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        caption: 'Daily wellness overview with BMR, TDEE, and macro target breakdown',
        src: aurafitDashboardImg,
        alt: 'AuraFIT dashboard displaying BMR 1722 kcal, TDEE 2368 kcal, and macro targets',
      },
      {
        id: 'nutrition',
        label: 'Nutrition Tracking',
        caption: 'Daily calories, protein, carbs, fat, fiber, and logged meals',
        src: aurafitNutritionImg,
        alt: 'AuraFIT nutrition overview showing daily macro cards and logged meals',
      },
      {
        id: 'plan',
        label: 'Fitness Plan',
        caption: 'Personalized strategy with nutrition and training protocols',
        src: aurafitPlanImg,
        alt: 'AuraFIT generated fitness plan showing strategy, nutrition, and training protocols',
      },
      {
        id: 'coach',
        label: 'AI Coach',
        caption: 'Goal-aware assistant using Gemini function calling for safe food swaps',
        src: aurafitCoachImg,
        alt: 'AuraFIT AI Coach interface with goal-aware prompt suggestions',
      },
      {
        id: 'workout',
        label: 'Workout Session',
        caption: 'Structured daily training session with sets, reps, and rest timers',
        src: aurafitWorkoutImg,
        alt: 'AuraFIT today workout session showing exercises, sets, reps, and completion state',
      },
    ],
    highlights: [
      {
        title: 'NUTRITION ENGINE',
        description:
          'Deterministic Mifflin-St Jeor BMR, TDEE, and macro targets within ±5% across 4 daily meals.',
      },
      {
        title: '7-COLLECTION ATLAS DB',
        description:
          'Async Motor + MongoDB Atlas schema for users, profiles, foods, exercises, plans, and logs.',
      },
      {
        title: 'GEMINI FUNCTION CALLING',
        description:
          'Enables conversational food swaps while keeping all nutritional numbers database-sourced.',
      },
      {
        title: 'API SECURITY',
        description:
          'Argon2 hashing, 15-min JWT access tokens, 7-day HttpOnly refresh cookies, and 10 req/min AI rate limit.',
      },
    ],
    architecture: [
      {
        id: 'profile',
        label: 'USER PROFILE',
        tech: 'React + Zustand + Pydantic',
        detail: 'Captures body metrics, activity level, dietary preferences, and goals.',
      },
      {
        id: 'bmr',
        label: 'BMR / TDEE ENGINE',
        tech: 'Mifflin-St Jeor Formula',
        detail: 'Deterministically calculates basal metabolic rate and daily calorie expenditure.',
      },
      {
        id: 'macros',
        label: 'MEAL PLAN GENERATOR',
        tech: 'FastAPI + MongoDB Atlas',
        detail: 'Allocates daily calories across 4 meals matching protein, carb, and fat targets.',
      },
      {
        id: 'swaps',
        label: 'GEMINI FOOD SWAPS',
        tech: 'Function Calling Tools',
        detail: 'Queries verified MongoDB food records to recommend macro-compatible alternatives.',
      },
      {
        id: 'tracking',
        label: 'DAILY LOGS & WORKOUTS',
        tech: 'TanStack Query + Motor',
        detail: 'Persists meal intake, workout progression, and body measurements.',
      },
    ],
  },
];
