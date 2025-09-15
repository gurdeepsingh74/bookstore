import { Alert } from 'flowbite-react'
import React from 'react'

const About = () => {
  return (
    <div>
       <Alert color="info" className='mt-20'>
      <span className="font-medium">Info alert!</span> Change a few things up and try submitting again.
    </Alert>
    </div>
  )
}

export default About