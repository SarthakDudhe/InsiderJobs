import React, { useContext } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { AlertCircle, BriefcaseBusiness, ClipboardList, FilePlus2, LogOut, UsersRound } from 'lucide-react'
import BrandLogo from '../components/BrandLogo'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const links = [
  { to: '/dashboard/manage-jobs', label: 'Job postings', icon: ClipboardList },
  { to: '/dashboard/add-job', label: 'Post a job', icon: FilePlus2 },
  { to: '/dashboard/view-applications', label: 'Applicants', icon: UsersRound }
]

const Dashboard = () => {
  const navigate = useNavigate()
  const { companyData, setcompanyData, setCompanyToken, companyToken, backendUrl } = useContext(AppContext)
  const logout = () => {
    setCompanyToken(null)
    localStorage.removeItem('companyToken')
    setcompanyData(null)
    navigate('/')
  }
  const resend = async () => {
    try {
      const { data } = await axios.post(backendUrl + '/api/company/resend-verification', {}, { headers: { token: companyToken } })
      if (data.success) toast.success(data.message)
      else toast.error(data.message)
    } catch (error) { toast.error(error.message) }
  }
  return <div className='recruiter-shell'>
    <header className='recruiter-header'>
      <Link className='site-brand' to='/'><BrandLogo /></Link>
      <span className='recruiter-label'><BriefcaseBusiness size={16} /> Recruiter workspace</span>
      {companyData && <div className='recruiter-account'><span>{companyData.name}</span><button onClick={logout} aria-label='Log out'><LogOut size={18} /></button></div>}
    </header>
    <div className='recruiter-layout'>
      <aside className='recruiter-sidebar'><p>Workspace</p><nav aria-label='Recruiter navigation'>
        {links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'active' : ''}>{React.createElement(Icon, { size: 18 })}{label}</NavLink>)}
      </nav></aside>
      <main className='recruiter-main'>
        {companyData && !companyData.isEmailVerified && <div className='workspace-notice'><AlertCircle size={19} /><div><strong>Verify your work email</strong><p>Verify your email before posting active roles.</p></div><button className='site-button-secondary' onClick={resend}>Resend link</button></div>}
        {companyData?.isEmailVerified && !companyData.isVerified && <div className='workspace-notice'><AlertCircle size={19} /><div><strong>Workspace under review</strong><p>Your company profile is awaiting approval.</p></div></div>}
        <Outlet />
      </main>
    </div>
  </div>
}
export default Dashboard
