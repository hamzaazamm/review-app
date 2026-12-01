import { Badge, BlockStack, Button, Card, Icon, InlineGrid, InlineStack, Text } from "@shopify/polaris";
import PropTypes from "prop-types";
import { ChevronLeftIcon, ChevronRightIcon } from "@shopify/polaris-icons";
import { useEffect, useRef, useState } from "react";

const ICON_STYLES = [
  { bg: "linear-gradient(135deg, #dbeafe, #eff6ff)", tone: "interactive" },
  { bg: "linear-gradient(135deg, #d1fae5, #f0fdf4)", tone: "success" },
  { bg: "linear-gradient(135deg, #ede9fe, #f5f3ff)", tone: "magic" },
];

function injectStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById("app-promo-styles")) return;
  const s = document.createElement("style");
  s.id = "app-promo-styles";
  s.textContent = `
    @keyframes promo-shimmer {
      0% { background-position: -400px 0; }
      100% { background-position: 400px 0; }
    }
    .promo-arrow {
      opacity: 0;
      transform: translateY(-50%) scale(0.85);
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .promo-carousel:hover .promo-arrow {
      opacity: 1;
      transform: translateY(-50%) scale(1);
    }
    .promo-arrow:hover {
      background: #fff !important;
      box-shadow: 0 4px 16px rgba(0,0,0,0.2) !important;
    }
    .promo-dot {
      transition: all 0.2s ease;
    }
    .promo-dot:hover {
      transform: scale(1.3);
    }
  `;
  document.head.appendChild(s);
}

export default function AppPromoCard({ app }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState({});
  const [autoSlideRetry, setAutoSlideRetry] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);
  const autoSlideTimerRef = useRef(null);

  useEffect(() => { injectStyles(); }, []);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const total = app.slides.length;
  const currentSlideSrc = app.slides[currentSlide];
  const nextSlide = (currentSlide + 1) % total;
  const currentSlideReady = loadedSlides[currentSlideSrc] === true;

  const markSlideLoaded = (src) => {
    setLoadedSlides((previous) => (
      previous[src] ? previous : { ...previous, [src]: true }
    ));
  };

  const clearAutoSlideTimer = () => {
    if (!autoSlideTimerRef.current) return;
    window.clearTimeout(autoSlideTimerRef.current);
    autoSlideTimerRef.current = null;
  };

  const goTo = (idx) => {
    clearAutoSlideTimer();
    setCurrentSlide(((idx % total) + total) % total);
  };

  useEffect(() => {
    if (!isVisible) return undefined;

    const preloaders = app.slides.map((src) => {
      const image = new Image();
      image.onload = () => markSlideLoaded(src);
      image.onerror = () => markSlideLoaded(src);
      image.src = src;
      return image;
    });

    return () => {
      preloaders.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [app.slides, isVisible]);

  useEffect(() => {
    if (!isVisible || !currentSlideReady || total <= 1) return undefined;

    clearAutoSlideTimer();
    autoSlideTimerRef.current = window.setTimeout(() => {
      const next = (currentSlide + 1) % total;
      const nextSrc = app.slides[next];

      if (loadedSlides[nextSrc]) {
        setCurrentSlide(next);
        return;
      }

      setAutoSlideRetry((retry) => retry + 1);
    }, 1500);

    return clearAutoSlideTimer;
  }, [app.slides, autoSlideRetry, currentSlide, currentSlideReady, isVisible, loadedSlides, total]);

  return (
    <div ref={cardRef}>
      <Card padding="100">

        {/* ── Header ─────────────────────────────────────── */}
        <div style={{
          padding: "20px 20px 18px",
          background: "linear-gradient(160deg, #f8f9ff 0%, #f3f4f6 100%)",
          borderBottom: "1px solid var(--p-color-border-subdued)",
          borderRadius: "var(--p-border-radius-300) var(--p-border-radius-300) 0 0",
        }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 0 }}>
              {/* Logo */}
              <div style={{
                width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                background: "#fff",
                border: "1px solid var(--p-color-border)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.09)",
                display: "flex", alignItems: "center", justifyContent: "center",
                overflow: "hidden",
              }}>
                <img
                  src={app.logo}
                  alt={`${app.name} logo`}
                  loading="lazy"
                  style={{ width: 48, height: 48, objectFit: "contain" }}
                />
              </div>

              {/* Name + status */}
              <BlockStack gap="100">
                <Text variant="headingMd" as="h2">{app.name}</Text>
                <InlineStack gap="150" blockAlign="center">
                  <div style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: "#10b981", flexShrink: 0,
                  }} />
                  <Text as="span" variant="bodySm" tone="subdued">Available on Shopify</Text>
                </InlineStack>
              </BlockStack>
            </div>

            <div style={{ flexShrink: 0 }}>
              <Badge tone="info">Recommended</Badge>
            </div>
          </div>
        </div>

        {/* ── Body ───────────────────────────────────────── */}
        <div style={{ padding: "16px 20px 40px" }}>
          <BlockStack gap="500">

            {/* Carousel */}
            <div
              className="promo-carousel"
              style={{
                position: "relative", height: 280,
                borderRadius: 12, overflow: "hidden",
                background: "var(--p-color-bg-surface-secondary)",
                boxShadow: "inset 0 0 0 1px var(--p-color-border-subdued)",
              }}
            >
              {/* Shimmer skeleton */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%)",
                backgroundSize: "800px 100%",
                animation: !currentSlideReady ? "promo-shimmer 1.6s infinite linear" : "none",
                opacity: currentSlideReady ? 0 : 1,
                transition: "opacity 0.3s ease",
                pointerEvents: "none",
              }} />

              {/* Slide image */}
              {isVisible && (
                <img
                  key={currentSlide}
                  src={currentSlideSrc}
                  alt={`${app.name} screenshot ${currentSlide + 1}`}
                  loading="eager"
                  onLoad={() => markSlideLoaded(currentSlideSrc)}
                  onError={() => markSlideLoaded(currentSlideSrc)}
                  style={{
                    width: "100%", height: "100%", objectFit: "contain",
                    opacity: currentSlideReady ? 1 : 0,
                    transition: "opacity 0.35s ease",
                  }}
                />
              )}

              {/* Silent next-slide preload */}
              {isVisible && (
                <img src={app.slides[nextSlide]} alt="" aria-hidden="true"
                  onLoad={() => markSlideLoaded(app.slides[nextSlide])}
                  onError={() => markSlideLoaded(app.slides[nextSlide])}
                  style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }}
                />
              )}

              {/* Slide counter */}
              <div style={{
                position: "absolute", top: 10, right: 12,
                background: "rgba(0,0,0,0.45)", backdropFilter: "blur(6px)",
                borderRadius: 20, padding: "3px 10px",
              }}>
                <Text variant="bodySm" as="span">
                  <span style={{ color: "#fff", fontSize: 11, fontWeight: 600, letterSpacing: "0.02em" }}>
                    {currentSlide + 1} / {total}
                  </span>
                </Text>
              </div>

              {/* Left arrow */}
              <button
                type="button"
                className="promo-arrow"
                onClick={() => goTo(currentSlide - 1)}
                style={{
                  position: "absolute", left: 10, top: "50%",
                  width: 34, height: 34, borderRadius: "50%",
                  background: "rgba(255,255,255,0.88)",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.18)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", border: "none", padding: 0, zIndex: 1,
                }}
              >
                <Icon source={ChevronLeftIcon} />
              </button>

              {/* Right arrow */}
              <button
                type="button"
                className="promo-arrow"
                onClick={() => goTo(currentSlide + 1)}
                style={{
                  position: "absolute", right: 10, top: "50%",
                  width: 34, height: 34, borderRadius: "50%",
                  background: "rgba(255,255,255,0.88)",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.18)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", border: "none", padding: 0, zIndex: 1,
                }}
              >
                <Icon source={ChevronRightIcon} />
              </button>

              {/* Dots */}
              <div style={{
                position: "absolute", bottom: 12, left: "50%",
                transform: "translateX(-50%)",
                display: "flex", gap: 6, alignItems: "center",
              }}>
                {app.slides.map((_, i) => (
                  <button
                    type="button"
                    key={i}
                    className="promo-dot"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${app.name} screenshot ${i + 1}`}
                    style={{
                      width: i === currentSlide ? 20 : 7,
                      height: 7,
                      borderRadius: 4,
                      cursor: "pointer",
                      border: "none",
                      padding: 0,
                      background: i === currentSlide
                        ? "#303030"
                        : "rgba(0,0,0,0.25)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Feature highlights */}
            <InlineGrid columns={3} gap="400">
              {app.features.map((feature, i) => (
                <BlockStack key={feature.title} gap="200">
                  <InlineStack gap="300" blockAlign="center" wrap={false}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: ICON_STYLES[i % 3].bg,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <Icon source={feature.icon} tone={ICON_STYLES[i % 3].tone} />
                    </div>
                    <Text as="p" variant="bodyMd" fontWeight="semibold">{feature.title}</Text>
                  </InlineStack>
                  <Text as="p" variant="bodySm" tone="subdued">{feature.description}</Text>
                </BlockStack>
              ))}
            </InlineGrid>

            {/* CTA */}
            <div style={{ paddingTop: 4 }}>
              <Button variant="primary" size="large" fullWidth url={app.ctaUrl} external>
                Install app
              </Button>
            </div>

          </BlockStack>
        </div>

      </Card>
    </div>
  );
}

AppPromoCard.propTypes = {
  app: PropTypes.shape({
    name: PropTypes.string.isRequired,
    logo: PropTypes.string.isRequired,
    ctaUrl: PropTypes.string.isRequired,
    slides: PropTypes.arrayOf(PropTypes.string).isRequired,
    features: PropTypes.arrayOf(PropTypes.shape({
      icon: PropTypes.elementType,
      label: PropTypes.string,
      description: PropTypes.string,
    })).isRequired,
  }).isRequired,
};
