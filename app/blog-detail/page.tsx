import BlogSection from '@/components/blog-section'
import CTABanner from '@/components/cta-banner'
import BlogPost from '@/components/guid'
import Header from '@/components/header'
import React from 'react'

const page = () => {
  return (
    <div>
        <Header />
        <BlogPost/>
        <BlogSection/>
        <CTABanner/>
    </div>
  )
}

export default page