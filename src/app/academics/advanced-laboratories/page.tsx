import Laboratories from '@/components/home/Laboratories'
import BannerAndBreadCrumb from '@/components/ui/BannerAndBreadCrumb'
import React from 'react'

const page = () => {
  return (
    <div>
        <BannerAndBreadCrumb title=' Our Advanced Labs'/>
        <Laboratories/>
    </div>
  )
}

export default page