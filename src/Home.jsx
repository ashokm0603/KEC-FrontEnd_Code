import React from 'react'
import IndividualIntervalsExample from './bootstrapcomponents/IndividualIntervalsExample'
import CardGrid from './bootstrapcomponents/CardGrid'

const Home = () => {
  return (
    <div>

      <h1>Welcome to College Management</h1>
      <IndividualIntervalsExample/>
      <h2 id='dept'>Departments :</h2>
      <CardGrid/>
    </div>
  )
}

export default Home
