import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3>TechBlog</h3>
          <p>分享技术心得，记录学习之旅</p>
        </div>
        <div className="footer-section">
          <h4>链接</h4>
          <ul>
            <li>
              <a href="/">首页</a>
            </li>
            <li>
              <a href="/about">关于</a>
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>联系</h4>
          <ul>
            <li>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a href="mailto:contact@techblog.com">Email</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TechBlog. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
