import React, { useEffect, useId, useRef, useState } from 'react'
import { Eye, EyeOff, X } from 'lucide-react'
import './auth-dialog.css'
import BrandLogo from './BrandLogo'

export const AuthDialog = ({ onClose, children }) => {
  const dialog = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    const element = dialog.current
    const previous = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    element.showModal()
    return () => {
      element.close()
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [])
  return <dialog ref={dialog} className='auth-dialog' aria-labelledby='auth-dialog-title'
    onCancel={event => { event.preventDefault(); closeRef.current() }}
    onClick={event => { if (event.target === event.currentTarget) closeRef.current() }}>
    <div className='auth-dialog-content'>
      <div className='auth-dialog-header'>
        <BrandLogo />
        <button type='button' className='auth-close' onClick={onClose} aria-label='Close dialog'><X size={19} /></button>
      </div>
      {children}
    </div>
  </dialog>
}

export const AuthField = ({ value, onChange, type, placeholder, autoComplete }) => {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const password = type === 'password' || placeholder === 'Password'
  const hints = { 'Full name': 'Your full name', 'Email address': 'you@example.com', 'Work email address': 'you@company.com', 'Company name': 'Company name', 'Recruiter full name': 'Your full name', 'LinkedIn profile URL': 'https://linkedin.com/in/yourname', Password: 'Enter your password' }
  return <div className='auth-field'>
    <label htmlFor={id}>{placeholder}</label>
    <div className='auth-input-wrap'>
      <input id={id} type={password && visible ? 'text' : type} value={value} onChange={event => onChange(event.target.value)}
        placeholder={hints[placeholder] || placeholder} autoComplete={autoComplete || (password ? 'current-password' : type === 'email' ? 'email' : placeholder.includes('name') ? 'name' : 'off')} required />
      {password && <button type='button' className='auth-reveal' onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button>}
    </div>
  </div>
}
