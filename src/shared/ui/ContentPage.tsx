import "./ContentPage.css";

type ContentPageProps = {
  title: string;
  body: string;
  isMobile?: boolean;
};

export function ContentPage({ title, body, isMobile = false }: ContentPageProps) {
  return (
    <main className="content-page">
      <div className={`content-page__shell ${isMobile ? "content-page__shell--mobile" : ""}`}>
        <h1>{title}</h1>
        <p>{body}</p>
      </div>
    </main>
  );
}
