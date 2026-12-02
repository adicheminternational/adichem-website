import { Button } from "../../shared/ui/Button";
import { PlaceholderImage } from "../../shared/ui/PlaceholderImage";
import { Price } from "../../shared/ui/Price";
import { SectionHeading } from "../../shared/ui/SectionHeading";
import { AditraxCarousel } from "./components/AditraxCarousel";
import { HeroProductCarousel } from "./components/HeroProductCarousel";
import { TrustIcon } from "./components/TrustIcon";
import "./Home.css";
import type { HomeViewProps } from "./types";

export function HomeMobile(props: HomeViewProps) {
  const activeGallery =
    props.gallery.find((item) => item.id === props.activeGalleryId) ?? props.gallery[0];

  return (
    <div className="home-page">
      <section className="home-hero" aria-label={props.hero.aria}>
        <PlaceholderImage
          label={props.hero.mediaLabel}
          tone="slate"
          ratio="hero"
          className="home-hero__media"
          showLabel={false}
        />
        <div className="home-hero__overlay" />
        <div className="home-hero__content home-hero__content--mobile">
          <div className="home-hero__copy">
            <p className="home-hero__kicker">{props.hero.kicker}</p>
            <h1>{props.hero.headline}</h1>
            <p className="home-hero__support">{props.hero.support}</p>
            <HeroProductCarousel
              slides={props.hero.products}
              label={props.hero.carouselLabel}
            />
            <div className="home-hero__actions">
              <Button variant="gold" onClick={props.onQuoteClick}>
                {props.hero.primaryCta}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  props.onWhatsAppClick();
                  window.open(props.whatsappHref, "_blank", "noopener,noreferrer");
                }}
              >
                {props.hero.secondaryCta}
              </Button>
            </div>
            <ul className="home-hero__proof">
              <li>{props.hero.proofSupply}</li>
              <li>{props.hero.proofConsult}</li>
              <li>{props.hero.proofSla}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="home-trust">
        <div className="home-shell">
          <div className="home-trust__grid">
            {props.trustItems.map((item) => (
              <article key={item.id} className="home-trust__item">
                <div className="home-trust__icon">
                  <TrustIcon icon={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="home-trust__cta">
            <Button variant="gold" onClick={props.onQuoteClick}>
              {props.trustWaCta}
            </Button>
          </div>
        </div>
      </section>

      <section className="home-categories" id="categories">
        <div className="home-shell">
          <SectionHeading
            title={props.categoriesSection.title}
            subtitle={props.categoriesSection.subtitleMobile}
            align="left"
          />
          <div className="home-categories__grid home-categories__grid--mobile">
            {props.categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className="home-category-card"
                onClick={() => props.onCategoryClick(category.id)}
              >
                <div className={`home-category-card__media${category.imageSrc ? " has-product" : ""}`}>
                  <PlaceholderImage
                    label={category.name}
                    tone={category.tone}
                    ratio="square"
                    showLabel={false}
                  />
                  {category.imageSrc ? (
                    <img
                      className={`home-category-card__product home-category-card__product--${category.id}`}
                      src={category.imageSrc}
                      alt={category.name}
                      loading="lazy"
                    />
                  ) : null}
                  <div className="home-category-card__body">
                    <span className="home-category-card__brand">ADICHEM</span>
                    <h3>{category.name}</h3>
                    {!category.imageSrc ? (
                      <span className="home-category-card__label">{category.label}</span>
                    ) : null}
                    <div className="home-category-card__lists">
                      <div>
                        <h4>{props.labels.functions}</h4>
                        <ul>
                          {category.functions.map((item) => (
                            <li key={item}>✓ {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4>{props.labels.effects}</h4>
                        <ul>
                          {category.effects.map((item) => (
                            <li key={item}>⚡ {item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  {category.imageSrc ? (
                    <div className="home-category-card__footer">
                      <span className="home-category-card__label">{category.label}</span>
                    </div>
                  ) : null}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="home-aditrax" id="aditrax">
        <div className="home-shell home-aditrax__grid home-aditrax__grid--mobile">
          <div className="home-aditrax__copy home-aditrax__copy--mobile">
            <p className="home-aditrax__eyebrow">{props.aditrax.eyebrow}</p>
            <div className="home-aditrax__title-row">
              <img
                className="home-aditrax__logo"
                src={props.aditrax.logoSrc}
                alt=""
                aria-hidden="true"
              />
              <h2>{props.aditrax.title}</h2>
            </div>
            <p className="home-aditrax__subtitle">{props.aditrax.subtitle}</p>
            <p className="home-aditrax__description">{props.aditrax.description}</p>
            <ul className="home-aditrax__features home-aditrax__features--mobile">
              {props.aditrax.features.map((feature) => (
                <li key={feature.id}>
                  <strong>{feature.title}</strong>
                  <span>{feature.body}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="home-aditrax__visual home-aditrax__visual--mobile">
            <AditraxCarousel
              slides={props.aditrax.slides}
              label={props.aditrax.carouselLabel}
            />
          </div>
          <a
            className="home-aditrax__store home-aditrax__store--mobile"
            href={props.aditrax.storeUrl}
            target="_blank"
            rel="noreferrer"
            onClick={props.onAditraxStoreClick}
          >
            <img
              className="home-aditrax__store-badge"
              src={props.aditrax.storeBadgeSrc}
              alt={props.aditrax.cta}
            />
          </a>
        </div>
      </section>

      <section className="home-clients" id="clients">
        <div className="home-shell">
          <SectionHeading title={props.clientsTitle} align="left" />
          <div className="home-clients__row home-clients__row--mobile">
            {props.clients.map((client) => (
              <div key={client.id} className="home-clients__item">
                <img
                  className="home-clients__logo"
                  src={client.logoSrc}
                  alt={client.name}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-gallery" aria-label={props.galleryAria}>
        <div className="home-shell">
          <img
            className="home-gallery__main"
            src={activeGallery?.imageSrc}
            alt={activeGallery?.label ?? props.labels.operations}
          />
          <div className="home-mobile-rail home-gallery__rail">
            {props.gallery.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`home-gallery__thumb ${item.id === props.activeGalleryId ? "is-active" : ""}`}
                onClick={() => props.onSelectGallery(item.id)}
                aria-label={item.label}
              >
                <img className="home-gallery__thumb-media" src={item.thumbSrc} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="home-mission" id="mission">
        <div className="home-shell home-mission__copy">
          <h2>{props.mission.title}</h2>
          <p className="home-mission__body">{props.mission.body}</p>
          <ul className="home-mission__values">
            {props.mission.values.map((value) => (
              <li key={value.id}>{value.label}</li>
            ))}
          </ul>
          <Button variant="gold" onClick={props.onDiscoverMore}>
            {props.mission.cta}
          </Button>
        </div>
      </section>

      <section className="home-featured" id="featured">
        <div className="home-shell">
          <SectionHeading
            title={props.featuredSection.title}
            subtitle={props.featuredSection.subtitleMobile}
            align="left"
          />
          <div className="home-featured__grid home-featured__grid--mobile">
            {props.featuredProducts.map((product, index) => (
              <article key={product.id} className="home-product-card">
                <div className={`home-product-card__media home-product-card__media--${product.tone}`}>
                  <PlaceholderImage
                    label={product.name}
                    tone={product.tone}
                    ratio="square"
                    showLabel={false}
                  />
                  <img
                    className={`home-product-card__product home-product-card__product--tilt-${(index % 3) + 1}`}
                    src={product.imageSrc}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>
                <div className="home-product-card__body">
                  <h3>{product.name}</h3>
                  <p className="home-product-card__blurb">{product.blurb}</p>
                  <Price price={product.price} compareAt={product.compareAt} />
                  <Button variant="forest" size="sm" onClick={() => props.onAddToCart(product.id)}>
                    {props.labels.addToCart}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-insights" id="insights">
        <div className="home-shell">
          <SectionHeading
            title={props.insightsSection.title}
            tone="light"
            align="left"
            subtitle={props.insightsSection.subtitleMobile}
          />
          <div className="home-insights__grid">
            {props.insights.map((insight) => (
              <button
                key={insight.id}
                type="button"
                className="home-insight-card"
                onClick={() => props.onInsightClick(insight.id)}
              >
                <img
                  className="home-insight-card__media"
                  src={insight.imageSrc}
                  alt={insight.title}
                  loading="lazy"
                />
                <div className="home-insight-card__body">
                  <p className="home-insight-card__meta">
                    {insight.author} · {insight.dateLabel}
                  </p>
                  <h3>{insight.title}</h3>
                  <p>{insight.excerpt}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="home-membership" id="membership">
        <PlaceholderImage
          label={props.labels.membershipMedia}
          tone="slate"
          ratio="wide"
          className="home-membership__media"
          showLabel={false}
        />
        <div className="home-membership__overlay" />
        <div className="home-membership__copy">
          <h2>{props.membership.title}</h2>
          <p>{props.membership.body}</p>
          <Button variant="gold" onClick={props.onMembershipClick}>
            {props.membership.cta}
          </Button>
        </div>
      </section>
    </div>
  );
}
