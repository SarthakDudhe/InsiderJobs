import React, { useState } from 'react'

const steps = ['Review the role requirement', 'Practice with a small exercise', 'Update your resume if relevant']

const SkillPlan = ({ skills, jobId, candidateId }) => {
  const key = 'insiderjobs-skill-plan:' + (candidateId || 'local') + ':' + jobId
  const [done, setDone] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) || '[]')
      return Array.isArray(stored) ? stored : []
    } catch { return [] }
  })
  if (!skills?.length) return null
  const toggle = id => {
    const next = done.includes(id) ? done.filter(item => item !== id) : [...done, id]
    setDone(next)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* Storage may be unavailable. */ }
  }
  const total = skills.length * steps.length
  const completed = skills.reduce((count, skill) => count + steps.filter((_, index) => done.includes(skill + ':' + index)).length, 0)
  return <section className='skill-plan'>
    <h3>Learning roadmap</h3>
    <p>Plan next steps for the skills identified in your resume analysis. Progress is saved on this device.</p>
    <div className='skill-plan-progress'><span style={{ width: (completed / total * 100) + '%' }} /></div>
    <p>{completed} of {total} steps completed</p>
    {skills.map(skill => <details className='skill-plan-item' key={skill}>
      <summary>{skill}</summary>
      {steps.map((step, index) => <label key={step}><input type='checkbox' checked={done.includes(skill + ':' + index)} onChange={() => toggle(skill + ':' + index)} />{step}</label>)}
    </details>)}
  </section>
}
export default SkillPlan
