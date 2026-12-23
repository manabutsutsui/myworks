import type { StaticImageData } from "next/image";

import bookcalIcon from "@/public/app/bookcal/icon.png";
import bookcal1 from "@/public/app/bookcal/1.png";
import bookcal2 from "@/public/app/bookcal/2.png";
import bookcal3 from "@/public/app/bookcal/3.png";
import quizIcon from "@/public/app/english quiz/icon.png";
import quiz1 from "@/public/app/english quiz/1.png";
import quiz2 from "@/public/app/english quiz/2.png";
import readingIcon from "@/public/app/english reading/icon.png";
import reading1 from "@/public/app/english reading/1.png";
import reading2 from "@/public/app/english reading/2.png";
import greatIcon from "@/public/app/great man/icon.png";
import great1 from "@/public/app/great man/1.png";
import great2 from "@/public/app/great man/2.png";
import great3 from "@/public/app/great man/3.png";
import great4 from "@/public/app/great man/4.png";
import kokugoIcon from "@/public/app/japanese/icon.png";
import kokugo1 from "@/public/app/japanese/1.png";
import kokugo2 from "@/public/app/japanese/2.png";
import gendaiIcon from "@/public/app/modern Japanese/icon.png";
import gendai1 from "@/public/app/modern Japanese/1.png";
import gendai2 from "@/public/app/modern Japanese/2.png";
import syatekiIcon from "@/public/game/syateki/icon.png";
import syateki1 from "@/public/game/syateki/1.png";
import syateki2 from "@/public/game/syateki/2.png";
import syateki3 from "@/public/game/syateki/3.png";

export type Shot = { image: StaticImageData; caption: string };

export type Work = {
  slug: string;
  kind: "app" | "game";
  name: string;
  /** App Store での正式名称 */
  storeName: string;
  tagline: string;
  description: string;
  features: string[];
  /** 作品のテーマカラー。サイト内の色はすべてここから来る */
  color: string;
  icon: StaticImageData;
  /** 先頭の画像がトップページの3Dリングに表示される */
  shots: Shot[];
  category: string;
  price: string;
  releasedAt: string;
  appStoreUrl: string;
  termsUrl?: string;
  privacyUrl?: string;
};

export const works: Work[] = [
  {
    slug: "reading-calendar",
    kind: "app",
    name: "読書カレンダー",
    storeName: "読書記録/本棚 - 読書カレンダー",
    tagline: "読んだ本の表紙で、カレンダーが埋まる。",
    description:
      "その日の読書日記を書くと、本の表紙がカレンダーに並びます。何をいつ読んだかがひと目でわかり、本棚や統計からも振り返れます。",
    features: [
      "タイトル検索、バーコード、手入力で本を追加",
      "読んだ内容や感想を日記として保存",
      "読書日数や冊数を統計で確認",
      "テーマカラーとフォントを変更",
      "アカウント登録は不要。記録は端末内に保存",
    ],
    color: "#2b8cf0",
    icon: bookcalIcon,
    shots: [
      { image: bookcal1, caption: "読んだ本の表紙が並ぶカレンダー" },
      { image: bookcal2, caption: "その日の読書日記" },
      { image: bookcal3, caption: "登録した本が並ぶ本棚" },
    ],
    category: "ブック",
    price: "無料（アプリ内課金あり）",
    releasedAt: "2025年6月3日",
    appStoreUrl: "https://apps.apple.com/jp/app/id6746183055",
    termsUrl: "https://tsutsunoidoblog.com/book_diary_terms_of_service/",
    privacyUrl: "https://tsutsunoidoblog.com/bookdiary_privacy_policy/",
  },
  {
    slug: "great-figures",
    kind: "app",
    name: "偉人図鑑",
    storeName: "偉人図鑑 - クイズを解いて、自分だけの偉人図鑑を作成",
    tagline: "クイズに正解すると、偉人が図鑑に加わる。",
    description:
      "生涯や功績のヒントを読み、4つの選択肢から偉人を当てるクイズです。正解した人物は、肖像や名言、豆知識とともに自分の図鑑に登録されます。",
    features: [
      "1回10問の四択クイズ",
      "名言は原文つきで収録",
      "五十音順、新しい順、問題順に並べ替え",
      "集めた偉人の名言を日替わりで表示するウィジェット",
    ],
    color: "#d3ab62",
    icon: greatIcon,
    shots: [
      { image: great1, caption: "クイズを解いて図鑑を作成" },
      { image: great2, caption: "解説、名言、豆知識を収録" },
      { image: great3, caption: "偉人の詳細ページ" },
      { image: great4, caption: "買い切りのアップグレード" },
    ],
    category: "教育",
    price: "無料（アプリ内課金あり）",
    releasedAt: "2026年2月10日",
    appStoreUrl: "https://apps.apple.com/jp/app/id6758904115",
    termsUrl: "https://tsutsunoidoblog.com/great-man-term-of-use/",
    privacyUrl: "https://tsutsunoidoblog.com/historicalfiguresquizprivacypolicy/",
  },
  {
    slug: "english-quiz",
    kind: "app",
    name: "英語四択クイズ",
    storeName: "英語四択クイズ - 英文法/英単語/英会話/英文読解",
    tagline: "毎日10問、四択で英語力を上げる。",
    description:
      "英文法、英単語、英会話、英文読解の4ジャンルから選んで解く四択クイズです。全1,000問のうち何問解いたかが、ホーム画面でわかります。",
    features: [
      "英文法300問、英単語300問",
      "英会話200問、英文読解200問",
      "ジャンルを混ぜて解けるランダム出題",
      "解いた問題数と進捗をグラフで表示",
    ],
    color: "#ffc928",
    icon: quizIcon,
    shots: [
      { image: quiz1, caption: "4つのジャンルと学習の進捗" },
      { image: quiz2, caption: "会話文の穴埋め問題" },
    ],
    category: "教育",
    price: "無料",
    releasedAt: "2026年10月16日",
    appStoreUrl: "https://apps.apple.com/jp/app/id6823264625",
    termsUrl: "https://tsutsunoidoblog.com/english_quiz_term_of_use/",
    privacyUrl: "https://tsutsunoidoblog.com/english_quiz_privacy_policy/",
  },
  {
    slug: "kokugo",
    kind: "app",
    name: "国語力問題集",
    storeName: "読解力、語彙力、文章力を鍛える四択クイズ - 国語力問題集",
    tagline: "読解力、語彙力、文章力を四択で鍛える。",
    description:
      "3つの分野を、それぞれ初級、中級、上級の3段階で練習できる問題集です。問題は1,000問以上。毎日10分から続けられます。",
    features: [
      "読解力、語彙力、文章力の3分野",
      "初級、中級、上級の3レベル",
      "間違えた問題に取り組める復習",
      "ランダム出題と統計",
    ],
    color: "#c0281f",
    icon: kokugoIcon,
    shots: [
      { image: kokugo1, caption: "分野とレベルを選ぶホーム画面" },
      { image: kokugo2, caption: "読解力の四択問題" },
    ],
    category: "教育",
    price: "無料",
    releasedAt: "2025年11月10日",
    appStoreUrl: "https://apps.apple.com/jp/app/id6754965724",
    termsUrl: "https://tsutsunoidoblog.com/japanese-terms-of-service/",
    privacyUrl: "https://tsutsunoidoblog.com/japanese-privacy-policy/",
  },
  {
    slug: "english-reading",
    kind: "app",
    name: "英語長文読解",
    storeName: "英語長文読解",
    tagline: "150語から500語へ、読める長さを伸ばす。",
    description:
      "レベル別の英語長文90本と、内容理解問題540問を収録しています。すべての設問に、本文のどこが根拠になるかを示す日本語の解説がつきます。",
    features: [
      "初級は約150語、中級は約300語、上級は約500語",
      "各レベル30本、1本につき5〜7問",
      "全問に日本語の解説つき",
      "表示言語を日本語と英語で切り替え",
      "初級はすべて無料",
    ],
    color: "#5360f5",
    icon: readingIcon,
    shots: [
      { image: reading1, caption: "レベルごとの学習の進捗" },
      { image: reading2, caption: "長文と内容理解問題" },
    ],
    category: "教育",
    price: "無料（アプリ内課金あり）",
    releasedAt: "2026年11月13日",
    appStoreUrl: "https://apps.apple.com/jp/app/id6828716617",
  },
  {
    slug: "gendaibun",
    kind: "app",
    name: "現代文",
    storeName: "論説文・小説文を解いて読解力を鍛えよう - 現代文",
    tagline: "文章を一本読み切って、設問に答える。",
    description:
      "ひとつのテーマの文章を読み、主題や内容、論理の流れを問う設問に答えます。採点はその場で終わり、間違えた設問にはすぐ再挑戦できます。",
    features: [
      "文章ごとに複数の選択式問題",
      "解答後すぐに正誤を表示",
      "ライトモードとダークモードに対応",
    ],
    color: "#e6e0d3",
    icon: gendaiIcon,
    shots: [
      { image: gendai1, caption: "課題文「読書の価値」" },
      { image: gendai2, caption: "主題や理由を問う設問" },
    ],
    category: "教育",
    price: "無料",
    releasedAt: "2026年5月30日",
    appStoreUrl: "https://apps.apple.com/jp/app/id6773627041",
  },
  {
    slug: "syateki",
    kind: "game",
    name: "射的",
    storeName: "射的 ~制限時間内に景品を打ち落とせ！~",
    tagline: "狙って、撃って、景品を棚から落とす。",
    description:
      "お祭りの屋台でおなじみの射的を、3Dで遊べるゲームです。景品が倒れたり落ちたりする動きは物理演算。落とした景品はコレクションに加わります。",
    features: [
      "ドラッグで狙い、発射ボタンで撃つだけの操作",
      "物理演算で倒れ、落ちる景品",
      "獲得した景品を3Dで眺められるコレクション",
      "BGMと効果音のオン・オフ",
    ],
    color: "#e23b2e",
    icon: syatekiIcon,
    shots: [
      { image: syateki1, caption: "屋台が並ぶ、夜の会場から始まる" },
      { image: syateki2, caption: "狙いを定めて、棚の景品を撃つ" },
      { image: syateki3, caption: "ステージが変わると、景品も変わる" },
    ],
    category: "ゲーム",
    price: "無料",
    releasedAt: "2026年9月29日",
    appStoreUrl: "https://apps.apple.com/jp/app/id6816583617",
  },
];

export const apps = works.filter((w) => w.kind === "app");
export const games = works.filter((w) => w.kind === "game");
