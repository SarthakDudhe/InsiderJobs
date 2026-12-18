import React from 'react'
import { Link } from 'react-router-dom'
import BrandLogo from './BrandLogo'

const LandingFooter = () => <footer className='site-footer'><div className='ij-container site-footer-inner'>
  <Link className='site-brand' to='/'><BrandLogo /></Link>
  <p>© {new Date().getFullYear()} InsiderJobs</p>
  <div><Link to='/opportunities'>Opportunities</Link><Link to='/ai-recommender'>AI assistant</Link></div>
</div></footer>

export default LandingFooter
