import './Content.css'
import { Routes, Route } from 'react-router'
import { AboutPage } from '../../pages/About/AboutPage'
import { CreationsPage } from '../../pages/Creations/CreationsPage'
import { CrochetPage } from '../../pages/Creations/Crochet/CrochetPage'
import { SketchbookPage } from '../../pages/Creations/Sketchbook/SketchbookPage'
import { ScrapbookPage } from '../../pages/Creations/Scrapbook/ScrapbookPage'
// import { Footer } from '../Footer/Footer'

export function Content() {
  return (
    <div className='content'>
      <Routes>
        <Route index element={<AboutPage />} />
        <Route path='/creations'>
          <Route index element={<CreationsPage />} />
          <Route path='crochet' element={<CrochetPage />} />
          <Route path='sketchbook' element={<SketchbookPage />} />
          <Route path='scrapbook' element={<ScrapbookPage />} />
        </Route>
      </Routes>
      {/* <Footer /> */}
    </div>
  )
}