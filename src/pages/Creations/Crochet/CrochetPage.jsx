import './CrochetPage.css'

export function CrochetPage() {
  return (
    <div className='page crochet-page green-background'>
      <div className='crochet-content'>

        <h2 className='crochet-title'>crochet</h2>

        <div className='crochet-grid'>

          <div className='crochet-item-container'>
            <div className='crochet-image-container'>
              <img src='/images/crochet/dumpling-stuffy.png' className='crochet-image' />
            </div>
            <p className='crochet-label'>dumpling stuffy</p>
          </div>

          <div className='crochet-item-container'>
            <div className='crochet-image-container'>
              <img src='/images/crochet/heart-stuffy.png' className='crochet-image' />
            </div>
            <p className='crochet-label'>heart stuffy</p>
          </div>

          <div className='crochet-item-container'>
            <div className='crochet-image-container'>
              <img src='/images/crochet/wasteland-pillow.png' className='crochet-image' />
            </div>
            <p className='crochet-label'>wasteland pillow</p>
          </div>

          <div className='crochet-item-container'>
            <div className='crochet-image-container'>
              <img src='/images/crochet/hat.png' className='crochet-image' />
            </div>
            <p className='crochet-label'>hat</p>
          </div>

          <div className='crochet-item-container'>
            <div className='crochet-image-container'>
              <img src='/images/crochet/turtle-stuffy.png' className='crochet-image' />
            </div>
            <p className='crochet-label'>turtle stuffy</p>
          </div>

          <div className='crochet-item-container'>
            <div className='crochet-image-container'>
              <img src='/images/crochet/crane-lake-pillow.png' className='crochet-image' />
            </div>
            <p className='crochet-label'>crane lake pillow</p>
          </div>

          <div className='crochet-item-container'>
            <div className='crochet-image-container'>
              <img src='/images/crochet/star-pillow.png' className='crochet-image' />
            </div>
            <p className='crochet-label'>star pillow</p>
          </div>

        </div>

      </div>
    </div>
  )
}