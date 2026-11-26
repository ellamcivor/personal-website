import { Link } from 'react-router'
import './Menu.css'

export function Menu() {
  const pages = [
    {
      title: "home",
      link: '/'
    },
    {
      title: "creations",
      link: '/creations'
    },
    {
      title: "projects",
      link: '/projects'
    },
    {
      title: "experience",
      link: '/experience'
    },
    {
      title: "contact",
      link: '/contact'
    }
  ]

  return (
    <div className='menu'>
      {
        pages.map((page) => (
          <Link to={page.link} className='tab'>
            {page.title}
          </Link>
        ))
      }
    </div>
  )
}