

# Dmless — Recruiter-First Hiring Platform

## Overview
A SaaS platform where recruiters create MCQ-based knockout screening tests, share hiring links with candidates, and only review resumes from candidates who pass.

## Design System
- **Theme:** White + dark navy blue, with red/pink CTA accent buttons
- **Style:** Clean, corporate, trustworthy (inspired by HireVue)
- **Animations:** Subtle fade-ins, smooth hover effects, light gradient backgrounds
- **Typography:** Modern sans-serif, clear hierarchy

## Backend (Supabase via Lovable Cloud)
- **Auth:** Email/password for recruiters only (no email verification)
- **Database:** Tables for recruiters (profiles), jobs (with MCQs stored as JSON), and candidates
- **Storage:** Bucket for resume PDF uploads
- **RLS:** Recruiters can only see their own jobs/candidates; candidates submit via public access

---

## Pages & Features

### 1. Landing Page (/)
- "Dmless" logo text in navbar with Login button
- Hero: "Hire smarter. No DMs." headline with subheading
- Two CTAs: "Get Started" (primary) and "Learn More"
- Animated gradient background, clean corporate layout

### 2. Role Selection (/login)
- "Continue as" heading with Recruiter and Candidate cards
- Recruiter card → navigates to recruiter login
- Candidate card → shows info message about applying via hiring links

### 3. Recruiter Auth (/login/recruiter)
- Split layout: left side with Dmless branding, right side with login/signup form
- Email + password authentication
- Redirects to dashboard on success

### 4. Recruiter Dashboard (/dashboard)
- Protected route (requires auth)
- Three stat cards: Total Applied, Knocked Out, Shortlisted
- "Create Hiring Link" button
- List of recruiter's jobs with applicant counts and "View Candidates" links

### 5. Create Job (/create-job)
- Form: Job Role, Job Description, Number of MCQs
- Dynamic MCQ form generation based on the count entered
- Each MCQ: question text, 4 options (A–D), correct answer selector
- Saves to database and generates a shareable public link `/apply/[jobId]`

### 6. Candidate Application (/apply/:jobId)
- Public page, no login required
- Candidate enters Name and Email
- MCQs shown one at a time (Typeform-style progression)
- **Knockout logic:** wrong answer = immediate elimination, test stops
- All correct = shortlisted, can upload resume (PDF)
- Results saved to database

### 7. Candidate View (/dashboard/candidates/:jobId)
- Table of candidates for a specific job
- Shows: Name, Email, Status (Knocked Out / Shortlisted)
- Resume download link for shortlisted candidates only
- Dashboard stats update in real-time

