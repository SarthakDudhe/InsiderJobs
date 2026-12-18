import React, { useContext, useState } from 'react'
import axios from 'axios'
import { Loader2 } from 'lucide-react'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'
import { AuthDialog, AuthField } from './AuthDialog'

const UserLogin = () => {
  const [signUp, setSignUp] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { setShowUserLogin, backendUrl, setUserData, setUserToken } = useContext(AppContext)

  const submit = async event => {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true)
    try {
      const { data } = signUp
        ? await axios.post(backendUrl + '/api/users/register', { name, email, password })
        : await axios.post(backendUrl + '/api/users/login', { email, password })
      if (data.success) {
        setUserData(data.user)
        setUserToken(data.token)
        localStorage.setItem('userToken', data.token)
        setShowUserLogin(false)
        toast.success(signUp ? `Account created. Welcome, ${data.user.name}.` : `Welcome back, ${data.user.name}.`)
      } else toast.error(data.message)
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally { setSubmitting(false) }
  }

  return <AuthDialog onClose={() => setShowUserLogin(false)}>
    <h1 id='auth-dialog-title' className='auth-title'>{signUp ? 'Create an account' : 'Welcome back'}</h1>
    <p className='auth-description'>{signUp ? 'Set up your candidate profile to apply and track opportunities.' : 'Sign in to your InsiderJobs career workspace.'}</p>
    <form onSubmit={submit}>
      <div className='auth-fields'>
        {signUp && <AuthField placeholder='Full name' type='text' value={name} onChange={setName} />}
        <AuthField placeholder='Email address' type='email' value={email} onChange={setEmail} />
        <AuthField placeholder='Password' type='password' value={password} onChange={setPassword} autoComplete={signUp ? 'new-password' : 'current-password'} />
      </div>
      <button className='auth-submit' type='submit' disabled={submitting}>
        {submitting && <Loader2 size={17} className='animate-spin' />}{signUp ? 'Create account' : 'Sign in'}
      </button>
    </form>
    <p className='auth-switch'>{signUp ? 'Already have an account?' : 'New to InsiderJobs?'}{' '}
      <button type='button' className='auth-link' onClick={() => setSignUp(!signUp)}>{signUp ? 'Sign in' : 'Create account'}</button>
    </p>
  </AuthDialog>
}

export default UserLogin
