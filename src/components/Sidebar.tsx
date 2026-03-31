import { Link } from "react-router-dom";
import { categories } from "../data/articles";
import "./Sidebar.css";

interface SidebarProps {
  tags?: string[];
}

function Sidebar({ tags = [] }: SidebarProps) {
  // 获取唯一标签
  const uniqueTags = [...new Set(tags)];

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h3>分类</h3>
        <ul className="category-list">
          {categories.map((category) => (
            <li key={category.name}>
              <Link to={`/category/${category.name}`}>
                {category.name}
                <span className="count">({category.count})</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {uniqueTags.length > 0 && (
        <div className="sidebar-section">
          <h3>标签</h3>
          <div className="tag-cloud">
            {uniqueTags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="sidebar-section">
        <h3>关于本站</h3>
        <p className="about-text">
          这是一个技术博客，主要分享前端开发、后端技术、构建工具等方面的经验和知识。
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
