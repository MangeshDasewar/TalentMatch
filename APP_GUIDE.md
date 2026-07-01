# TalentMatch AI - Resume Screening Application

A modern SaaS application for AI-powered resume screening and talent matching.

## Features

### 📋 Three-Step Workflow
1. **Step 1: Upload Resume** - Drag-and-drop resume upload (PDF/Word)
2. **Step 2: Enter Job Description** - Paste job requirements and qualifications
3. **Step 3: View Results** - Get detailed match analysis with skill breakdown

### 📊 Results Dashboard
- **Match Score Chart** - Visual circular progress indicator
- **Skills Analysis** - Matched, missing, and recommended skills with badges
- **Resume Summary** - AI-generated candidate assessment
- **Skills Breakdown Table** - Detailed skill-by-skill comparison with sorting

### 📁 Screening History
- View all past screenings
- Search by candidate name or job title
- Filter by match score (High/Medium/Low)
- View detailed results for any previous screening
- Delete old screenings

## Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React icons
- **Storage**: Browser localStorage (sessionStorage for active screening)

## Project Structure

```
app/
├── layout.tsx                 # Root layout with metadata
├── page.tsx                   # Redirect to screening
├── (dashboard)/
│   ├── layout.tsx            # Dashboard layout with sidebar
│   ├── screening/
│   │   └── [step]/page.tsx   # Screening workflow (steps 1-3)
│   └── history/
│       ├── page.tsx          # History list
│       └── [id]/page.tsx     # History detail view

components/
├── sidebar.tsx               # Navigation sidebar
├── header.tsx                # Header with step indicator
├── step-indicator.tsx        # Step progress indicator
├── resume-upload.tsx         # Step 1: File upload
├── job-description.tsx       # Step 2: Job description
├── results-dashboard.tsx     # Step 3: Results
├── match-score-chart.tsx     # Circular match score chart
├── skills-analysis.tsx       # Skills categorization
├── resume-summary.tsx        # Candidate summary
├── ranking-table.tsx         # Skills breakdown table
├── history-table.tsx         # Past screenings table
├── history-filters.tsx       # Search and filters
├── history-empty.tsx         # Empty state

lib/
├── screening.ts              # Mock AI screening logic
└── utils.ts                  # Utility functions

app/globals.css               # Design system with semantic tokens
```

## Design System

### Color Palette
- **Primary**: Teal/Green (`oklch(0.5 0.18 142)`) - Main brand color
- **Success**: Green (`oklch(0.65 0.18 130)`) - Matched skills, positive states
- **Warning**: Amber (`oklch(0.7 0.15 60)`) - Medium match, caution
- **Destructive**: Red (`oklch(0.6 0.25 30)`) - Missing skills, errors
- **Neutrals**: Off-white to dark gray gradient

### Typography
- **Font**: Geist (sans-serif) for all text
- **Line Height**: 1.6 (relaxed) for body text

## Usage

### Running Locally
```bash
pnpm install
pnpm dev
```

Navigate to `http://localhost:3000` - redirects to `/screening/1`

### Workflow
1. Upload a resume (PDF or Word document)
2. Paste a job description (required skills, responsibilities, etc.)
3. View instant AI-powered analysis
4. Save screening to history for future reference

### Data Storage
- **Active Session**: Data stored in `sessionStorage` during screening
- **History**: All completed screenings saved to `localStorage` 
- Last 50 screenings retained (automatically pruned)

## Mock Screening Logic

The `lib/screening.ts` contains mock AI analysis that:
- Extracts required skills from job description
- Matches against common tech skills
- Generates realistic match scores
- Creates contextual summary based on score
- Provides recommended skills

**Note**: In production, integrate with actual AI models (OpenAI, Claude, etc.)

## Components Highlights

### MatchScoreChart
- Responsive circular progress indicator
- Dynamic coloring based on score thresholds
- Shows match percentage and interpretation

### SkillsAnalysis
- Three-category badge layout
- Color-coded skill status
- Helpful descriptions for each category

### RankingTable
- Sortable by status or importance
- Inline icons for quick visual scanning
- Summary statistics footer

### HistoryFilters
- Real-time search filtering
- Score-based filtering with visual badges
- Results counter

## Responsive Design

- Mobile-first approach
- Sidebar collapses on small screens (implement as needed)
- Grid layouts adapt from 1 to 3 columns
- Touch-friendly button sizes

## Future Enhancements

- User authentication and accounts
- Resume parsing with PDF/DOCX libraries
- Real AI integration (GPT, Claude, Anthropic)
- Email notifications
- Team collaboration features
- Custom scoring algorithms
- Bulk resume screening
- Export to PDF/Excel
- Integration with ATS systems
