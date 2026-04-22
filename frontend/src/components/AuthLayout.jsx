import { Link } from "react-router-dom";

function AuthLayout({ title, subtitle, linkText, linkTo, children }) {
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <p className="eyebrow">Personal Expense Manager</p>
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
        {children}
        <p className="switch-link">
          <Link to={linkTo}>{linkText}</Link>
        </p>
      </div>
    </div>
  );
}

export default AuthLayout;
