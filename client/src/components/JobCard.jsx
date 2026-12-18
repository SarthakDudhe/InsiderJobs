import React from 'react'
import { ArrowRight, Bookmark, BriefcaseBusiness, MapPin, Signal } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const JobCard = ({ job, onQuickView, saved, onSave }) => {
  const navigate = useNavigate()
  return <article className='job-result'>
    <div className='job-result-head'>
      <div className='job-company-icon'>{job.companyId?.image ? <img src={job.companyId.image} alt='' /> : <BriefcaseBusiness size={21} />}</div>
      <div className='job-company-name'>{job.companyId?.name || 'Company'}</div>
      {onSave && <button className={'job-save ' + (saved ? 'is-saved' : '')} onClick={() => onSave(job)} aria-label={saved ? 'Remove saved job' : 'Save job'} aria-pressed={saved}><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} /></button>}
    </div>
    <h2>{job.title}</h2>
    <div className='job-metadata'>
      {job.location && <span><MapPin size={15} />{job.location}</span>}
      {job.level && <span><Signal size={15} />{job.level}</span>}
      {job.category && <span><BriefcaseBusiness size={15} />{job.category}</span>}
    </div>
    <div className='job-result-actions'>
      <button className='site-button-primary' onClick={() => navigate('/apply-job/' + job._id)}>View role <ArrowRight size={16} /></button>
      {onQuickView && <button className='site-button-secondary' onClick={() => onQuickView(job)}>Quick view</button>}
    </div>
  </article>
}

export default JobCard
