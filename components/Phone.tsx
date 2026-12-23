import Image from "next/image";
import type { Shot } from "@/data/works";

type Props = {
  shot: Shot;
  sizes: string;
  eager?: boolean;
  /** 隣にテキストの説明がある場合など、装飾として扱うとき */
  decorative?: boolean;
  className?: string;
};

export function Phone({ shot, sizes, eager, decorative, className = "" }: Props) {
  const landscape = shot.image.width > shot.image.height;
  return (
    <div className={`phone ${landscape ? "phone-landscape" : ""} ${className}`}>
      <Image
        src={shot.image}
        alt={decorative ? "" : shot.caption}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        draggable={false}
        className="phone-screen"
      />
    </div>
  );
}
