import './Content.css'
import { Routes, Route } from 'react-router'
import { AboutPage } from '../../pages/About/AboutPage'
import { CreationsPage } from '../../pages/Creations/CreationsPage'

export function Content() {
  return (
    <div className='content'>
      <Routes>
        <Route index element={<AboutPage />} />
        <Route path='/my-creations' element={<CreationsPage />} />
      </Routes>
    </div>
  )
}