import type { FaqViewProps } from "./types";
import "./Faq.css";

export function FaqMobile(props: FaqViewProps) {
  return (
    <main className="faq-page">
      <div className="faq-page__shell faq-page__shell--mobile">
        <div className="faq-page__intro">
          <h1>{props.title}</h1>
          <p>{props.body}</p>
        </div>

        <div className="faq-page__filters" role="tablist" aria-label={props.title}>
          <button
            type="button"
            className={`faq-page__filter ${props.activeCategoryId === "all" ? "is-active" : ""}`}
            onClick={() => props.onSelectCategory("all")}
          >
            {props.allLabel}
          </button>
          {props.categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`faq-page__filter ${props.activeCategoryId === category.id ? "is-active" : ""}`}
              onClick={() => props.onSelectCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="faq-page__list">
          {props.visibleItems.map((item) => {
            const isOpen = props.openItemId === item.id;
            return (
              <article key={item.id} className="faq-page__item">
                <button
                  type="button"
                  className="faq-page__question"
                  aria-expanded={isOpen}
                  aria-label={isOpen ? props.closeLabel : props.openLabel}
                  onClick={() => props.onToggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen ? (
                  <div className="faq-page__answer">
                    {item.answer.map((paragraph, index) => (
                      <p key={`${item.id}-${index}`}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>

        <section className="faq-page__contact">
          <h2>{props.contactTitle}</h2>
          <p>{props.contactBody}</p>
          <button type="button" className="faq-page__contact-cta" onClick={props.onContactClick}>
            {props.contactCta}
          </button>
        </section>
      </div>
    </main>
  );
}
