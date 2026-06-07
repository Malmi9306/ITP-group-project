import { Outlet } from "react-router-dom";
import Nav from "./Nav/Nav";

import "./Layout.css";

function Layout() {
  return (
    <div className="app-layout">
      <Nav />  

      <main className="main-layout">
        <Outlet /> 
      </main>
    </div>
  );
}

export default Layout;
