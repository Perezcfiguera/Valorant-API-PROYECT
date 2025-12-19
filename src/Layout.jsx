import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./views/Home.jsx"
import Weapons from "./views/Weapons.jsx";
import Mapas from "./views/Maps.jsx";
import Agents from "./views/Agents.jsx";

const Layout = () => {
  return (
    <>
  <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <a className="navbar-brand" href="/">Valorant</a>

    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <a href="/Weapons" className="btn">Weapons</a>
        </li>
        <li className="nav-item">
          <a href="/Maps" className="btn">Maps</a>
        </li>
        <li className="nav-item">
          <a href="/Agents" className="btn">Agents</a>
        </li>
      </ul>
    </div>
  </div>
</nav>

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Weapons" element={<Weapons/>}/>
        <Route path="/Maps" element={<Mapas/>}/>
        <Route path="/Agents" element={<Agents/>}/>
      </Routes>
    </BrowserRouter>
    </>
  );
};

export default Layout;