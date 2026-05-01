import { NavLink } from "react-router-dom";
import "../styles/global.css";
import { HiOutlineCheckCircle } from "react-icons/hi";
import { HiOutlineHome } from "react-icons/hi";

function SideBar() {

  return (
    <div className="sidebar">
      <h2>Menu</h2>
      <ul>
        <li className="nav-item">
          <HiOutlineHome />
          <NavLink className={({isActive}) => isActive ? "active" : ""} to="/">Home</NavLink>
        </li>
        <li className="nav-item">
          <HiOutlineCheckCircle />
          <NavLink className={({isActive}) => isActive ? "active" : ""} to="/add-task">Adicionar Tarefa</NavLink>
        </li>
      </ul>
    </div>
  );
}

export default SideBar;