import { Box } from "@shopify/polaris";

export function RouteLoadingSkeleton() {
  const star = "\u2605";

  return (
    <Box padding="800">
      <style>{`
        @keyframes spark-route-star-wave {
          0%, 100% {
            color: #d8b4fe;
            opacity: 0.45;
            transform: translateY(0) scale(0.92);
          }
          35%, 65% {
            color: #7c3aed;
            opacity: 1;
            transform: translateY(-5px) scale(1.08);
          }
        }

        .spark-route-loader-star {
          display: inline-block;
          color: var(--p-color-text-disabled);
          font-size: clamp(34px, 5vw, 56px);
          line-height: 1;
          animation: spark-route-star-wave 1.35s ease-in-out infinite;
          text-shadow: 0 10px 24px rgba(124, 58, 237, 0.22);
        }

        .spark-route-loader-star:nth-child(1) { animation-delay: 0s; }
        .spark-route-loader-star:nth-child(2) { animation-delay: 0.12s; }
        .spark-route-loader-star:nth-child(3) { animation-delay: 0.24s; }
        .spark-route-loader-star:nth-child(4) { animation-delay: 0.36s; }
        .spark-route-loader-star:nth-child(5) { animation-delay: 0.48s; }

        @media (prefers-reduced-motion: reduce) {
          .spark-route-loader-star {
            animation: none;
            color: #7c3aed;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
      <div
        aria-label="Loading page"
        role="status"
        style={{
          minHeight: "70vh",
          display: "grid",
          placeItems: "center",
        }}
      >
        <div
          style={{
            width: "min(360px, 100%)",
            padding: "34px 28px",
            borderRadius: 20,
            border: "1px solid var(--p-color-border)",
            background: "var(--p-color-bg-surface)",
            boxShadow: "var(--p-shadow-200)",
            textAlign: "center",
          }}
        >
          <span className="spark-route-loader-star">{star}</span>
          <span className="spark-route-loader-star">{star}</span>
          <span className="spark-route-loader-star">{star}</span>
          <span className="spark-route-loader-star">{star}</span>
          <span className="spark-route-loader-star">{star}</span>
        </div>
      </div>
    </Box>
  );
}
