import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        welcome: "Welcome",
        about: "About me",
        projects: "My projects",
        thoughts: "My thoughts",
        contact: "Contact",

        aboutPage: {
          greeting: "Hi, I’m Tisho",
          intro:
            "My name is Tihomir Yanchev, but everyone calls me Tisho. I’m a frontend developer living in Klagenfurt, Austria, and this is the story of how I got here.",

          startedTitle: "How it started",
          started:
            "I wrote my first line of HTML in July 2020, picked up CSS that October, and started JavaScript in February 2021. There weren’t many jobs for vanilla JavaScript, so I decided to learn a framework. In 2022 I discovered React and fell in love with it. From that moment, becoming a React developer was my dream.",

          dreamTitle: "A dream that almost came true",
          dream:
            "A few months later, I was hired by an Australian company as a fully remote React developer, exactly the position I had been working towards. But the day after I sent back my signed contract, the war in Ukraine began, and the company had to cancel my employment.",

          applicationTitle: "The application I almost didn’t send",
          application1:
            "After months of searching, I stumbled on a job board I had never seen before, with only a few listings. One was from Infineon, asking for 3+ years of experience. I had zero. I clicked “apply” anyway, but the form required registration, it was late, and I closed the browser and went to sleep. The next day it seemed pointless, so I forgot about it.",
          application2:
            "Weeks later, I got an email reminding me that my application was unfinished. My cursor hovered over the delete button. In the end, I decided to complete it and send it.",
          application3:
            "More than a month later, I got an invitation to an interview. I had forgotten the whole thing and wasn’t even sure which company it was. They told me the job was in Klagenfurt, Austria, and that I would have to relocate. I had never heard of Klagenfurt and had no plans to move to Austria, but I said, “Sure.”",
          application4:
            "After a second interview with HR, I waited. Almost a month later, on an ordinary afternoon, my phone rang with an Austrian number. I knew immediately who it was. The first words I heard were: “Tisho, I have good news for you!”",
          application5:
            "That’s how I ended up in Klagenfurt, working for Infineon Technologies, where I’ve now been for four and a half years.",

          todayTitle: "What I do today",
          today1:
            "My job title is Web Frontend Developer, but my role has grown well beyond that. When I started, I was responsible for supporting and developing the company’s newly formed Digital Design System. Over four years it became mandatory for all internal and external applications, used by hundreds of teams. Along the way I became an unofficial team lead: I mentor new team members and act as the bridge between design, development and customers.",
          today2:
            "I’ve also joined several interdisciplinary teams, supported full-stack applications, and designed and built the new centralized design system home app from scratch.",
          today3:
            "I’ve gained deep experience in frontend development, web components, Stencil.js and Git, but my passion for React is still alive. I keep building React applications at home in my free time, and this website is one of them.",

          stackTitle: "Tech stack",
          stackCore: "Core Stack",
          stackStyling: "Styling & UI",
          stackBackend: "Backend & Data",
          stackTools: "Tools",
        },
        contactPage: {
          intro: "Feel free to reach out. I’d love to hear from you.",
          email: "Email",
          linkedin: "LinkedIn",
          github: "GitHub",
        },
        projectsPage: {
          featured: "Featured",
          visitSite: "Visit site",
          liveDemo: "Live demo",
          sourceCode: "Source code",
        },
        thoughtsPage: {
          readMore: "Read more",
          back: "Back to all thoughts",
          notFound: "This post could not be found.",
          empty: "No posts in this category yet.",
          categories: {
            all: "All",
            work: "Work",
            it: "IT",
            news: "News",
            travel: "Travel",
          },
        },
      },
    },

    jp: {
      translation: {
        welcome: "ようこそ",
        about: "自己紹介",
        projects: "私のプロジェクト",
        thoughts: "私の考え",
        contact: "お問い合わせ",

        aboutPage: {
          greeting: "こんにちは、Tishoです",
          intro:
            "私の名前はTihomir Yanchevですが、みんなからはTishoと呼ばれています。オーストリアのクラーゲンフルトに住んでいるフロントエンドデベロッパーです。ここでは、私がどのようにしてここにたどり着いたのかをお話しします。",

          startedTitle: "始まり",
          started:
            "初めてHTMLを書いたのは2020年7月でした。同じ年の10月にCSS、2021年2月にJavaScriptを学び始めました。当時、素のJavaScriptを使う求人はあまり多くなかったので、フレームワークを学ぶことにしました。2022年にReactと出会い、すぐに夢中になりました。それ以来、Reactデベロッパーになることが私の夢になりました。",

          dreamTitle: "叶いかけた夢",
          dream:
            "その数か月後、オーストラリアの企業にフルリモートのReactデベロッパーとして採用されました。まさに目指していたポジションでした。ところが、雇用契約書に署名して送り返した翌日にウクライナで戦争が始まり、会社は私の採用を取り消さざるを得なくなりました。",

          applicationTitle: "送るつもりのなかった応募",
          application1:
            "数か月間仕事を探し続けた後、見たことのない求人サイトを見つけました。掲載されている求人はほんのわずかで、その一つがInfineonでした。条件は「3年以上の経験」。私は経験ゼロでした。それでも「応募」ボタンを押しましたが、最後に会員登録が必要で、夜遅かったこともあり、ブラウザを閉めて寝てしまいました。翌日には、応募しても意味がないと思い、そのまま忘れてしまいました。",
          application2:
            "数週間後、応募が完了していないというリマインダーメールが届きました。カーソルは削除ボタンの上で止まりました。迷いましたが、結局、応募を完了させて送信することにしました。",
          application3:
            "1か月以上たって、面接の案内が届きました。応募したことをすっかり忘れていて、どの会社なのかもすぐには分かりませんでした。面接では、勤務地がオーストリアのクラーゲンフルトで、採用された場合は引っ越す必要があると言われました。クラーゲンフルトという町は聞いたこともなく、オーストリアに移住するつもりもありませんでしたが、「はい、大丈夫です」と答えていました。",
          application4:
            "その後、人事担当者との二次面接があり、あとは待つだけでした。ほぼ1か月が過ぎたある日の午後、オーストリアの番号から電話がかかってきました。誰からなのか、すぐに分かりました。最初の言葉は「Tisho、いい知らせがあります！」でした。",
          application5:
            "こうして私はクラーゲンフルトに移り住み、Infineon Technologiesで働くことになりました。あれから4年半になります。",

          todayTitle: "現在の仕事",
          today1:
            "肩書きはWebフロントエンドデベロッパーですが、役割は年々広がってきました。入社した当初は、立ち上がったばかりの社内デジタルデザインシステムのサポートと開発を担当していました。4年かけて、このデザインシステムは社内外すべてのアプリケーションで必須となり、数百のチームに使われるまでに成長しました。その間に、私は非公式のチームリーダーのような立場になり、新しいメンバーの指導や、デザイン・開発・お客様をつなぐ橋渡し役を務めています。",
          today2:
            "また、複数の部門横断チームに参加し、フルスタックアプリケーションのサポートや、新しく一元化されたデザインシステムのホームアプリのゼロからの設計・開発も行いました。",
          today3:
            "フロントエンド開発、Webコンポーネント、Stencil.js、Gitについて深い経験を積んできましたが、Reactへの情熱は今も変わりません。休日には今でも自宅でReactアプリケーションを作っていて、このウェブサイトもその一つです。",

          stackTitle: "技術スタック",
          stackCore: "コアスタック",
          stackStyling: "スタイリング & UI",
          stackBackend: "バックエンド & データ",
          stackTools: "ツール",
        },
        contactPage: {
          intro: "お気軽にご連絡ください。お待ちしています。",
          email: "メール",
          linkedin: "LinkedIn",
          github: "GitHub",
        },
        projectsPage: {
          featured: "注目のプロジェクト",
          visitSite: "サイトを見る",
          liveDemo: "デモを見る",
          sourceCode: "ソースコード",
        },
        thoughtsPage: {
          readMore: "続きを読む",
          back: "一覧に戻る",
          notFound: "記事が見つかりませんでした。",
          empty: "このカテゴリーの記事はまだありません。",
          categories: {
            all: "すべて",
            work: "仕事",
            it: "IT",
            news: "ニュース",
            travel: "旅行",
          },
        },
      },
    },
    zh: {
      translation: {
        welcome: "欢迎",
        about: "关于我",
        projects: "我的项目",
        thoughts: "我的想法",
        contact: "联系我",

        contactPage: {
          intro:
            "想聊聊项目、工作机会，或者只是打个招呼？欢迎随时联系我，期待收到你的消息。",
          email: "电子邮件",
          linkedin: "LinkedIn",
          github: "GitHub",
        },

        projectsPage: {
          featured: "精选项目",
          visitSite: "访问网站",
          liveDemo: "在线演示",
          sourceCode: "源代码",
        },

        thoughtsPage: {
          readMore: "阅读更多",
          back: "返回全部文章",
          notFound: "找不到这篇文章。",
          empty: "该分类下暂无文章。",
          categories: {
            all: "全部",
            work: "工作",
            it: "IT",
            news: "新闻",
            travel: "旅行",
          },
        },
      },
    },
  },
  lng: "en",
  fallbackLng: "en",
});

export default i18n;
