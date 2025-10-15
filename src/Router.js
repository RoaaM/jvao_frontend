import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './views/Login';
import Signup from './views/Signup';
import Home from './views/Home';
import Objectives from './views/Objectives';
import Products from './views/Products';
import FAQs from './views/FAQs';
import Data from './views/Data';
import Jinabase from './views/Jinabase';
import Scripts from './views/Scripts';
import Services from './views/Services';
import Gaia from './views/Gaia';
import AboutUs from './views/AboutUs';
import MyVisitors from './views/MyVisetor';

function RouterComponent() {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/*" element={
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path='/aboutus' element={<AboutUs />}/>
                <Route path='/objectives' element={<Objectives />} />
                <Route path='/products' element={<Products />}/>
                <Route path='/faqs' element={<FAQs />}/>
                <Route path='/data' element={<Data />}/>
                <Route path='/services' element={<Services />}/>
                <Route path='/scripts' element={<Scripts />}/>
                <Route path='/jinabase' element={<Jinabase />}/>
                <Route path='/gaia' element={<Gaia />}/>
                <Route path='/myvistors' element={<MyVisitors />}/>
              </Routes>
            </Layout>
          } />
        </Routes>
      </Router>
    );
}
  
export default RouterComponent;
