import type { NewsDetailViewProps } from "./types";
import "./News.css";

export function NewsDetailDesktop(props: NewsDetailViewProps) {
  if (props.isLoading) {
    return (
      <main className="news-page">
        <p className="news-state news-state--loading">{props.loading}</p>
      </main>
    );
  }

  if (props.notFound) {
    return (
      <main className="news-page">
        <button type="button" className="news-back" onClick={props.onBack}>
          {props.backToList}
        </button>
        <h1>{props.notFoundTitle}</h1>
        <p className="news-state">{props.notFoundBody}</p>
      </main>
    );
  }

  return (
    <main className="news-page">
      <button type="button" className="news-back" onClick={props.onBack}>
        {props.backToList}
      </button>
      {props.coverUrl ? (
        <img className="news-detail__cover" src={props.coverUrl} alt="" />
      ) : null}
      <h1>{props.title}</h1>
      <div className="news-detail__meta">
        {[props.categoryName, props.dateLabel, props.readTimeLabel].filter(Boolean).join(" · ")}
      </div>
      {props.excerpt ? <p className="news-page__lead">{props.excerpt}</p> : null}
      <div
        className="news-detail__body"
        dangerouslySetInnerHTML={{ __html: props.bodyHtml }}
      />
    </main>
  );
}
