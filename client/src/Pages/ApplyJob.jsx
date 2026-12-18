import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import Loader from '../LoaderFront/Loader'
import Navbar from '../components/Navbar'
import kConvert from 'k-convert'
import moment from 'moment'
import JobCard from '../components/JobCard'
import SkillPlan from '../components/SkillPlan'
import Footer from '../components/Footer'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AlertTriangle, BrainCircuit, Briefcase, CalendarClock, CheckCircle2, Flag, Gauge, Loader2, MapPin, RefreshCw, ShieldCheck, Sparkles, Users, Wand2, X } from 'lucide-react'

const reportReasons = [
  {
    title: 'Recruiter appears inactive',
    description: 'The posting looks like a ghost job or has no meaningful recruiter response.'
  },
  {
    title: 'Suspicious or fake posting',
    description: 'The company, role, or application flow seems misleading or unsafe.'
  },
  {
    title: 'Inaccurate role details',
    description: 'Location, compensation, experience level, or job requirements appear incorrect.'
  },
  {
    title: 'Role is already closed',
    description: 'The listing appears filled, expired, or no longer accepting candidates.'
  }
]

const ApplyJob = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [jobData, setjobData] = useState(null)
  const [showReportModal, setShowReportModal] = useState(false)
  const [reportReason, setReportReason] = useState('')
  const [submittingReport, setSubmittingReport] = useState(false)
  const { jobs, backendUrl, userData, userToken, setShowUserLogin, userApplications, fetchUserApplications } = useContext(AppContext)

  const [atsReport, setAtsReport] = useState(null)
  const [isAuditing, setIsAuditing] = useState(false)

  const [tailoredData, setTailoredData] = useState(null)
  const [isTailoring, setIsTailoring] = useState(false)
  const [copiedLetter, setCopiedLetter] = useState(false)

  const runAtsAudit = async () => {
    setIsAuditing(true)
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/users/ats-audit/${jobData._id}`,
        {},
        { headers: { Authorization: `Bearer ${userToken}` } }
      )
      if (data.success) {
        setAtsReport(data.audit)
        toast.success("ATS Audit complete!")
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsAuditing(false)
    }
  }

  const runAutoTailor = async () => {
    setIsTailoring(true)
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/users/ats-tailor/${jobData._id}`,
        {},
        { headers: { Authorization: `Bearer ${userToken}` } }
      )
      if (data.success) {
        setTailoredData(data.tailoredData)
        toast.success("Generated tailored bullets & cover letter!")
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsTailoring(false)
    }
  }

  const submitReport = async () => {
    setSubmittingReport(true)
    try {
      const { data } = await axios.post(`${backendUrl}/api/jobs/${jobData._id}/report`, {
        reason: reportReason,
        userId: userData ? userData._id : 'Anonymous'
      })
      if (data.success) {
        toast.success(data.message)
        setShowReportModal(false)
        setReportReason('')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setSubmittingReport(false)
    }
  }

  const fetchjob = async () => {
    try {
      const { data } = await axios.get(backendUrl + `/api/jobs/${id}`)
      if (data.success) {
        setjobData(data.job)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const applyHandler = async () => {
    try {
      if (!userToken) return setShowUserLogin(true)
      if (!userData) return toast.error('Login to apply for jobs')
      if (!userData.resume) {
        navigate('/applications')
        return toast.error('Upload Resume to Apply')
      }

      const token = userToken
      const { data } = await axios.post(
        backendUrl + '/api/users/apply',
        { jobId: jobData._id },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (data.success) {
        toast.success(data.message)
        fetchUserApplications()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const isAlreadyApplied = Boolean(jobData && userApplications.some(item => item.jobId?._id === jobData._id))

  useEffect(() => {
    setjobData(null)
    setAtsReport(null)
    setTailoredData(null)
    setShowReportModal(false)
    fetchjob()
  }, [id])


  return jobData ? (
    <div className='min-h-screen ij-shell'>
      <Navbar />
      <main className='ij-container py-10'>
        <section className='role-header'>
          <div className='role-header-main'>
            {jobData.companyId?.image && <img src={jobData.companyId.image} alt='' />}
            <div>
              <p className='section-kicker'>{jobData.companyId?.name}</p>
              <h1>{jobData.title}</h1>
              <div className='job-metadata'>
                {jobData.location && <span><MapPin size={15} />{jobData.location}</span>}
                {jobData.level && <span><Users size={15} />{jobData.level}</span>}
                {jobData.date && <span><CalendarClock size={15} />Posted {moment(jobData.date).fromNow()}</span>}
              </div>
            </div>
          </div>
          <div className='role-header-action'>
            <button onClick={applyHandler} disabled={isAlreadyApplied} className='site-button-primary'>{isAlreadyApplied ? 'Already applied' : 'Apply now'}</button>
            {jobData.salary != null && <p>Compensation · {kConvert.convertTo(jobData.salary)}</p>}
          </div>
        </section>

        <div className='grid gap-8 lg:grid-cols-[1fr_360px]'>
          <div className='space-y-8'>
            <article className='premium-panel rounded-[1.15rem] p-6 md:p-8'>
              <div className='mb-6 flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-start'>
                <div>
                  <p className='section-kicker'>Role briefing</p>
                  <h2 className='mt-2 text-2xl font-semibold tracking-tight text-slate-950'>Overview and requirements</h2>
                  <p className='mt-2 text-sm leading-6 text-slate-600'>Review the responsibilities and requirements for this role.</p>
                </div>
                <span className='inline-flex w-fit items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700'>
                  <Sparkles size={14} /> AI guidance available
                </span>
              </div>
              <div className='rich-text prose max-w-none text-slate-700' dangerouslySetInnerHTML={{ __html: jobData.description }} />
              <div className='mt-10 flex flex-wrap items-center gap-4'>
                <button onClick={applyHandler} className={`px-8 py-3.5 ${isAlreadyApplied ? 'rounded-xl bg-slate-200 font-bold text-slate-500' : 'premium-button cursor-pointer'}`}>
                  {isAlreadyApplied ? 'Already applied' : 'Apply now'}
                </button>
                <button 
                  type='button'
                  onClick={() => setShowReportModal(true)} 
                  className='cursor-pointer rounded-xl border border-rose-200 px-6 py-3.5 text-rose-600 font-bold hover:bg-rose-50 transition-all active:scale-95 text-sm flex items-center gap-1.5'
                >
                  <Flag size={16} /> Report listing
                </button>
              </div>
            </article>

            {/* AI ATS Resume Auditor Card */}
            <div className='premium-panel rounded-[1.5rem] p-6 md:p-8 border border-gray-100 bg-white/50 backdrop-blur-md shadow-sm transition-all duration-300'>
              <div className='mb-6 flex items-center justify-between border-b border-gray-100 pb-4'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 shadow-sm'>
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h2 className='text-lg font-extrabold text-gray-950'>ATS Resume Match Auditor</h2>
                    <p className='text-xs text-gray-500'>Compare your resume against this job description in real-time.</p>
                  </div>
                </div>
              </div>

              {!userToken ? (
                <div className='text-center py-6'>
                  <p className='text-sm text-gray-500 font-semibold mb-4'>Log in as a candidate to audit your resume compatibility.</p>
                  <button onClick={() => setShowUserLogin(true)} className='premium-button px-6 py-3 text-xs'>
                    Candidate Login
                  </button>
                </div>
              ) : !userData?.resume ? (
                <div className='text-center py-6'>
                  <p className='text-sm text-gray-500 font-semibold mb-4'>Please upload your resume first to run the AI ATS Audit.</p>
                  <button onClick={() => navigate('/applications')} className='premium-button px-6 py-3 text-xs'>
                    Upload Resume
                  </button>
                </div>
              ) : isAuditing ? (
                <div className='flex flex-col items-center justify-center py-10 space-y-4'>
                  <div className='h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600'></div>
                  <p className='text-sm font-bold text-indigo-700 animate-pulse'>AI is auditing your resume against requirements...</p>
                </div>
              ) : !atsReport ? (
                <div className='text-center py-6'>
                  <p className='text-sm text-gray-500 font-semibold mb-4'>
                    Click the button below to analyze your ATS match score, view missing skills, and get resume tailoring suggestions.
                  </p>
                  <button onClick={runAtsAudit} className='premium-button px-6 py-3.5 text-xs flex items-center gap-2 mx-auto'>
                    Analyze Resume Match
                  </button>
                </div>
              ) : (
                <div className='space-y-6'>
                  <div className='audit-score'>
                    <div><h3>Resume alignment</h3><p>Based on the analysis of your resume and this role.</p></div>
                    <strong>{atsReport.matchScore}%</strong>
                    <div className='audit-score-track'><span style={{ width: Math.max(0, Math.min(100, atsReport.matchScore)) + '%' }} /></div>
                  </div>

                  <div className='grid gap-6 md:grid-cols-[1fr_2fr]'>
                    {/* Missing Skills */}
                    <div className='space-y-4 border-b border-gray-100 pb-6 md:border-b-0 md:border-r md:pb-0 md:pr-6'>
                      <h3 className='text-xs font-bold uppercase tracking-wider text-gray-400'>Missing Key Skills</h3>
                      {atsReport.missingSkills?.length > 0 ? (
                        <div className='flex flex-wrap gap-1.5'>
                          {atsReport.missingSkills.map((skill, index) => (
                            <span key={index} className='rounded-lg bg-rose-50 border border-rose-100 px-2.5 py-1 text-xs font-bold text-rose-700 flex items-center gap-1'>
                              <AlertTriangle size={13} /> {skill}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className='text-xs font-bold text-emerald-600 flex items-center gap-1'>
                          <CheckCircle2 size={13} /> No critical missing skills.
                        </p>
                      )}
                    </div>

                    {/* Optimization Suggestions */}
                    <div className='space-y-4'>
                      <h3 className='text-xs font-bold uppercase tracking-wider text-gray-400'>ATS Tailoring Suggestions</h3>
                      {atsReport.tailoringSuggestions?.length > 0 ? (
                        <ul className='space-y-2.5'>
                          {atsReport.tailoringSuggestions.map((suggestion, index) => (
                            <li key={index} className='flex items-start gap-2.5 text-xs text-gray-600 leading-relaxed rounded-xl bg-slate-50/50 border border-slate-100 p-3'>
                              <span className='flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 font-black text-[10px]'>
                                {index + 1}
                              </span>
                              <span>{suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className='text-xs text-gray-500 font-semibold'>No tailoring suggestions required.</p>
                      )}
                    </div>
                  </div>

                  <SkillPlan key={jobData._id} skills={atsReport.missingSkills} jobId={jobData._id} candidateId={userData?._id} />

                  <div className='pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3'>
                    <button
                      onClick={runAutoTailor}
                      disabled={isTailoring}
                      className='cursor-pointer text-xs font-extrabold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-4 py-2 rounded-xl transition-all flex items-center gap-1.5'
                    >
                      {isTailoring ? <><Sparkles size={13} /> Generating tailoring...</> : <><Wand2 size={13} /> Auto-tailor resume and cover letter</>}
                    </button>
                    <button onClick={runAtsAudit} className='cursor-pointer text-xs font-extrabold text-indigo-600 hover:text-indigo-700 transition-colors flex items-center gap-1'>
                      <RefreshCw size={13} /> Re-run audit
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* AI Auto-Tailored Content Box */}
            {tailoredData && (
              <div className='premium-panel rounded-[1.5rem] p-6 md:p-8 border border-blue-100 bg-gradient-to-br from-blue-50/40 to-indigo-50/40 shadow-sm space-y-6'>
                <div className='flex items-center justify-between border-b border-blue-100 pb-4'>
                  <div className='flex items-center gap-3'>
                    <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-lg shadow-sm'>
                      <Wand2 size={18} />
                    </div>
                    <div>
                      <h3 className='text-lg font-extrabold text-gray-950'>Tailored Resume & Cover Letter</h3>
                      <p className='text-xs text-gray-500'>Customized specifically for {jobData.companyId?.name || 'this posting'}</p>
                    </div>
                  </div>
                </div>

                {/* Value Proposition */}
                {tailoredData.valueProposition && (
                  <div className='p-4 rounded-xl bg-white border border-blue-100 shadow-sm'>
                    <span className='text-[10px] font-extrabold uppercase tracking-wider text-blue-600'>1-Sentence Value Hook</span>
                    <p className='text-xs font-bold text-gray-800 mt-1 leading-relaxed'>{tailoredData.valueProposition}</p>
                  </div>
                )}

                {/* Tailored Bullets */}
                {tailoredData.tailoredBullets?.length > 0 && (
                  <div>
                    <h4 className='text-xs font-extrabold uppercase tracking-wider text-gray-700 mb-3'>High-Impact Resume Bullets</h4>
                    <ul className='space-y-2.5'>
                      {tailoredData.tailoredBullets.map((bullet, idx) => (
                        <li key={idx} className='flex items-start justify-between gap-3 p-3 rounded-xl bg-white border border-gray-100 text-xs text-gray-700 leading-relaxed shadow-sm'>
                          <span>{bullet}</span>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(bullet)
                              toast.success("Bullet copied to clipboard!")
                            }}
                            className='text-blue-600 hover:text-blue-700 text-[11px] font-bold shrink-0 cursor-pointer'
                          >
                            Copy
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Personalized Cover Letter */}
                {tailoredData.coverLetter && (
                  <div>
                    <div className='flex items-center justify-between mb-2'>
                      <h4 className='text-xs font-extrabold uppercase tracking-wider text-gray-700'>Tailored Cover Letter</h4>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(tailoredData.coverLetter)
                          setCopiedLetter(true)
                          toast.success("Cover letter copied!")
                          setTimeout(() => setCopiedLetter(false), 2000)
                        }}
                        className='px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-bold text-blue-600 hover:bg-gray-50 transition-all cursor-pointer shadow-sm'
                      >
                        {copiedLetter ? 'Copied' : 'Copy letter'}
                      </button>
                    </div>
                    <div className='p-4 rounded-xl bg-white border border-gray-100 text-xs text-gray-700 leading-relaxed font-sans whitespace-pre-line shadow-sm'>
                      {tailoredData.coverLetter}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <aside>
            <div className='role-sidebar'>
              <p className='section-kicker'>Hiring company</p>
              <h2>{jobData.companyId?.name || 'Company'}</h2>
              {jobData.companyId?.hasApplicants ? <dl>
                <div><dt>Response rate</dt><dd>{jobData.companyId.responseRate}%</dd></div>
                <div><dt>Average decision time</dt><dd>{jobData.companyId.averageDecisionDays} days</dd></div>
              </dl> : <p>Hiring response data is not available yet.</p>}
            </div>
            {jobs.some(job => job._id !== jobData._id && job.companyId?._id === jobData.companyId?._id) && <section className='mt-6 space-y-4'>
              <h2 className='text-xl font-semibold'>More from {jobData.companyId?.name}</h2>
              {jobs.filter(job => job._id !== jobData._id && job.companyId?._id === jobData.companyId?._id).slice(0, 4).map(job => <JobCard key={job._id} job={job} />)}
            </section>}
          </aside>
        </div>

        {/* Reported Jobs Modal */}
        {showReportModal && (
          <div className='fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm'>
            <div className='relative w-full max-w-lg overflow-hidden rounded-[1.35rem] border border-slate-200 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.24)]'>
              <button
                type='button'
                onClick={() => setShowReportModal(false)}
                className='absolute right-5 top-5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:text-slate-950'
                aria-label='Close report modal'
              >
                <X size={16} />
              </button>

              <div className='border-b border-slate-200 bg-gradient-to-br from-white via-rose-50/70 to-orange-50/40 p-6 pr-16'>
                <span className='mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-rose-100 bg-white text-rose-600 shadow-sm'><Flag size={19} /></span>
                <p className='section-kicker text-rose-700'>Listing quality</p>
                <h3 className='mt-2 text-2xl font-semibold tracking-tight text-slate-950'>Report this job listing</h3>
                <p className='mt-2 text-sm leading-6 text-slate-600'>Help keep InsiderJobs useful by flagging stale, misleading, or inaccurate postings.</p>
              </div>

              <div className='space-y-2.5 p-6'>
                {reportReasons.map((reason) => (
                  <button
                    key={reason.title}
                    type='button'
                    onClick={() => setReportReason(reason.title)}
                    className={`flex w-full cursor-pointer items-start justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                      reportReason === reason.title
                        ? 'border-rose-200 bg-rose-50 text-rose-800 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-rose-100 hover:bg-rose-50/40'
                    }`}
                  >
                    <span>
                      <span className='block text-sm font-bold'>{reason.title}</span>
                      <span className='mt-1 block text-xs leading-5 text-slate-500'>{reason.description}</span>
                    </span>
                    {reportReason === reason.title && <CheckCircle2 className='mt-0.5 shrink-0 text-rose-600' size={17} />}
                  </button>
                ))}

                <div className='mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5'>
                  <p className='max-w-xs text-xs leading-5 text-slate-500'>Reports are reviewed by the platform team and help improve candidate trust.</p>
                  <button
                    type='button'
                    onClick={submitReport}
                    disabled={submittingReport || !reportReason}
                    className='inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-xs font-bold text-white shadow-md shadow-rose-100 transition-all hover:bg-rose-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50'
                  >
                    {submittingReport ? (
                      <>
                        Submitting <Loader2 size={15} className='animate-spin' />
                      </>
                    ) : (
                      <>
                        Submit report <Flag size={15} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  ) : (
    <div className='flex min-h-screen items-center justify-center'>
      <Loader />
    </div>
  )
}

export default ApplyJob
