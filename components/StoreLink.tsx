import type { Work } from "@/data/works";

export function StoreLink({ work }: { work: Work }) {
  return (
    <a
      href={work.appStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${work.name}をApp Storeで見る（新しいタブで開きます）`}
      className="btn btn-solid"
    >
      App Storeで見る
      <svg aria-hidden viewBox="0 0 12 12" className="size-3">
        <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </a>
  );
}
