"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2400);
  };
  return (
    <button type="button" onClick={copy} className="btn btn-line">
      <span aria-live="polite">
        {status === "copied" ? "コピーしました" : status === "failed" ? "コピーできませんでした" : "アドレスをコピー"}
      </span>
    </button>
  );
}
