import './home.css'
import elbang from './assets/elbang.jpg'
import stage from './assets/download (9).jpg'
import stage1 from './assets/download (10).jpg'
import stage2 from './assets/Echostage💙🪩.jpg'
import {useState} from 'react'
import sting from './assets/OIP.webp'

const Home = () => {

    const [clicked , setClicked] = useState('')

    function handleclick(image) {
        return(
        setClicked(image)
        )
    }
    return(

        <div className="home">
            <div className="header"><h1>Elbang Awka Festival</h1></div>
            <div className="content-container">
                <div className="write-up"><p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi quia laborum ipsa eum, quasi sunt error quibusdam voluptates atque recusandae et unde eaque incidunt numquam impedit natus sit. Suscipit voluptates voluptatum fuga consequatur qui nihil in ipsa consequuntur ratione deserunt quibusdam quas, et, optio libero omnis, voluptatem sit! Libero, expedita. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Alias soluta aspernatur assumenda, asperiores eligendi eum quos quibusdam totam dignissimos. Eveniet veniam nisi exercitationem sint accusantium! Placeat hic quas enim dolorum. Ab dicta unde sit, necessitatibus quasi, repudiandae quidem esse dolor doloremque eos obcaecati nobis debitis veritatis, asperiores quis saepe natus! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quasi sequi excepturi laudantium magnam eligendi accusantium odio incidunt. Deserunt quae, dolor obcaecati accusantium cum necessitatibus veritatis doloremque iure, soluta aliquid delectus dolore neque dignissimos odio optio nihil, vitae quia sequi. Ratione unde facere, tempora quos quisquam corrupti commodi laboriosam molestiae fugit.</p></div>
                <div className="image-container">
                    <img src={elbang} alt="artist-image" className='frame'/>
                </div>
            </div>

            <div className="festival">
               {clicked === '' && 
               <img src={stage} alt="stage-picture" className='stage-img'/>
               }

               {clicked === 'stage1' && 
               <img src={stage1} alt="stage-picture" className='stage-img'/>
               }

               {clicked === 'stage2' && 
               <img src={stage2} alt="stage-picture" className='stage-img'/>
               }

               {clicked === 'stage' && 
               <img src={stage} alt="stage-picture" className='stage-img'/>
               }

                <div className="crazy-write">
                    <div className="slide">
                        <img src={stage} alt="" className='small-slide' onClick={() => handleclick('stage')} style={{border: clicked=== 'stage'? '2px solid red' : 'none'}}/><img src={stage1} alt="" className='small-slide' onClick={() => handleclick('stage1')} style={{border: clicked=== 'stage1'? '2px solid red' : 'none'}}/><img src={stage2} alt="" className='small-slide' onClick={() => handleclick('stage2')} style={{border: clicked=== 'stage2'? '2px solid red' : 'none'}}/>
                    </div>
                    <h1>Live Concert At Ekwueme Square</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur doloribus, exercitationem quos dolor dicta, sapiente rem officiis aut perspiciatis cupiditate nisi voluptatem est assumenda aliquam ea doloremque non facere eaque! Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem debitis totam laboriosam labore, at praesentium. Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad tempora saepe eum, optio facilis sit?</p>
                </div>
            </div>

        
        <div className="song-container">

            <h1>Latest Song</h1>
            <img src={sting} alt="artist-picture" className='song-frame'/>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Itaque quasi aspernatur reprehenderit error laboriosam. Ab perferendis quibusdam, asperiores corporis facere molestiae eaque ut ratione eveniet.</p>

            <button><a href="https://open.spotify.com/track/14EXBLogthVhiZpMhS28WL?si=0X3Cx7vaSxaXnAhMHIRUoQ&utm_source=whatsapp">Stream Song</a></button>
        </div>

    
        </div>

    )
}




export default Home