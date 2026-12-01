export function SettingsLoadingBar() {
  return (
    <>
      <style>{`
        @keyframes _spark_bar {
          0%   { transform: translateX(-150%); }
          100% { transform: translateX(600%); }
        }
      `}</style>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, overflow: "hidden", zIndex: 50 }}>
        <div style={{
          height: "100%",
          width: "20%",
          background: "linear-gradient(90deg, transparent, var(--p-color-bg-fill-magic) 50%, transparent)",
          animation: "_spark_bar 1.5s ease-in-out infinite",
        }} />
      </div>
    </>
  );
}
