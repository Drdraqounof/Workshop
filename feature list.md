# Capstone Feature List

**Due:** Jan 23, 2026

**Submission:** Please submit in Beacon for Rob to approve.  
**Prepared by:** Jose Exemplar

---

## 1. Core User Actions
- Submit a workshop inquiry
- Review and update inquiry status
- Export workshop participation report
- Respond to workshop inquiries
- Summarize workshop feedback

## 2. Primary User
- Workshop coordinator (can review, respond to, and manage workshop inquiries)

## 3. The Core Workflow (Start → End)
1. User submits a workshop inquiry
2. System stores the inquiry
3. Coordinator reviews the inquiry
4. Coordinator responds to the inquiry
5. Inquiry is marked as closed

## 4. Data Created or Updated by Each Feature
- **Submit a workshop inquiry**
  - Creates: inquiry record
- **Review and update inquiry status**
  - Updates: status field on inquiry
  - Reads: inquiry details
- **Export workshop participation report**
  - Reads: all inquiries and participation data
- **Respond to workshop inquiries**
  - Updates: response field on inquiry
- **Summarize workshop feedback (AI-powered)**
  - Reads: feedback data
  - Creates: summary record

## 5. One AI-Powered Assist (Clearly Bounded)
- AI summarizes long-form workshop feedback for quick review by the coordinator

## 6. What Is Explicitly Out of Scope
- Payments
- Real-time chat
- Multiple user roles (only coordinator role supported)
- Mobile app
- Third-party integrations (e.g., social media, calendar)

## 7. Success Criteria Per Feature
- Workshop inquiry can be submitted and viewed by coordinator
- Status changes persist in the database
- Coordinator can export participation report as CSV
- AI-generated feedback summary is editable before saving
- Coordinator responses are stored and visible to users

## 8. Pre-Requisites
- Access to workshop inquiry data (sample or production)
- Access to participation and feedback data
- Brand assets (logo, color palette, etc.)
- Coordinator contact for workflow validation

---

## Tech Stack
- **Frontend:** Next.js, React, Tailwind CSS
- **Backend:** (To be determined, e.g., Node.js/Express or serverless functions)
- **AI Integration:** OpenAI API for feedback summarization
- **Database:** (To be determined, e.g., PostgreSQL, MongoDB, or Supabase)

---

## Notes
- This feature list is focused on a single workflow for a workshop coordinator.
- All features are designed to be manageable within the project scope.
