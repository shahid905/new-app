import React from 'react'
import { useEffect } from 'react'
function Header() {
    useEffect(() => {
        console.log('Header Mounted')
       
    },[])

    useEffect(() => {
        console.log('Header Unmounted')
       
    },[])
  return (
    <header style={{backgroundColor: 'lightblue', padding: '10px'}}>
      <h1>My App</h1>
    </header>
  )
}

export default Header