import { useParams, Link } from "react-router-dom";
import { articles } from "../data/articles";
import Sidebar from "../components/Sidebar";
import "./Article.css";

function Article() {
  const { id } = useParams<{ id: string }>();
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="container">
        <div className="not-found">
          <h2>文章未找到</h2>
          <p>抱歉，您访问的文章不存在。</p>
          <Link to="/" className="back-link">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container article-layout">
      <main className="article-main">
        <article className="article-content">
          <header className="article-header">
            <span className="article-category">{article.category}</span>
            <h1>{article.title}</h1>
            <div className="article-meta">
              <span className="author">{article.author}</span>
              <span className="date">{article.date}</span>
              <span className="read-time">{article.readTime} 分钟阅读</span>
            </div>
          </header>

          <div className="article-body">
            {article.content.split("\n").map((paragraph, index) => {
              const trimmed = paragraph.trim();
              if (!trimmed) return <br key={index} />;

              if (trimmed.startsWith("# ")) {
                return <h1 key={index}>{trimmed.replace("# ", "")}</h1>;
              }
              if (trimmed.startsWith("## ")) {
                return <h2 key={index}>{trimmed.replace("## ", "")}</h2>;
              }
              if (trimmed.startsWith("```")) {
                return (
                  <pre key={index}>
                    <code>{trimmed.replace("```", "")}</code>
                  </pre>
                );
              }
              if (trimmed.startsWith("- ")) {
                return <li key={index}>{trimmed.replace("- ", "")}</li>;
              }

              return <p key={index}>{trimmed}</p>;
            })}
          </div>

          <footer className="article-footer">
            <div className="article-tags">
              {article.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </footer>
        </article>

        <div className="article-nav">
          <Link to="/" className="back-link">
            ← 返回文章列表
          </Link>
        </div>
      </main>

      <Sidebar tags={article.tags} />
    </div>
  );
}

export default Article;
