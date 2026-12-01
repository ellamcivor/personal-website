import './Content.css'
import { Routes, Route } from 'react-router'
import { AboutPage } from '../../pages/About/AboutPage'
import { CreationsPage } from '../../pages/Creations/CreationsPage'
import { CrochetPage } from '../../pages/Creations/Crochet/CrochetPage'
import { SketchbookPage } from '../../pages/Creations/Sketchbook/SketchbookPage'
import { ScrapbookPage } from '../../pages/Creations/Scrapbook/ScrapbookPage'
import { IndividualScrapbookPage } from '../../pages/Creations/Scrapbook/IndividualScrapbookPage'
import { ProjectsPage } from '../../pages/Projects/ProjectsPage'
import { ExperiencePage } from '../../pages/Experience/ExperiencePage'
import { ContactPage } from '../../pages/Contact/ContactPage'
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
          <Route path='scrapbooks'>
            <Route index element={<ScrapbookPage />} />
            <Route path=':scrapbookId' element={<IndividualScrapbookPage />} />
          </Route>
        </Route>
        <Route path='/projects' element={<ProjectsPage />} />
        <Route path='/experience' element={<ExperiencePage />} />
        <Route path='/contact' element={<ContactPage />} />
      </Routes>
      {/* <Footer /> */}
    </div>
  )
}