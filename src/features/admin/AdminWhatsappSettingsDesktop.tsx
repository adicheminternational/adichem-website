import type { AdminWhatsappSettingsViewProps } from "./types";
import "./Admin.css";

export function AdminWhatsappSettingsDesktop(props: AdminWhatsappSettingsViewProps) {
  const c = props.copy;

  if (props.loading) {
    return (
      <div className="admin-page-pad">
        <p className="admin-muted" aria-busy>
          {c.loading}
        </p>
      </div>
    );
  }

  return (
    <div className="admin-page-pad">
      <div className="admin-wa-wrap">
        <header className="admin-wa-hero">
          <h1>{c.title}</h1>
          <p className="admin-muted">{c.intro}</p>
        </header>

        {props.error ? <p className="admin-error">{props.error}</p> : null}
        {props.notice ? <p className="admin-success">{props.notice}</p> : null}

        <div className="admin-wa-card">
          <div className="admin-wa-toggle">
            <div>
              <label htmlFor="wa-enabled" className="admin-wa-toggle__label">
                {c.enabled}
              </label>
              <p className="admin-muted admin-wa-hint">{c.enabledHint}</p>
            </div>
            <input
              id="wa-enabled"
              type="checkbox"
              className="admin-wa-switch"
              checked={props.isEnabled}
              onChange={(e) => props.onEnabledChange(e.target.checked)}
              aria-label={c.enabled}
              disabled={props.saving}
            />
          </div>

          <label className="admin-form" htmlFor="wa-phone">
            {c.phone}
            <div className="admin-wa-phone">
              <span className="admin-wa-phone__cc" aria-hidden>
                +62
              </span>
              <input
                id="wa-phone"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="8157188879"
                value={props.phoneNationalInput}
                onChange={(e) => props.onPhoneChange(e.target.value)}
                disabled={props.saving}
                aria-describedby="wa-phone-hint"
              />
            </div>
          </label>
          <p id="wa-phone-hint" className="admin-muted admin-wa-hint">
            {c.phoneHint}
          </p>

          <label className="admin-form" htmlFor="wa-prefill">
            {c.prefill}
            <textarea
              id="wa-prefill"
              rows={4}
              maxLength={2000}
              value={props.prefill}
              onChange={(e) => props.onPrefillChange(e.target.value)}
              disabled={props.saving}
            />
          </label>
          <p className="admin-muted admin-wa-hint">{c.prefillHint}</p>

          <button
            type="button"
            className="admin-btn admin-btn--primary"
            disabled={props.saving}
            onClick={props.onSave}
          >
            {props.saving ? c.saving : c.save}
          </button>
        </div>
      </div>
    </div>
  );
}
