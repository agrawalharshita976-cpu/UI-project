import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users=[
    {
      img:'https://plus.unsplash.com/premium_photo-1661284860596-cfec12a54758?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTc2fHx3b3JrfGVufDB8fDB8fHww',
      intro:'',
      tag:'Satisfied'},
    {
      img:'https://images.unsplash.com/photo-1773332598413-a6d5279d1ae8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTkwfHx3b3JrfGVufDB8fDB8fHww',
      intro:'',
      tag:'Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1574100004472-e536d3b6bacc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjAxfHx3b3JrfGVufDB8fDB8fHww',
      intro:'',
      tag:'Underbanked'
    }
  ]
  return (
    <div>
       <Section1 users={users}/>
       <Section2/>
    </div>
  )
}

export default App
