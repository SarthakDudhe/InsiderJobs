import React from 'react'
import Navbar from '../components/Navbar'
import JobListing from '../components/JobListing'
import Footer from '../components/Footer'

const Opportunities = () => {
    return (
        <div className='min-h-screen ij-shell'>
            <Navbar />
            <JobListing />
            <Footer />
        </div>
    )
}

export default Opportunities
