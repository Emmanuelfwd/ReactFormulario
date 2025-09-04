import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Pagina from '../pages/Pagina';
import Registro from '../pages/Registro';


const Routing =() => {
  return (
        <Router>
            <Routes>
                <Route path='/Pagina' element={<Pagina />} />
                <Route path='/Registro' element={<Registro />} />

            </Routes>
        </Router>
  );
};

export default Routing