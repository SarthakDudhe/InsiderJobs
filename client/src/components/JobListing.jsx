import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { JobCategories, JobLocations } from '../assets/assets'
import { Bookmark, ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react'
import JobCard from './JobCard'
import JobQuickViewDrawer from './JobQuickViewDrawer'

const SAVED_KEY = 'insiderjobs-saved-roles'
const readSaved = () => {
  try {
    const value = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch { return [] }
}

const JobListing = () => {
  const { searchFilter, setSearchFilter, jobs, totalJobs, fetchJobs } = useContext(AppContext)
  const [draft, setDraft] = useState(searchFilter)
  const [page, setPage] = useState(1)
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [savedOnly, setSavedOnly] = useState(false)
  const [saved, setSaved] = useState(readSaved)
  const [quickView, setQuickView] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let current = true
    if (!savedOnly) {
      setLoading(true)
      fetchJobs(page, 6, searchFilter.title, searchFilter.location, category, location)
        .finally(() => { if (current) setLoading(false) })
    }
    return () => { current = false }
  }, [page, searchFilter, category, location, savedOnly])

  const toggleSaved = job => setSaved(previous => {
    const next = previous.some(item => item._id === job._id) ? previous.filter(item => item._id !== job._id) : [...previous, job]
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)) } catch { /* Storage may be unavailable. */ }
    return next
  })
  const submit = e => { e.preventDefault(); setPage(1); setSavedOnly(false); setSearchFilter(draft) }
  const reset = () => {
    setDraft({ title: '', location: '' })
    setSearchFilter({ title: '', location: '' })
    setCategory(''); setLocation(''); setPage(1)
  }
  const results = savedOnly ? saved : jobs
  const pages = Math.max(1, Math.ceil(totalJobs / 6))

  return <main className='ij-container discovery-page'>
    <div className='workspace-heading'><p className='section-kicker'>Job discovery</p><h1>Explore opportunities</h1><p>Search and compare roles that fit your next move.</p></div>
    <form className='discovery-search' onSubmit={submit}>
      <label><Search size={18} /><span><strong>Role or keyword</strong><input value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} placeholder='Job title or skill' /></span></label>
      <label><span><strong>Location</strong><input value={draft.location} onChange={e => setDraft({ ...draft, location: e.target.value })} placeholder='City or remote' /></span></label>
      <button className='site-button-primary'>Search roles</button>
    </form>
    <div className='discovery-toolbar'>
      <div className='discovery-tabs'><button className={!savedOnly ? 'selected' : ''} onClick={() => setSavedOnly(false)}>All roles</button><button className={savedOnly ? 'selected' : ''} onClick={() => setSavedOnly(true)}><Bookmark size={15} /> Saved ({saved.length})</button></div>
      {!savedOnly && <button className='site-button-secondary filter-toggle' onClick={() => setFiltersOpen(!filtersOpen)} aria-expanded={filtersOpen}><SlidersHorizontal size={16} /> Filters</button>}
    </div>
    {filtersOpen && !savedOnly && <div className='discovery-filters'>
      <label>Category<select value={category} onChange={e => { setCategory(e.target.value); setPage(1) }}><option value=''>All categories</option>{JobCategories.map(item => <option key={item}>{item}</option>)}</select></label>
      <label>Location<select value={location} onChange={e => { setLocation(e.target.value); setPage(1) }}><option value=''>All locations</option>{JobLocations.map(item => <option key={item}>{item}</option>)}</select></label>
      <button className='site-button-secondary' onClick={reset}><X size={15} /> Clear filters</button>
    </div>}
    <p className='results-count'>{savedOnly ? saved.length + ' saved roles' : totalJobs + ' roles available'}</p>
    {loading && !savedOnly ? <div className='discovery-empty' role='status'>Loading opportunities…</div> : results.length ? <div className='job-results-grid'>
      {results.map(job => <JobCard key={job._id} job={job} onQuickView={setQuickView} onSave={toggleSaved} saved={saved.some(item => item._id === job._id)} />)}
    </div> : <div className='discovery-empty'><h2>{savedOnly ? 'No saved roles yet' : 'No roles found'}</h2><p>{savedOnly ? 'Save a role to find it here later on this device.' : 'Try a different search or clear your filters.'}</p><button className='site-button-secondary' onClick={() => savedOnly ? setSavedOnly(false) : reset()}>{savedOnly ? 'Browse roles' : 'Clear search'}</button></div>}
    {!savedOnly && pages > 1 && <div className='discovery-pagination'><button className='site-button-secondary' disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft size={16} /> Previous</button><span>Page {page} of {pages}</span><button className='site-button-secondary' disabled={page >= pages} onClick={() => setPage(page + 1)}>Next <ChevronRight size={16} /></button></div>}
    {quickView && <JobQuickViewDrawer job={quickView} onClose={() => setQuickView(null)} />}
  </main>
}

export default JobListing
