import type { AdminForbiddenViewProps } from "./types";
import "./Admin.css";

export function AdminForbiddenDesktop(props: AdminForbiddenViewProps) {
  return (
    <div className="admin-page">
      <div className="admin-login">
        <div className="admin-card admin-card--pad">
          <h1>{props.title}</h1>
          <p className="admin-muted">{props.body}</p>
          <button className="admin-btn admin-btn--primary" type="button" onClick={props.onBack}>
            {props.backLogin}
          </button>
        </div>
      </div>
    </div>
  );
}
