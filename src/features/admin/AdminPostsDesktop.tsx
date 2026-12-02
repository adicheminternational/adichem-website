import type { AdminPostsViewProps } from "./types";
import "./Admin.css";

export function AdminPostsDesktop(props: AdminPostsViewProps) {
  return (
    <div className="admin-page-pad">
      <div className="admin-list-sticky">
        <div className="admin-list-sticky__row">
          <h1>{props.title}</h1>
          <button type="button" className="admin-btn admin-btn--primary" onClick={props.onCreate}>
            {props.createLabel}
          </button>
        </div>
        <div className="admin-filters" role="tablist" aria-label={props.filterLabel}>
          {props.statusFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={
                props.statusFilter === filter.id ? "admin-filter is-active" : "admin-filter"
              }
              onClick={() => props.onStatusFilterChange(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {props.loadingPosts ? (
        <p className="admin-muted">{props.loading}</p>
      ) : props.posts.length === 0 ? (
        <div className="admin-card admin-empty">
          <p className="admin-muted">{props.empty}</p>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{props.columns.title}</th>
                <th>{props.columns.status}</th>
                <th>{props.columns.updated}</th>
                <th>{props.columns.actions}</th>
              </tr>
            </thead>
            <tbody>
              {props.posts.map((post) => (
                <tr key={post.id}>
                  <td>
                    <strong>{post.title || post.slug}</strong>
                    <div className="admin-muted">/{post.slug}</div>
                  </td>
                  <td>
                    <span className={`admin-status admin-status--${post.status}`}>
                      {props.statusLabels[post.status] ?? post.status}
                    </span>
                  </td>
                  <td>{new Date(post.updated_at).toLocaleString()}</td>
                  <td>
                    <div className="admin-actions">
                      <button type="button" onClick={() => props.onEdit(post.id)}>
                        {props.editLabel}
                      </button>
                      <button
                        type="button"
                        className="admin-btn--danger"
                        onClick={() => props.onDelete(post.id)}
                      >
                        {props.deleteLabel}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
