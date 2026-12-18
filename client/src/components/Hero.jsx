import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, FileText, Layers3, Search, Sparkles } from 'lucide-react'
import { AppContext } from '../context/AppContext'

const Hero = () => {
  const { jobs, setShowUserLogin, userData } = useContext(AppContext)
  const featured = jobs.slice(0, 2)
  return (
    <section className='site-hero'>
      <div className='ij-container site-hero-grid'>
        <div>
          <p className='site-eyebrow'><span /> AI-powered career workspace</p>
          <h1>Your next opportunity starts with better intelligence.</h1>
          <p className='site-hero-description'>Discover relevant roles, understand your resume’s fit, and manage your career search in one focused workspace.</p>
          <div className='site-actions'>
            <Link className='site-button-primary' to='/opportunities'>Explore opportunities <ArrowRight size={17} /></Link>
            {userData ? <Link className='site-button-secondary' to='/applications'>Career workspace <ArrowUpRight size={16} /></Link> :
              <button className='site-button-secondary' onClick={() => setShowUserLogin(true)}>Get started</button>}
          </div>
        </div>
        <div className='product-preview'>
          <div className='preview-header'><div className='preview-app-icon'><Layers3 size={19} /></div><div><strong>Career workspace</strong><small>Opportunity discovery</small></div></div>
          <div className='preview-body'>
            <div className='preview-label'><span>Latest opportunities</span><Link to='/opportunities'>View all <ArrowUpRight size={13} /></Link></div>
            {featured.length ? featured.map(job => (
              <Link to={'/apply-job/' + job._id} className='preview-job' key={job._id}>
                <span className='preview-job-icon'><BriefcaseBusiness size={18} /></span>
                <span><strong>{job.title}</strong><small>{job.companyId?.name || 'Company'} · {job.location}</small></span>
                <ArrowUpRight size={15} />
              </Link>
            )) : <div className='preview-empty'>Explore current listings to see roles here.</div>}
            <Link className='preview-tool' to='/ai-recommender'><Sparkles size={18} /><span><strong>Resume recommendations</strong><small>Discover roles using your resume</small></span><ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
