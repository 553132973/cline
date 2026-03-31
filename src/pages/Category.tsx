import { useParams, Link } from "react-router-dom";
import { articles } from "../data/articles";
import Sidebar from "../components/Sidebar";
import "./Category.css";

function Category() {
  const { name } = useParams<{ name: string }>();
  const filteredArticles = articles.filter(
    (article) => article.category === name,
  );

  const allTags = articles.flatMap((article) => article.tags);

  return (
    <div className="container category-layout">
      <main className="category-main">
        <div className="category-header">
          <h1>{name}</h1>
          <p>共 {filteredArticles.length} 篇文章</p>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="empty-state">
            <p>该分类下暂无文章</p>
            <Link to="/" className="back-link">
              返回首页
            </Link>
          </div>
        ) : (
          <div className="article-list">
            {filteredArticles.map((article) => (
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
        )}
      </main>

      <Sidebar tags={allTags} />
    </div>
  );
}

export default Category;
