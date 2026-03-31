import "./About.css";

function About() {
  return (
    <div className="container about-container">
      <div className="about-card">
        <h1>关于 TechBlog</h1>

        <section className="about-section">
          <h2>📖 简介</h2>
          <p>
            TechBlog
            是一个技术博客平台，致力于分享前端开发、后端技术、构建工具等方面的经验和知识。
            无论你是初学者还是经验丰富的开发者，都能在这里找到有价值的内容。
          </p>
        </section>

        <section className="about-section">
          <h2>🎯 目标</h2>
          <ul>
            <li>分享技术经验和最佳实践</li>
            <li>记录学习过程和解决方案</li>
            <li>建立技术社区，促进交流</li>
            <li>持续更新，保持内容质量</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>🛠️ 技术栈</h2>
          <div className="tech-stack">
            <span className="tech-badge">React</span>
            <span className="tech-badge">TypeScript</span>
            <span className="tech-badge">Vite</span>
            <span className="tech-badge">React Router</span>
            <span className="tech-badge">CSS Variables</span>
          </div>
        </section>

        <section className="about-section">
          <h2>📬 联系</h2>
          <p>如果你有任何问题或建议，欢迎通过以下方式联系我们：</p>
          <ul className="contact-list">
            <li>
              <strong>Email:</strong> contact@techblog.com
            </li>
            <li>
              <strong>GitHub:</strong>{" "}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default About;
