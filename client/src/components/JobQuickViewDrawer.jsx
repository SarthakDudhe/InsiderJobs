import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'

const JobQuickViewDrawer = ({ job, onClose }) => {
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  const dialogRef = useRef(null)
  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    return () => { if (dialog.open) dialog.close() }
  }, [])
  return <dialog ref={dialogRef} className='job-dialog' onCancel={e => { e.preventDefault(); closeRef.current() }} onClick={e => { if (e.target === e.currentTarget) closeRef.current() }}>
    <div className='job-dialog-inner'>
      <div className='job-dialog-top'><span>Role overview</span><button aria-label='Close role overview' onClick={onClose}><X size={20} /></button></div>
      <p className='section-kicker'>{job.companyId?.name || 'Company'}</p>
      <h2>{job.title}</h2>
      <dl className='dialog-facts'>{[['Location', job.location], ['Level', job.level], ['Category', job.category]].filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <h3>About the role</h3>
      <div className='job-description' dangerouslySetInnerHTML={{ __html: job.description || '' }} />
      <Link to={'/apply-job/' + job._id} className='site-button-primary' onClick={onClose}>View full details <ArrowRight size={16} /></Link>
    </div>
  </dialog>
}
export default JobQuickViewDrawer
