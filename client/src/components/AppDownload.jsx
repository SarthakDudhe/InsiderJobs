import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Building2 } from 'lucide-react'
import { AppContext } from '../context/AppContext'

const AppDownload = () => {
  const { setShowRecruiterLogin } = useContext(AppContext)
  return <section className='site-ecosystem'>
    <div className='ij-container ecosystem-inner'>
      <div><p className='site-kicker'>For hiring teams</p><h2>Bring your hiring workflow together.</h2><p>Post roles, review applicants, and manage your listings in the recruiter workspace.</p></div>
      <button className='site-button-primary' onClick={() => setShowRecruiterLogin(true)}><Building2 size={17} /> Recruiter workspace</button>
      <Link className='ecosystem-link' to='/opportunities'>Explore opportunities <ArrowRight size={16} /></Link>
    </div>
  </section>
}

export default AppDownload
