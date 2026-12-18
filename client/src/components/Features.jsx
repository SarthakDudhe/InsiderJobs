import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BriefcaseBusiness, FileSearch, FileText, UsersRound } from 'lucide-react'

const capabilities = [
  { icon: BriefcaseBusiness, title: 'Discover opportunities', text: 'Search roles by title, category, and location. Review the details before applying.', to: '/opportunities', action: 'Browse roles' },
  { icon: FileText, title: 'Resume intelligence', text: 'Use your resume to generate recommendations and refine your search with skills and role keywords.', to: '/ai-recommender', action: 'Open AI assistant' },
  { icon: FileSearch, title: 'Understand your fit', text: 'Open a job to compare your resume with its requirements and review missing skills and tailoring suggestions.', to: '/opportunities', action: 'Explore role details' },
  { icon: UsersRound, title: 'Manage your applications', text: 'Keep your resume and professional links up to date while tracking your application status.', to: '/applications', action: 'Open career workspace' }
]

const Features = () => (
  <section className='site-capabilities'>
    <div className='ij-container'>
      <div className='site-section-heading'><p className='site-kicker'>Platform capabilities</p><h2>A clearer path from search to application.</h2><p>Tools for each stage of your career search, connected in one workspace.</p></div>
      <div className='capability-grid'>
        {capabilities.map(({ icon: Icon, title, text, to, action }) => (
          <article className='capability' key={title}>
            <span className='capability-icon'>{React.createElement(Icon, { size: 22 })}</span>
            <h3>{title}</h3><p>{text}</p><Link to={to}>{action} <ArrowRight size={15} /></Link>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Features
