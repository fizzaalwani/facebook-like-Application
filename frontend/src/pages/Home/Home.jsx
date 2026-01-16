import React from 'react'
import Story from '../../components/Story/Story'
import Posts from '../../components/Posts/Posts'
import Share from '../../components/Share/Share'

const Home = () => {
  return (
    <div className='home'>
      {/* <Story/> */}
      {/* <GetFBUsers/> */}
      <Share/>
   <Posts/>
  
    </div>
  )
}

export default Home