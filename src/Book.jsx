import './book.css'
import vip from './assets/vip.jpg'
import regular from './assets/regular.jpg'
import { Link } from 'react-router-dom'

const Book = () => {
    return(

        <div className="book">

            <div className="book-cover">
            <div className="vip-cover">
                <img src={vip} alt="vip-pic" className='vip-pic'/>
                <h1>Vip Ticket</h1>
                <h3>price : N2000</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis ullam necessitatibus quas eligendi maxime delectus eveniet laudantium commodi voluptate. Corporis neque necessitatibus dolores, eius eveniet tempora dolorem recusandae sit. Inventore dolorem quia quibusdam optio ex illum placeat officia accusamus.</p>

                <button><Link to={'/vip'}>view</Link></button>

            </div>

            <div className="regular-cover">
                <img src={regular} alt="regular-pic" className='vip-pic'/>
                <h1>Regular Ticket</h1>
                <h3>price : N1000</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis ullam necessitatibus quas eligendi maxime delectus eveniet laudantium commodi voluptate. Corporis neque necessitatibus dolores, eius eveniet tempora dolorem recusandae sit. Inventore dolorem quia quibusdam optio ex illum placeat officia accusamus.</p>

                <button><Link to={'/regular'}>view</Link></button>
            </div>
            </div>
        </div>

    )
}


export default Book