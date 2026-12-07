import './App.css'
import {Layers} from 'lucide-react'
import { Routes, Route, Link   } from "react-router-dom";
import { useLocation } from "react-router-dom";
// PAGES
import Home from './features/Home/pages/Home.jsx';
import Images from './features/ImagesPages/Pages/Images.jsx';
import Dashboard from './features/Dashboard/Pages/Dashboard.jsx';
import Statistics from './features/Statistics/Pages/Statistics.jsx';

export default function App(){
  const location = useLocation();
  return (
      <div className="MainBG d-flex  flex-column">
        <nav className='navbars d-flexSEa'>
          <div className='Logo d-flex gap-2 '>
            <Layers size='27' color='#6C35DE'/>
            <h5 className='fw-bolder'>Thread Server</h5>
          </div>

          <ul className='pages d-flex align-items-center mt-3 gap-3'>
            <li>
              <Link to='/'  className={`${location.pathname=='/'?'page-active':''} btn btn-sm page`}>Home</Link>
            </li>

            <li>
              <Link to='/images-processing'  className={`${location.pathname=='/images-processing'?'page-active':''} btn btn-sm page`}>Images</Link>
            </li>

            <li>
              <Link to='/statistics'  className={`${location.pathname=='/statistics'?'page-active':''} btn btn-sm page`}>Statistics</Link>
            </li>

            <li>
              <Link to='/dashboard'  className={`${location.pathname=='/dashboard'?'page-active':''} btn btn-sm page`}>Dashboard</Link>
            </li>
          </ul>

        </nav>

        {/* Pages */}
        <div className='BodyPage'>

          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/images-processing' element={<Images />} />
            <Route path='/statistics' element={<Statistics />} />
            <Route path='/dashboard' element={<Dashboard />} />
          </Routes>

        </div>

      </div>

  );
}