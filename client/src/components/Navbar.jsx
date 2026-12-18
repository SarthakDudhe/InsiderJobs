import React, { useContext, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ArrowUpRight, BriefcaseBusiness, ChevronDown, LogOut, Menu, Sparkles, UserRound, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'

const Navbar = () => {
  const { setShowRecruiterLogin, setShowUserLogin, userData, setUserData, setUserToken } = useContext(AppContext)
  const navigate = useNavigate()
  const headerRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const close = () => { setMenuOpen(false); setAccountOpen(false) }
  useEffect(() => {
    const onPointer = event => {
      if (!headerRef.current?.contains(event.target)) { setMenuOpen(false); setAccountOpen(false) }
    }
    const onKey = event => {
      if (event.key === 'Escape') { setMenuOpen(false); setAccountOpen(false) }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [])
  const logout = () => {
    setUserData(null)
    setUserToken(null)
    localStorage.removeItem('userToken')
    close()
    navigate('/')
    toast.success('Logged out successfully')
  }
  const links = [
    { to: '/', label: 'Home' },
    { to: '/opportunities', label: 'Opportunities' },
    ...(userData ? [{ to: '/applications', label: 'Career workspace' }] : []),
    { to: '/ai-recommender', label: 'AI assistant' }
  ]
  return (
    <header ref={headerRef} className='site-header'>
      <div className='ij-container site-header-inner'>
        <Link to='/' className='site-brand' onClick={close}><BrandLogo /></Link>
        <nav className='site-desktop-nav' aria-label='Primary navigation'>
          {links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={close} className={({ isActive }) => isActive ? 'site-nav-active' : ''}>{link.label}</NavLink>)}
        </nav>
        <div className='site-header-actions'>
          {userData ? <div className='site-account'>
            <button className='site-account-button' onClick={() => setAccountOpen(!accountOpen)} aria-expanded={accountOpen}><UserRound size={17} /><span>{userData.name?.split(' ')[0] || 'Account'}</span><ChevronDown size={14} /></button>
            {accountOpen && <div className='site-menu'><Link to='/applications' onClick={close}><UserRound size={16} /> Career workspace</Link><button onClick={logout}><LogOut size={16} /> Log out</button></div>}
          </div> : <>
            <button className='site-recruiter-button' onClick={() => { close(); setShowRecruiterLogin(true) }}>For recruiters <ArrowUpRight size={14} /></button>
            <button className='site-button-primary site-login' onClick={() => { close(); setShowUserLogin(true) }}>Log in</button>
          </>}
          <button className='site-menu-toggle' aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => { setMenuOpen(!menuOpen); setAccountOpen(false) }}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav className='site-mobile-nav' aria-label='Mobile navigation'>
        {links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={close} className={({ isActive }) => isActive ? 'site-nav-active' : ''}>{link.label}</NavLink>)}
        {!userData && <button onClick={() => { close(); setShowRecruiterLogin(true) }}><BriefcaseBusiness size={16} /> For recruiters</button>}
      </nav>}
    </header>
  )
}

export default Navbar
