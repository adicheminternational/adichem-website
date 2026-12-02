import type { AdminLoginViewProps } from "./types";
import "./Admin.css";

export function AdminLoginDesktop(props: AdminLoginViewProps) {
  return (
    <div className="admin-page">
      <div className="admin-login">
        <div className="admin-card admin-card--pad">
          <h1>{props.copy.title}</h1>
          {!props.configured ? (
            <p className="admin-muted">{props.copy.missingConfig}</p>
          ) : (
            <form
              className="admin-form"
              onSubmit={(e) => {
                e.preventDefault();
                props.onSubmit();
              }}
            >
              <label>
                {props.copy.email}
                <input
                  type="email"
                  autoComplete="username"
                  value={props.email}
                  onChange={(e) => props.onEmailChange(e.target.value)}
                  required
                />
              </label>
              <label>
                {props.copy.password}
                <input
                  type="password"
                  autoComplete="current-password"
                  value={props.password}
                  onChange={(e) => props.onPasswordChange(e.target.value)}
                  required
                />
              </label>
              {props.error ? <p className="admin-error">{props.error}</p> : null}
              <button className="admin-btn admin-btn--primary" type="submit" disabled={props.submitting}>
                {props.copy.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
