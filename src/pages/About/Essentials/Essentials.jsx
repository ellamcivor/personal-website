import './Essentials.css'
import Tin from './images/tin.png'
import Aquaphor from './images/aquaphor.png'
import Book from './images/book.png'
import Camera from './images/camera.png'
import Earbuds from './images/earbuds.png'
import Sunglasses from './images/sunglasses.png'
import Sunscreen from './images/sunscreen.png'
import StarsLeft from './images/stars-left.png'
import StarsRight from './images/stars-right.png'

export function Essentials() {
  return (
    <section className='screen essentials-container dark-pink-background'>
      <div className='screen-content essentials-content'>

        <img src={Tin} className='tin' />
        <h2 className='sideways-down essentials-title'>essentials</h2>

        <div className='tin-container'>
          <img src={Aquaphor} className='essential-item' id='aquaphor' />
          <img src={Book} className='essential-item' id='book' />
          <img src={Camera} className='essential-item' id='camera' />
          <img src={Earbuds} className='essential-item' id='earbuds' />
          <img src={Sunglasses} className='essential-item' id='sunglasses' />
          <img src={Sunscreen} className='essential-item' id='sunscreen' />
        </div>

        <img src={StarsLeft} className='essentials-stars-left' />
        <img src={StarsRight} className='essentials-stars-right' />

      </div>
    </section>
  )
}