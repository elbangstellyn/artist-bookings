import './App.css';
import { BrowserRouter, Routes, Route , Link} from 'react-router-dom';
import Home from './Home'
import Book from './Book'
import About from './About'
import Vip from './Vip'
import Regular from './Regular'
function App() {
  return (
    <div className="App">
      <BrowserRouter>

      <nav className='loc'>
        <Link to={'/'} className='row'>Home</Link>
        <Link to={'/book'} className='row'>Book</Link>
        <Link to={'/about'} className='row'>About</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/book' element={<Book />} />
        <Route path='/about' element={<About />} />
         <Route path='/vip' element={<Vip />} />
          <Route path='/regular' element={<Regular />} />

      </Routes>

      </BrowserRouter>
      
       {/* <footer>
        
            </footer> */}
    </div>
  );
}

export default App;
