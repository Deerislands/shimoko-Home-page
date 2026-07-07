const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdrOeyn2Qs2XRCUYmFou9hsRS-mtt6REsbiV92EFtip7uGDPA/viewform?usp=dialog";
const LINE_URL = "https://lin.ee/6vQwtaH";
const CONTACT_EMAIL = "kouitigg@gmail.com";

const eventDates = ["2026年7月30日", "2026年7月31日", "2026年8月1日"];

const overviewItems = [
  { label: "開催日", value: eventDates.join(" / ") },
  {
    label: "場所",
    value:
      "大戸会館。大戸神社の隣にある会館です。当日案内板がありますので初めての方は大戸神社を目印にご来場ください。",
  },
  { label: "対象", value: "小学生" },
  { label: "参加費", value: "無料" },
  { label: "定員", value: "各コース10名程度まで" },
  {
    label: "申込方法",
    value: "下記のGoogleフォームよりお申し込みください。定員を超えた場合は、抽選となる場合があります。",
  },
  { label: "主催", value: "下小田中4丁目町会" },
  { label: "協力", value: "下小田中4丁目" },
];

const courses = [
  {
    title: "子ども電子工作教室",
    subtitle: "ラジオ作りなどを通して、電気や音のしくみを楽しく学ぼう",
    body: [
      "ラジオ作りなどの電子工作を通して、電気や音のしくみを楽しく学ぶ教室です。",
      "部品を組み立てながら、ものが動いたり音が出たりする仕組みにふれることができます。",
      "電子工作が初めてのお子さまでも参加しやすい内容を予定しています。",
    ],
    points: ["電子工作が初めてでもOK", "持ち物なし", "必要な道具や材料はこちらで用意"],
    recommended: [
      "ものづくりが好き",
      "機械や電気に興味がある",
      "自由研究につながる体験をしたい",
      "自分の手で何かを作ってみたい",
    ],
    accent: "bg-amber-100 text-amber-900 ring-amber-200",
  },
  {
    title: "子どもプログラミング教室",
    subtitle: "Scratchを使って、ゲームやアニメーションづくりに挑戦しよう",
    body: [
      "Scratchを使って、ゲームやアニメーションづくりに挑戦する教室です。",
      "ブロックを組み合わせながら、プログラミングの基本を楽しく学びます。",
      "プログラミングが初めてのお子さまでも参加できます。",
    ],
    points: [
      "プログラミングが初めてでもOK",
      "パソコン持参が基本",
      "パソコンがない方には貸し出しできる場合があります",
      "貸し出し用パソコンの台数には限りがあるため、希望者が多い場合は抽選となる場合があります",
    ],
    recommended: [
      "ゲームが好き",
      "パソコンに興味がある",
      "Scratchを使ってみたい",
      "自分でゲームやアニメーションを作ってみたい",
    ],
    accent: "bg-sky-100 text-sky-900 ring-sky-200",
  },
];

const flowSteps = [
  { title: "受付", text: "会場でお名前を確認します。案内に沿ってお入りください。" },
  { title: "内容説明", text: "その日の流れと、道具の使い方や注意点をわかりやすく説明します。" },
  { title: "制作・体験", text: "手を動かしながら、電子工作やプログラミングに挑戦します。" },
  { title: "ふりかえり", text: "できたことや気づいたことを確認し、学びを持ち帰ります。" },
];

const faqs = [
  {
    question: "初心者でも参加できますか？",
    answer: "はい。どちらの教室も、初めてのお子さまでも参加しやすい内容を予定しています。",
  },
  {
    question: "保護者は同伴できますか？",
    answer:
      "はい。保護者の方も同伴可能です。同伴するかどうかは自由ですので、お子さまの状況に合わせてご判断ください。",
  },
  { question: "参加費はかかりますか？", answer: "参加費は無料です。" },
  {
    question: "電子工作教室の持ち物はありますか？",
    answer: "特にありません。必要な道具や材料はこちらで用意します。",
  },
  {
    question: "プログラミング教室ではパソコンが必要ですか？",
    answer:
      "はい。基本的にパソコンをご持参ください。パソコンをお持ちでない方に限り、貸し出しできる場合があります。ただし、台数に限りがあるため、希望者が多い場合は抽選となる場合があります。",
  },
  {
    question: "欠席する場合はどうすればいいですか？",
    answer: "欠席される場合は、メールまたは公式LINEよりご連絡ください。",
  },
  {
    question: "定員はありますか？",
    answer: "各コース15名程度までを予定しています。申し込みが多い場合は、抽選となる場合があります。",
  },
];

const mailSubject = encodeURIComponent("下小田中4丁目 夏休み子ども大学について");
const teacherMailSubject = encodeURIComponent("授業開催についての問い合わせ");

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
      <p className="mb-2 text-sm font-bold tracking-wide text-teal-700">{eyebrow}</p>
      <h2 className="text-2xl font-black leading-snug text-emerald-950 sm:text-3xl">{title}</h2>
      {text ? <p className="mt-3 text-base leading-8 text-stone-700">{text}</p> : null}
    </div>
  );
}

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-orange-500 px-6 py-3 text-center text-base font-black text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-200 sm:w-auto"
    >
      {children}
    </a>
  );
}

function SecondaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl border-2 border-emerald-700 bg-white px-6 py-3 text-center text-base font-black text-emerald-800 transition hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-emerald-100 sm:w-auto"
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="relative px-5 pb-14 pt-8 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#fff2b8_0%,#ffe0a3_42%,#d8f1d8_100%)]" />
        <div className="mx-auto max-w-6xl">
          <div className="rounded-[2rem] border border-white/80 bg-white/55 p-5 shadow-xl shadow-orange-100/70 backdrop-blur sm:p-8 lg:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="mb-4 inline-flex rounded-full bg-emerald-700 px-4 py-2 text-sm font-bold text-white">
                  主催：下小田中4丁目町会
                </p>
                <h1 className="text-4xl font-black leading-tight text-emerald-950 sm:text-5xl lg:text-6xl">
                  下小田中4丁目
                  <span className="block text-orange-600">夏休み子ども大学</span>
                </h1>
                <p className="mt-5 text-2xl font-black leading-snug text-teal-800 sm:text-3xl">
                  夏休み、まちで学ぶ。まちでつくる。
                </p>
                <p className="mt-5 max-w-2xl text-base leading-8 text-stone-700 sm:text-lg">
                  下小田中4丁目町会が開催する、小学生向けの夏休み学習イベントです。
                  電子工作やプログラミングを通して、子どもたちが楽しみながら学び、
                  「やってみたい！」を形にすることを目指します。
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <PrimaryButton href={GOOGLE_FORM_URL}>Googleフォームで申し込む</PrimaryButton>
                  <SecondaryButton href="#courses">コースを見る</SecondaryButton>
                </div>
              </div>
              <div className="grid shrink-0 grid-cols-2 gap-3 lg:w-72">
                {["電子工作", "Scratch", "自由研究", "無料"].map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl border border-white bg-white/80 p-5 text-center text-lg font-black text-emerald-900 shadow-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="EVENT"
            title="イベント概要"
            text="開催日や場所、申込方法など、参加前に確認しておきたい内容です。"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {overviewItems.map((item) => (
              <article key={item.label} className="rounded-3xl border border-amber-100 bg-amber-50/70 p-5">
                <p className="text-sm font-black text-orange-700">{item.label}</p>
                <p className="mt-2 text-base font-bold leading-8 text-stone-800">{item.value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="bg-emerald-50 px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="COURSES"
            title="開催コース"
            text="電子工作とプログラミング、2つの体験教室を予定しています。"
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {courses.map((course) => (
              <article key={course.title} className="rounded-[2rem] bg-white p-6 shadow-lg shadow-emerald-100 sm:p-8">
                <span className={`inline-flex rounded-full px-4 py-2 text-sm font-black ring-1 ${course.accent}`}>
                  {course.title}
                </span>
                <h3 className="mt-4 text-2xl font-black leading-snug text-emerald-950">{course.subtitle}</h3>
                <div className="mt-5 space-y-3 text-base leading-8 text-stone-700">
                  {course.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-6 rounded-3xl bg-stone-50 p-5">
                  <h4 className="font-black text-emerald-900">ポイント</h4>
                  <ul className="mt-3 space-y-2 text-stone-700">
                    {course.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-1.5 size-2 shrink-0 rounded-full bg-orange-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5">
                  <h4 className="font-black text-emerald-900">こんな子におすすめ</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {course.recommended.map((item) => (
                      <span key={item} className="rounded-full bg-lime-100 px-3 py-1.5 text-sm font-bold text-lime-900">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-yellow-50 px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="RECOMMENDED" title="こんな子におすすめ" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {["ものづくりが好き", "自由研究をしたい", "ゲームが好き", "新しいことに挑戦したい"].map((item) => (
              <div key={item} className="rounded-3xl bg-white p-5 text-center text-lg font-black text-emerald-950 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="FLOW" title="当日の流れ" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {flowSteps.map((step, index) => (
              <article key={step.title} className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
                <p className="text-sm font-black text-orange-700">STEP {index + 1}</p>
                <h3 className="mt-2 text-xl font-black text-emerald-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-stone-700">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-orange-50 px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-6 text-center shadow-lg shadow-orange-100 sm:p-8">
          <SectionHeading
            eyebrow="ENTRY"
            title="申し込み方法"
            text="下記のGoogleフォームよりお申し込みください。定員を超えた場合は、抽選となる場合があります。"
          />
          <PrimaryButton href={GOOGLE_FORM_URL}>Googleフォームで申し込む</PrimaryButton>
        </div>
      </section>

      <section className="bg-white px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="よくある質問" />
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-3xl border border-stone-200 bg-stone-50 p-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-base font-black text-emerald-950">
                  {faq.question}
                  <span className="text-2xl leading-none text-orange-500 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-base leading-8 text-stone-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-50 px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-white p-6 shadow-lg shadow-emerald-100 sm:p-8">
          <SectionHeading eyebrow="TEACHERS" title="講師・授業開催者募集" />
          <div className="space-y-3 text-base leading-8 text-stone-700">
            <p>
              下小田中4丁目 夏休み子ども大学では、子ども向けに授業や体験教室を開催してくださる方を募集しています。
            </p>
            <p>
              工作、理科、プログラミング、英語、自由研究サポートなど、子どもたちの学びにつながる内容であれば歓迎です。
              授業開催に興味のある方は、お問い合わせください。
            </p>
          </div>
          <div className="mt-7 text-center">
            <SecondaryButton href={`mailto:${CONTACT_EMAIL}?subject=${teacherMailSubject}`}>
              授業開催について問い合わせる
            </SecondaryButton>
          </div>
        </div>
      </section>

      <section className="bg-teal-800 px-5 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-2 text-sm font-bold tracking-wide text-yellow-200">CONTACT</p>
          <h2 className="text-2xl font-black leading-snug sm:text-3xl">お問い合わせ</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-teal-50">
            ご不明点がある場合や、欠席のご連絡は、公式LINEまたはメールよりお願いいたします。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={LINE_URL}
              className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-lime-400 px-6 py-3 text-base font-black text-emerald-950 transition hover:bg-lime-300 focus:outline-none focus:ring-4 focus:ring-lime-200"
            >
              公式LINEで問い合わせる
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${mailSubject}`}
              className="inline-flex min-h-14 items-center justify-center rounded-2xl border-2 border-white bg-transparent px-6 py-3 text-base font-black text-white transition hover:bg-white hover:text-teal-900 focus:outline-none focus:ring-4 focus:ring-white/30"
            >
              メールで問い合わせる
            </a>
          </div>
          <div className="mt-10">
            <PrimaryButton href={GOOGLE_FORM_URL}>Googleフォームで申し込む</PrimaryButton>
          </div>
        </div>
      </section>

      <footer className="bg-emerald-950 px-5 py-7 text-center text-sm font-bold text-emerald-50">
        © 2026 下小田中4丁目町会
      </footer>
    </main>
  );
}
