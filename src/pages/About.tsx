import "./About.css";

export default function About() {
  return (
    <section className="about">
      <div className="container">
        <h1 className="about-title">关于本项目</h1>

        <div className="about-content">
          <p>
            本项目是一个结合<strong>地理信息系统（GIS）</strong>与
            <strong>人工智能（AI）</strong>的 Web 应用平台，
            旨在通过现代化技术手段探索和展示空间数据的价值。
          </p>

          <h2>技术栈</h2>
          <ul className="tech-stack">
            <li>
              <strong>前端框架：</strong>React 19 + TypeScript
            </li>
            <li>
              <strong>构建工具：</strong>Vite
            </li>
            <li>
              <strong>路由：</strong>React Router
            </li>
            <li>
              <strong>部署：</strong>Vercel
            </li>
          </ul>

          <h2>部署方式</h2>
          <p>
            本项目已配置好 Vercel 部署，只需推送到 GitHub 仓库，
            即可通过 Vercel 自动构建并发布到公网，
            在任何设备的浏览器中访问。
          </p>
          <p>
            详细部署步骤请查看项目根目录下的{" "}
            <code>DEPLOY.md</code> 文件。
          </p>
        </div>
      </div>
    </section>
  );
}
