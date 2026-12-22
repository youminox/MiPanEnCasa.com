"use client";

import { useEffect, useState } from "react";
import {
  AMAZON_REGION_EVENT,
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { trackAmazonAffiliateClick } from "@/lib/chat-constants";

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label = "Ver precio en Amazon",
  articleSlug,
  productTitle,
  cluster,
  variant = "primary",
}: {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
  label?: string;
  articleSlug?: string;
  productTitle?: string;
  cluster?: string;
  variant?: "primary" | "compact";
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ region?: AmazonStoreRegion }>).detail;
      if (detail?.region === "ES" || detail?.region === "US") {
        setRegion(detail.region);
      }
    };
    window.addEventListener(AMAZON_REGION_EVENT, handler);
    return () => window.removeEventListener(AMAZON_REGION_EVENT, handler);
  }, []);

  const href = buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);
  const storeTag = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      data-magnetic
      onClick={() =>
        trackAmazonAffiliateClick({
          articleSlug,
          productTitle: productTitle || label,
          cluster,
          targetUrl: href,
        })
      }
      className={
        variant === "compact"
          ? "shine inline-flex items-center justify-center gap-2 rounded-xl bg-[#b85d28] px-4 py-2.5 font-display text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#8f4318]"
          : "shine inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b85d28] to-[#d98a3c] px-5 py-3.5 font-display text-sm font-extrabold text-white shadow-md transition-all hover:brightness-105 sm:w-auto"
      }
    >
      <span>{label}</span>
      <span className="rounded-md bg-black/20 px-1.5 py-0.5 font-mono text-[10px] font-bold">
        {storeTag} ↗
      </span>
    </a>
  );
}
