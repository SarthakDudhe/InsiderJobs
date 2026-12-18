# Frontend architecture and design audit

## Applications

The client uses React, Vite, React Router, Tailwind CSS, Lucide, Framer Motion, Axios, and React Toastify. The separate admin app uses React, Vite, Tailwind, Lucide, Axios, and Recharts. No dependencies were added.

## Client routes

| Route | Experience | Main components |
| --- | --- | --- |
| `/` | Product overview | Navbar, Hero, Features, recruiter CTA, Footer |
| `/opportunities` | Search, category and location filters, pagination, saved roles | JobListing, JobCard, JobQuickViewDrawer |
| `/apply-job/:id` | Role details, application, resume analysis, tailoring, reporting | ApplyJob, SkillPlan |
| `/applications` | Candidate profile, resume, professional links, application tracking | Application |
| `/ai-recommender` | Resume-based recommendations and keyword refinement | AIJobRecommender |
| `/dashboard` | Recruiter workspace | Dashboard |
| `/dashboard/manage-jobs` | Posting visibility and applicant counts | ManageJobs |
| `/dashboard/add-job` | Job posting form | AddJob |
| `/dashboard/view-applications` | Applicant review and status updates | ViewApplications |

Candidate and recruiter login dialogs are opened from the navigation. AppContext supplies account state, search state, job results, application data, and existing API actions. The recruiter child routes remain conditional on the existing company session state.

## Data integrations

The UI uses the configured backend for job search and details, candidate profiles and applications, resume uploads, professional links, recommendations, role-specific resume analysis and tailoring, job reports, recruiter postings, applicant review, and verification reminders. The admin console uses its dashboard bundle and moderation actions. Existing API contracts and role state remain in place.

Saved roles and learning checklist progress are stored on the current device. The checklist uses missing skills returned by the existing role analysis. There is no server-side learning progress or course catalog integration.

## Design decisions

The design system uses navy text, a neutral canvas, restrained blue accents, compact controls, and modest borders. Shared navigation supports a mobile menu. Discovery presents actual listing data and provides device-local bookmarks. Resume alignment is displayed only after analysis. The landing page uses current listings when available and links to actual product workflows.

The admin app shares the same visual tokens through its own stylesheet because it is a separate deployment.

## UI data contracts

| Experience | Existing data endpoints |
| --- | --- |
| Discovery | `GET /api/jobs`, `GET /api/jobs/:id` |
| Candidate workspace | `GET /api/users/user`, `GET /api/users/applications`, `POST /api/users/update-resume`, `POST /api/users/update-links`, `POST /api/users/apply` |
| Resume intelligence | `GET /api/users/ai-recommender`, `POST /api/users/ats-audit/:id`, `POST /api/users/ats-tailor/:id` |
| Role reporting | `POST /api/jobs/:id/report` |
| Recruiter workspace | `GET /api/company/company`, `GET /api/company/list-jobs`, `POST /api/company/post-job`, `POST /api/company/change-visibility`, `GET /api/company/applicants`, `POST /api/company/change-status` |
| Admin console | `GET /api/admin/dashboard-bundle` and existing moderation actions |

The UI consumes job identifiers, titles, company details, location, level, category, description, and salary when supplied. Candidate views use profile fields, resume and link information, and application status. Resume analysis uses the returned match score, missing skills, and tailoring suggestions. Recruiter views use posting visibility and applicant information.
