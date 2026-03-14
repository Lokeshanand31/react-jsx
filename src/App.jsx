import { useState } from 'react'

import './App.css'
import Navbar from './Navbar'
import Course from './Course'
import Footer from './Footer'
import CourseList from './courseList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <CourseList />
    </>
  )
}

export default App
