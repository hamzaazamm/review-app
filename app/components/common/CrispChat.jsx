import { useEffect } from "react";

const CRISP_SCRIPT_ID = "crisp-chat-script";

export default function CrispChat({ websiteId }) {
  useEffect(() => {
    if (!websiteId) return;
    if (typeof window === "undefined") return;

    window.$crisp = window.$crisp || [];
    window.CRISP_WEBSITE_ID = websiteId;

    if (document.getElementById(CRISP_SCRIPT_ID)) return;

    const script = document.createElement("script");
    script.id = CRISP_SCRIPT_ID;
    script.type = "text/javascript";
    script.src = "https://client.crisp.chat/l.js";
    script.async = true;

    document.head.appendChild(script);
  }, [websiteId]);

  return null;
}