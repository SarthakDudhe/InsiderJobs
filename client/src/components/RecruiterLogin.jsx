import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Loader2, Upload } from 'lucide-react'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'
import { AuthDialog, AuthField } from './AuthDialog'

const LogoUpload = ({ image, setImage }) => {
  const [preview, setPreview] = useState('')
  useEffect(() => {
    if (!image) { setPreview(''); return }
    const url = URL.createObjectURL(image)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [image])
  return <label className='auth-logo-upload'>
    {preview ? <img src={preview} alt='Company logo preview' /> : <Upload size={22} />}
    <span>{image ? image.name : 'Choose company logo'}</span>
    <input type='file' accept='image/*' className='sr-only' onChange={event => setImage(event.target.files[0] || null)} />
  </label>
}

const RecruiterLogin = () => {
  const navigate = useNavigate()
  const { setShowRecruiterLogin, backendUrl, setcompanyData, setCompanyToken } = useContext(AppContext)
  const [signUp, setSignUp] = useState(false)
  const [logoStep, setLogoStep] = useState(false)
  const [name, setName] = useState('')
  const [recruiterName, setRecruiterName] = useState('')
  const [linkedin, setLinkedin] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [image, setImage] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const submit = async event => {
    event.preventDefault()
    if (submitting) return
    if (signUp && !logoStep) {
      if (!linkedin.includes('linkedin.com')) return toast.error('Please enter a valid LinkedIn profile URL.')
      const publicDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'aol.com', 'icloud.com']
      if (publicDomains.includes(email.split('@')[1]?.toLowerCase())) return toast.error('Use your corporate work email to register.')
      setLogoStep(true)
      return
    }
    setSubmitting(true)
    try {
      let response
      if (signUp) {
        const formData = new FormData()
        formData.append('name', name)
        formData.append('password', password)
        formData.append('email', email)
        if (image) formData.append('image', image)
        formData.append('recruiterName', recruiterName)
        formData.append('linkedin', linkedin)
        response = await axios.post(backendUrl + '/api/company/register', formData)
      } else {
        response = await axios.post(backendUrl + '/api/company/login', { email, password })
      }
      const { data } = response
      if (data.success) {
        setcompanyData(data.company)
        setCompanyToken(data.token)
        localStorage.setItem('companyToken', data.token)
        setShowRecruiterLogin(false)
        navigate('/dashboard')
      } else toast.error(data.message)
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally { setSubmitting(false) }
  }

  const switchMode = () => { setSignUp(!signUp); setLogoStep(false) }
  const fillDemo = () => { setEmail('slack@demo.com'); setPassword('slackpassword') }

  return <AuthDialog onClose={() => setShowRecruiterLogin(false)}>
    <h1 id='auth-dialog-title' className='auth-title'>{logoStep ? 'Company logo' : signUp ? 'Create a workspace' : 'Recruiter sign in'}</h1>
    <p className='auth-description'>{logoStep ? 'Add a logo for your company profile.' : signUp ? 'Enter your company and recruiter details to get started.' : 'Access your hiring workspace and manage your postings.'}</p>
    <form onSubmit={submit}>
      {logoStep ? <LogoUpload image={image} setImage={setImage} /> : <div className='auth-fields'>
        {signUp && <>
          <AuthField placeholder='Company name' type='text' value={name} onChange={setName} />
          <AuthField placeholder='Recruiter full name' type='text' value={recruiterName} onChange={setRecruiterName} />
          <AuthField placeholder='LinkedIn profile URL' type='text' value={linkedin} onChange={setLinkedin} />
        </>}
        <AuthField placeholder='Work email address' type='email' value={email} onChange={setEmail} />
        <AuthField placeholder='Password' type='password' value={password} onChange={setPassword} autoComplete={signUp ? 'new-password' : 'current-password'} />
      </div>}
      <button className='auth-submit' type='submit' disabled={submitting}>
        {submitting && <Loader2 size={17} className='animate-spin' />}{logoStep ? 'Create workspace' : signUp ? 'Continue' : 'Sign in'}
      </button>
    </form>
    {logoStep ? <p className='auth-switch'><button type='button' className='auth-link' onClick={() => setLogoStep(false)}>Back to details</button></p> :
      <p className='auth-switch'>{signUp ? 'Already have a workspace?' : 'New to InsiderJobs?'}{' '}
        <button type='button' className='auth-link' onClick={switchMode}>{signUp ? 'Sign in' : 'Create workspace'}</button>
      </p>}
    {!signUp && <p className='auth-demo'><button type='button' onClick={fillDemo}>Use demo credentials</button></p>}
  </AuthDialog>
}

export default RecruiterLogin
