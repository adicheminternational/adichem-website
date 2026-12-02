import { TiptapEditor } from "./components/TiptapEditor";
import type { AdminEditorViewProps } from "./types";
import "./Admin.css";

export function AdminPostEditorDesktop(props: AdminEditorViewProps) {
  const c = props.copy;
  const statusLabel =
    props.draft.status === "published"
      ? c.statusPublished
      : props.draft.status === "scheduled"
        ? c.statusScheduled
        : props.draft.status === "archived"
          ? c.statusArchived
          : c.statusDraft;

  return (
    <div className="admin-page-pad admin-page-pad--editor">
      <div className="admin-editor-wrap">
        <div className="admin-editor-top">
          <div>
            <button type="button" className="admin-btn" onClick={props.onBack}>
              {c.back}
            </button>
            <h1>{props.isNew ? c.titleNew : c.titleEdit}</h1>
          </div>
          {props.viewOnSiteHref ? (
            <a
              className="admin-btn admin-btn--primary"
              href={props.viewOnSiteHref}
              target="_blank"
              rel="noreferrer"
            >
              {c.viewOnSite}
            </a>
          ) : null}
        </div>

        {props.error ? <p className="admin-error">{props.error}</p> : null}

        <div className="admin-editor-grid">
          <div className="admin-editor-main">
            <label className="admin-form">
              {c.titleLabel}
              <input value={props.draft.title} onChange={(e) => props.onTitleChange(e.target.value)} />
            </label>
            <label className="admin-form">
              {c.excerptLabel}
              <textarea
                value={props.draft.excerpt}
                onChange={(e) => props.onChange({ excerpt: e.target.value })}
              />
            </label>
            <div className="admin-editor-body">
              <div className="admin-muted" style={{ marginBottom: "0.4rem" }}>
                {c.bodyLabel}
              </div>
              <TiptapEditor
                value={props.draft.body_json}
                onChange={(doc) => props.onChange({ body_json: doc })}
                uploadUserId={props.userId}
                disabled={props.saving}
                placeholder={c.tipTap.placeholder}
                toolbarLabels={c.tipTap}
                mountKey={props.draft.id ?? "new"}
                internalTargets={props.internalLinkTargets}
              />
            </div>
            <div className="admin-actions admin-actions--editor">
              <button
                type="button"
                className="admin-btn"
                disabled={props.saving}
                onClick={props.onSaveDraft}
              >
                {props.saving ? c.saving : c.saveDraft}
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--primary"
                disabled={props.saving}
                onClick={props.onPublish}
              >
                {props.saving ? c.saving : c.publish}
              </button>
              <button
                type="button"
                className="admin-btn"
                disabled={props.saving}
                onClick={props.onSchedule}
              >
                {props.saving ? c.saving : c.saveScheduled}
              </button>
              <button
                type="button"
                className="admin-btn"
                disabled={props.saving}
                onClick={props.onArchive}
              >
                {props.saving ? c.saving : c.archive}
              </button>
              {!props.isNew ? (
                <button
                  type="button"
                  className="admin-btn admin-btn--danger"
                  disabled={props.saving}
                  onClick={props.onDelete}
                >
                  {c.delete}
                </button>
              ) : null}
            </div>
          </div>

          <aside className="admin-editor-aside">
            <div className="admin-aside-section">
              <h2>{c.sectionPublish}</h2>
              <div className="admin-field-stack">
                <label className="admin-form" title={c.slugHint}>
                  {c.slug}
                  <input
                    value={props.draft.slug}
                    onChange={(e) => props.onSlugChange(e.target.value)}
                  />
                </label>
                <div className="admin-form" title={c.statusHint}>
                  <span>{c.status}</span>
                  <p className="admin-status-readonly">{statusLabel}</p>
                </div>
              </div>
            </div>

            <div className="admin-aside-section">
              <h2>{c.sectionMeta}</h2>
              <div className="admin-field-stack">
                <label className="admin-check">
                  <input
                    type="checkbox"
                    checked={props.draft.featured}
                    onChange={(e) => props.onChange({ featured: e.target.checked })}
                  />
                  {c.featured}
                </label>
                <label className="admin-form">
                  {c.category}
                  <select
                    value={props.draft.category_id ?? ""}
                    onChange={(e) => props.onChange({ category_id: e.target.value || null })}
                  >
                    <option value="">—</option>
                    {props.categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name_id}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="admin-aside-section">
              <h2>{c.sectionCover}</h2>
              <div className="admin-field-stack">
                {props.coverPreview ? (
                  <div className="admin-cover-block">
                    <img className="admin-cover-preview" src={props.coverPreview} alt="" />
                    <button
                      type="button"
                      className="admin-btn admin-btn--danger"
                      onClick={props.onClearCover}
                    >
                      {c.clearCover}
                    </button>
                  </div>
                ) : null}
                <label className="admin-btn admin-btn--block">
                  {c.uploadCover}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (file) props.onUploadCover(file);
                    }}
                  />
                </label>
                <label className="admin-form">
                  {c.coverUrl}
                  <input
                    value={props.draft.cover_image_url ?? ""}
                    onChange={(e) =>
                      props.onChange({
                        cover_image_url: e.target.value.trim() || null,
                        cover_image_path: e.target.value.trim()
                          ? null
                          : props.draft.cover_image_path,
                      })
                    }
                  />
                </label>
                <label className="admin-form" title={c.publishedAtHint}>
                  {c.publishedAt}
                  <input
                    type="datetime-local"
                    value={props.publishedAtLocal}
                    onChange={(e) => props.onPublishedAtLocalChange(e.target.value)}
                  />
                </label>
                <label className="admin-form" title={c.scheduledAtHint}>
                  {c.scheduledAt}
                  <input
                    type="datetime-local"
                    value={props.scheduledAtLocal}
                    onChange={(e) => props.onScheduledAtLocalChange(e.target.value)}
                  />
                </label>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
