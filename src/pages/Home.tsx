import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <section className="home">
      <div className="container">
        <div className="hero">
          <h1 className="hero-title">
            地理信息 <span className="highlight">+</span> AI
          </h1>
          <p className="hero-subtitle">
            结合地理信息系统与人工智能，探索空间数据的无限可能
          </p>
          <div className="hero-actions">
            <Link to="/about" className="btn btn-primary">
              了解更多
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🗺️</div>
            <h3>地图可视化</h3>
            <p>交互式地图，支持多种图层叠加与空间数据展示</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI 分析</h3>
            <p>利用人工智能进行空间模式识别与智能预测</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>数据洞察</h3>
            <p>将复杂的地理数据转化为直观的可视化图表</p>
          </div>
        </div>
      </div>
    </section>
  );
}
