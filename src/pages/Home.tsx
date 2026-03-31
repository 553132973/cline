import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import Sidebar from "../components/Sidebar";
import "./Home.css";

function Home() {
  // 收集所有标签
  const allTags = articles.flatMap((article) => article.tags);

  return (
    <div className="container home-layout">
      <main className="home-main">
        <div className="hero">
          <h1>欢迎来到 TechBlog</h1>
          <p>探索技术的无限可能，分享编程的乐趣</p>
        </div>

        <h2 className="section-title">最新文章</h2>

        <div className="article-list">
          {articles.map((article) => (
            <article key={article.id} className="article-card">
              <Link to={`/article/${article.id}`} className="article-link">
                <div className="article-header">
                  <span className="article-category">{article.category}</span>
                  <span className="article-date">{article.date}</span>
                </div>
                <h3 className="article-title">{article.title}</h3>
                <p className="article-summary">{article.summary}</p>
                <div className="article-footer">
                  <div className="article-tags">
                    {article.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="article-read-time">
                    {article.readTime} 分钟阅读
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </main>

      <Sidebar tags={allTags} />
    </div>
  );
}

export default Home;
