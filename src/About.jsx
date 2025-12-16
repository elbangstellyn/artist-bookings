import './about.css'
import stagie from './assets/whatsapp.svg'
import call from './assets/call.svg'
import insta from './assets/insta.svg'

function About () {
    return (

        <div className="about">
        
            <div className="cover-pic">
                <h1>About</h1>
                <div className="icons">
                    <img src={stagie} alt="stage-pic" className='on on-w'/>
                    <img src={call} alt="stage-pic" className='on on-c'/>
                    <img src={insta} alt="stage-pic" className='on'/>
                    </div>
            </div>

            <div className="written">
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Totam deserunt quaerat consequatur, fugit ullam nihil ad pariatur error quia libero aliquam alias, tenetur ipsa a quam labore dolores voluptatibus, nisi quasi aut. A dolor ad amet incidunt beatae nobis vero accusantium, ut cum vitae officiis quidem perferendis pariatur minus id architecto non iusto et corporis quibusdam molestias dicta. Non, suscipit.</p>
            </div>
        </div>

    )
}

export default About