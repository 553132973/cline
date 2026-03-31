import { Link, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          {/* <span className="logo-icon">{"</>"}</span> */}
          <span className="logo-text">一鸟</span>
        </Link>
        <nav className="nav">
          <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
            首页
          </Link>
          <Link
            to="/category/React"
            className={`nav-link ${isActive("/category/React") ? "active" : ""}`}
          >
            分类
          </Link>
          <Link
            to="/about"
            className={`nav-link ${isActive("/about") ? "active" : ""}`}
          >
            关于
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
