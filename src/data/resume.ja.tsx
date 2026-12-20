import { HomeIcon } from "lucide-react";
import { DATA } from "./resume";
import type { ResumeData } from "./types";

// Japanese version of the site's content (shown at /ja).
// The URL, photo, email and social links are taken from resume.tsx, so fill those in there.
// Fields left as "" (empty) are hidden on the page until you fill them in — search for TODO.

export const DATA_JA: ResumeData = {
  lang: "ja",
  name: "五味 永睦 Hisamu Gomi", // TODO (optional): add your name in kanji, e.g. "五味 ○○ (Hisamu Gomi)"
  initials: DATA.initials,
  url: DATA.url,
  location: "東京",
  locationLink: DATA.locationLink,
  headline: "Microsoft セキュリティ × ITコンサルティング × 日英バイリンガル",
  greeting: "Hisamu Gomi",
  description: "技術を理解し、課題を見つけ、人と人をつなぐ。",
  summary: `現在、東京都内のIT企業で、Microsoft 365関連のセキュリティプロジェクトやシステム開発の要件定義業務に携わっています。

Microsoft Entra IDやMicrosoft Purviewなどの技術的な知識に加え、お客様の業務を理解し、必要な機能や解決策を考えることを大切にしています。

また、海外での生活・大学経験を通じて培った英語力とコミュニケーション力を生かし、日本と海外をつなぐITプロジェクトにも関心があります。`,
  avatarUrl: DATA.avatarUrl,

  labels: {
    about: "自己紹介",
    strengths: "私の3つの強み",
    work: "業務経験",
    projectsPill: "プロジェクト",
    projectsTitle: "プロジェクト経験",
    skills: "スキル",
    education: "学歴・バックグラウンド",
    process: "仕事で大切にしていること",
    contactPill: "お問い合わせ",
    contactTitle: "Contact",
    email: "お問い合わせ",
    home: "ホーム",
    theme: "テーマ",
    switchLanguage: "English",
    switchLanguageHref: "/",
  },

  strengths: [
    {
      number: "01",
      title: "Microsoftセキュリティに関する知識と実務経験",
      tagline: "",
      description: `Microsoft Entra IDやMicrosoft Purviewなどのセキュリティソリューションに関するプロジェクトに携わっています。

多要素認証（MFA）、条件付きアクセス、秘密度ラベル、DLP（データ損失防止）などについて、技術調査や検証方法の検討、資料作成に取り組んでいます。

新しい技術を学ぶだけでなく、実際の業務でどう活用できるかを意識して知識を深めています。`,
      points: [],
    },
    {
      number: "02",
      title: "言われたものを作るのではなく、本当に必要なものを考えます。",
      tagline: "",
      description: `システム開発の要件定義フェーズに携わり、お客様の要望をそのまま機能に落とし込むのではなく、現場で働く方々へのヒアリングを通じて、業務上の課題や必要な機能を検討しています。

「何を作るのか」だけでなく、「なぜ必要なのか」「どのような業務課題を解決するのか」を大切にしています。`,
      points: [],
    },
    {
      number: "03",
      title: "英語を話せるだけではなく、英語で人とつながれます。",
      tagline: "",
      description: `幼少期から複数の国で生活し、カナダの大学で学んできました。

異なる文化や価値観を持つ人とも積極的にコミュニケーションを取り、関係性を築くことが得意です。

日本語と英語の両方を活用し、技術的な内容を理解したうえで、異なる立場の関係者が共通認識を持てるよう支援できる人材を目指しています。`,
      points: [],
    },
  ],

  work: [
    {
      company: "Microsoft 365 セキュリティ関連業務",
      title: "東京都内のIT企業",
      location: "",
      href: "",
      logoUrl: "",
      start: "", // TODO: 例 "2024年4月"
      end: "現在",
      description: `Microsoft Entra IDおよびMicrosoft Purviewに関する技術調査、要件整理、検証手順の検討、資料作成など。

**関連技術**
- Microsoft Entra ID
- Microsoft Authenticator
- Conditional Access
- Microsoft Purview
- DLP
- 秘密度ラベル
- Microsoft 365 Copilotの情報保護`,
    },
    {
      company: "システム開発・要件定義",
      title: "東京都内のIT企業",
      location: "",
      href: "",
      logoUrl: "",
      start: "", // TODO
      end: "現在",
      description: `BtoB向けシステムの要件定義フェーズにおいて、業務調査やヒアリング、機能要件の検討に携わっています。

**対応経験**
- 現状業務の把握
- 関係者へのヒアリング
- 業務フローの整理
- 機能要件の検討
- システム・サービスの比較調査
- 提案資料の作成`,
    },
    {
      company: "IT関連業務・業務プロセス分析",
      title: "前職",
      location: "",
      href: "",
      logoUrl: "",
      start: "", // TODO
      end: "", // TODO
      description: `IT機器の再生・販売に関する業務経験を通じて、調達、在庫管理、作業工程、販売などの業務プロセスに触れてきました。

技術だけでなく、業務全体の流れを理解することの重要性を学びました。`,
    },
  ],

  projects: [
    {
      title: "Microsoft Entra ID：MFA導入関連",
      domain: "",
      href: "",
      description: `**概要：** Microsoft Entra IDを活用した多要素認証の導入に関する技術調査・手順検討。

**担当・経験内容**
- MFA登録方式の調査
- Microsoft Authenticatorの設定手順検討
- 条件付きアクセスに関する技術調査
- 検証項目・利用者向け手順の整理`,
      technologies: [
        "Microsoft Entra ID",
        "Microsoft Authenticator",
        "条件付きアクセス",
      ],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Microsoft Purview：情報保護・DLP",
      domain: "",
      href: "",
      description: `**概要：** Microsoft 365環境における機密情報保護に関する技術調査・検証計画の検討。

**担当・経験内容**
- 秘密度ラベルに関する調査
- DLPポリシーの動作・設定方法の調査
- 社外共有制御に関する検討
- Microsoft 365 Copilotの情報保護に関する調査
- 検証項目・手順書の作成支援`,
      technologies: [
        "Microsoft Purview",
        "Microsoft 365",
        "秘密度ラベル",
        "DLP",
      ],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "BtoB ECシステム：要件定義",
      domain: "",
      href: "",
      description: `**概要：** 法人向け受発注システムの導入検討における要件定義支援。

**担当・経験内容**
- 既存業務の調査
- 現場担当者へのヒアリング
- 必要な機能の検討・提案
- システム比較
- 要件整理・資料作成`,
      technologies: ["要件定義", "業務調査", "ヒアリング", "システム比較"],
      links: [],
      image: "",
      video: "",
    },
  ],
  projectsNote:
    "※守秘義務に配慮し、プロジェクトの詳細情報は一部抽象化しています。",

  // The Japanese version has no separate skills section (the skills appear under 業務経験).
  skills: [],

  education: [
    {
      school: "University of Lethbridge",
      href: "https://www.ulethbridge.ca",
      degree: "心理学専攻",
      location: "カナダ",
      logoUrl: "",
      start: "",
      end: "",
      description: `大学では心理学や統計学を学び、物事を分析的に考え、仮説を立てて検証する姿勢を培いました。

また、日本・カナダ・アフリカ・ヨーロッパでの生活経験があり、多様な文化や価値観に触れてきました。

言語：日本語・英語`,
    },
  ],

  process: {
    title: "目的を理解する → 現状を分析する → 解決策を考える → 検証する",
    intro:
      "技術を導入すること自体を目的にせず、お客様が実現したいことを理解したうえで、適切な解決方法を考えることを大切にしています。",
    steps: [
      { number: "01", title: "目的を理解する", description: "" },
      { number: "02", title: "現状を分析する", description: "" },
      { number: "03", title: "解決策を考える", description: "" },
      { number: "04", title: "検証する", description: "" },
    ],
  },

  navbar: [{ href: "/ja", icon: HomeIcon, label: "ホーム" }],

  contact: {
    email: DATA.contact.email,
    message:
      "Microsoft 365のセキュリティ、ITコンサルティング、日英両言語を活用したプロジェクトに関心があります。技術者の方、IT企業の方、海外との協業に携わる方との交流を歓迎しています。",
    social: DATA.contact.social,
  },
};
