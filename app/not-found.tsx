import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap flex min-h-[80svh] flex-col items-start justify-center">
      <h1 className="section-title">ページが見つかりません</h1>
      <p className="mt-5 text-mist">URLが変わったか、削除された可能性があります。</p>
      <Link href="/" className="btn btn-solid mt-8">
        トップへ戻る
      </Link>
    </main>
  );
}
