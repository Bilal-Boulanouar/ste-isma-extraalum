import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './sections/Presentation';
import Contact from './sections/Contact';
import Doors from './pages/products/Doors';
import Windows from './pages/products/Windows';
import Facades from './pages/products/Facades';
import Escaliers from './pages/products/Escaliers';
import Cuisines from './pages/products/Cuisines';
import AllProducts from './pages/AllProducts';
import AllCategories from './projects/pages/AllCategories';
import CategoryList from './projects/pages/CategoryList';
import ProjectDetails from './projects/pages/ProjectDetails';
import PrivacyPolicy from "./components/PrivacyPolicy";
import CookiesPolicy from "./components/Cookies";
import SalleDeBaine from './pages/products/SalleDeBaine';


function App() {
  return (
    <Router>
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/projects" element={<AllCategories />} />
        <Route path="/products" element={<AllProducts />} />
        
        <Route path="/privacy" element={<PrivacyPolicy primaryColor="#000" />} />
        <Route path="/cookies" element={<CookiesPolicy primaryColor="#000" />} />

        <Route path="/products/doors" element={<Doors />} />
        <Route path="/products/windows" element={<Windows />} />
        <Route path="/products/facades" element={<Facades />} />
        <Route path="/products/escaliers" element={<Escaliers />} />
        <Route path="/products/cuisines" element={<Cuisines />} />
        <Route path="/products/salledebaine" element={<SalleDeBaine />} />
        
        <Route path="/projects/:categoryName" element={<CategoryList />} />
        <Route path="/projects/:categoryName/:projectId" element={<ProjectDetails />} />
      </Routes>
    </Router>
  );
}

export default App;