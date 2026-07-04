import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <h1 className="not-found-code">404</h1>
        <p className="not-found-text">页面未找到</p>
        <Link to="/" className="btn btn-primary">
          返回首页
        </Link>
      </div>
    </section>
  );
}
