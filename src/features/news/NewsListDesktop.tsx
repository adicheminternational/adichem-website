import type { NewsListViewProps } from "./types";
import "./News.css";

export function NewsListDesktop(props: NewsListViewProps) {
  return (
    <main className="news-page">
      <h1>{props.title}</h1>
      <p className="news-page__lead">{props.subtitle}</p>
      {props.isLoading ? (
        <p className="news-state news-state--loading">{props.loading}</p>
      ) : props.posts.length === 0 ? (
        <p className="news-state">{props.empty}</p>
      ) : (
        <div className="news-grid">
          {props.posts.map((post) => (
            <button
              key={post.id}
              type="button"
              className="news-card"
              onClick={() => props.onOpenPost(post.slug)}
            >
              {post.coverUrl ? (
                <img className="news-card__media" src={post.coverUrl} alt="" />
              ) : (
                <div className="news-card__media" />
              )}
              <div className="news-card__body">
                <div className="news-card__meta">
                  {[post.categoryName, post.dateLabel].filter(Boolean).join(" · ")}
                </div>
                <h2 className="news-card__title">{post.title}</h2>
                <p className="news-card__excerpt">{post.excerpt}</p>
                <span className="news-card__cta">{props.readMore}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </main>
  );
}
