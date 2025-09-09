
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Matrix from '../Component/Matrix';
import NavBar from "../Component/NavBar";

const Routing = () => {
  return (
    <Router>
        <NavBar/>
        <Routes>
           <Route path="/" element={<Matrix />} />
        </Routes>
    </Router>
  )
}
export default Routing;