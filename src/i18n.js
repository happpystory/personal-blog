import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    // ───────────────────────────── English ─────────────────────────────
    en: {
      translation: {
        welcome: "Welcome",
        about: "About me",
        projects: "My projects",
        thoughts: "My thoughts",
        contact: "Contact",
        menu: "Menu",

        aboutPage: {
          greeting: "Hi, I’m Tisho",
          intro:
            "My name is Tihomir Yanchev, but everyone calls me Tisho. I was born in Bulgaria, and today I’m a frontend developer living in Klagenfurt, Austria. This is the story of how I got here.",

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

          langTitle: "Languages",
          langBulgarian: "Bulgarian",
          langEnglish: "English",
          langJapanese: "Japanese",
          langGerman: "German",
          langChinese: "Chinese",
          levelNative: "Native",
          levelFluent: "Fluent",
          levelBasic: "Basic",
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

    // ───────────────────────────── German ─────────────────────────────
    de: {
      translation: {
        welcome: "Willkommen",
        about: "Über mich",
        projects: "Meine Projekte",
        thoughts: "Meine Gedanken",
        contact: "Kontakt",
        menu: "Menü",

        aboutPage: {
          greeting: "Hallo, ich bin Tisho",
          intro:
            "Mein Name ist Tihomir Yanchev, aber alle nennen mich Tisho. Ich wurde in Bulgarien geboren und lebe heute als Frontend-Entwickler in Klagenfurt, Österreich. Dies ist die Geschichte, wie ich hierhergekommen bin.",

          startedTitle: "Wie alles begann",
          started:
            "Meine erste Zeile HTML habe ich im Juli 2020 geschrieben, im Oktober desselben Jahres kam CSS dazu, und im Februar 2021 habe ich mit JavaScript begonnen. Für reines JavaScript gab es nicht viele Stellen, also habe ich beschlossen, ein Framework zu lernen. 2022 habe ich React entdeckt und mich sofort in es verliebt. Von diesem Moment an war es mein Traum, React-Entwickler zu werden.",

          dreamTitle: "Ein Traum, der fast wahr wurde",
          dream:
            "Einige Monate später wurde ich von einem australischen Unternehmen als vollständig remote arbeitender React-Entwickler eingestellt, genau die Position, auf die ich hingearbeitet hatte. Doch am Tag, nachdem ich den unterschriebenen Vertrag zurückgeschickt hatte, begann der Krieg in der Ukraine, und das Unternehmen musste die Anstellung wieder zurückziehen.",

          applicationTitle: "Die Bewerbung, die ich fast nicht abgeschickt hätte",
          application1:
            "Nach monatelanger Suche bin ich auf eine Jobbörse gestoßen, die ich noch nie gesehen hatte und die nur wenige Anzeigen enthielt. Eine davon war von Infineon und verlangte mehr als 3 Jahre Erfahrung. Ich hatte null. Trotzdem habe ich auf „Bewerben“ geklickt, aber am Ende musste ich mich registrieren, es war spät, und so habe ich den Browser geschlossen und bin schlafen gegangen. Am nächsten Tag kam es mir sinnlos vor, und ich habe die Sache vergessen.",
          application2:
            "Wochen später bekam ich eine E-Mail, die mich daran erinnerte, dass meine Bewerbung nicht abgeschlossen war. Mein Cursor schwebte über dem Löschen-Button. Am Ende entschied ich mich, die Bewerbung abzuschließen und abzuschicken.",
          application3:
            "Mehr als einen Monat später bekam ich eine Einladung zu einem Vorstellungsgespräch. Ich hatte die ganze Sache vergessen und wusste nicht einmal mehr genau, um welche Firma es ging. Man sagte mir, dass die Stelle in Klagenfurt in Österreich sei und ich dafür umziehen müsste. Ich hatte noch nie von Klagenfurt gehört und hatte nie vor, nach Österreich zu ziehen, aber ich sagte: „Klar.“",
          application4:
            "Nach einem zweiten Gespräch mit der Personalabteilung hieß es warten. Fast einen Monat später klingelte an einem ganz normalen Nachmittag mein Telefon, mit einer österreichischen Nummer. Ich wusste sofort, wer dran war. Die ersten Worte, die ich hörte, waren: „Tisho, ich habe gute Nachrichten für dich!“",
          application5:
            "So bin ich in Klagenfurt gelandet, wo ich für Infineon Technologies arbeite, inzwischen seit viereinhalb Jahren.",

          todayTitle: "Was ich heute mache",
          today1:
            "Meine Jobbezeichnung ist Web Frontend Developer, aber meine Rolle ist weit darüber hinausgewachsen. Als ich anfing, war ich für die Unterstützung und Weiterentwicklung des neu gegründeten Digital Design Systems des Unternehmens zuständig. Innerhalb von vier Jahren wurde es für alle internen und externen Anwendungen verpflichtend und wird heute von hunderten Teams genutzt. Nebenbei bin ich zu einer Art inoffiziellem Teamleiter geworden: Ich betreue neue Teammitglieder und bin die Schnittstelle zwischen Design, Entwicklung und Kunden.",
          today2:
            "Außerdem war ich Teil mehrerer interdisziplinärer Teams, habe Full-Stack-Anwendungen unterstützt und die neue, zentralisierte Startseiten-App des Design Systems von Grund auf entworfen und entwickelt.",
          today3:
            "Ich habe fundierte Erfahrung in der Frontend-Entwicklung, mit Web Components, Stencil.js und Git gesammelt, aber meine Leidenschaft für React ist weiterhin lebendig. In meiner Freizeit baue ich zu Hause immer noch React-Anwendungen, und diese Website ist eine davon.",

          stackTitle: "Tech-Stack",
          stackCore: "Kerntechnologien",
          stackStyling: "Styling & UI",
          stackBackend: "Backend & Daten",
          stackTools: "Tools",

          langTitle: "Sprachen",
          langBulgarian: "Bulgarisch",
          langEnglish: "Englisch",
          langJapanese: "Japanisch",
          langGerman: "Deutsch",
          langChinese: "Chinesisch",
          levelNative: "Muttersprache",
          levelFluent: "Fließend",
          levelBasic: "Grundkenntnisse",
        },
        contactPage: {
          intro: "Ich freue mich, von dir zu hören.",
          email: "E-Mail",
          linkedin: "LinkedIn",
          github: "GitHub",
        },
        projectsPage: {
          featured: "Highlight",
          visitSite: "Website besuchen",
          liveDemo: "Live-Demo",
          sourceCode: "Quellcode",
        },
        thoughtsPage: {
          readMore: "Weiterlesen",
          back: "Zurück zu allen Gedanken",
          notFound: "Dieser Beitrag wurde nicht gefunden.",
          empty: "In dieser Kategorie gibt es noch keine Beiträge.",
          categories: {
            all: "Alle",
            work: "Arbeit",
            it: "IT",
            news: "Nachrichten",
            travel: "Reisen",
          },
        },
      },
    },

    // ───────────────────────────── Japanese ─────────────────────────────
    jp: {
      translation: {
        welcome: "ようこそ",
        about: "自己紹介",
        projects: "私のプロジェクト",
        thoughts: "私の考え",
        contact: "お問い合わせ",
        menu: "メニュー",

        aboutPage: {
          greeting: "こんにちは、Tishoです",
          intro:
            "私の名前はTihomir Yanchevですが、みんなからはTishoと呼ばれています。ブルガリアで生まれ、現在はオーストリアのクラーゲンフルトに住むフロントエンドデベロッパーです。ここでは、私がどのようにしてここにたどり着いたのかをお話しします。",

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

          langTitle: "言語",
          langBulgarian: "ブルガリア語",
          langEnglish: "英語",
          langJapanese: "日本語",
          langGerman: "ドイツ語",
          langChinese: "中国語",
          levelNative: "母語",
          levelFluent: "流暢",
          levelBasic: "基礎レベル",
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

    // ───────────────────────────── Chinese ─────────────────────────────
    zh: {
      translation: {
        welcome: "欢迎",
        about: "关于我",
        projects: "我的项目",
        thoughts: "我的想法",
        contact: "联系我",
        menu: "菜单",

        aboutPage: {
          greeting: "你好，我是 Tisho",
          intro:
            "我叫 Tihomir Yanchev，不过大家都叫我 Tisho。我出生在保加利亚，现在是一名住在奥地利克拉根福的前端开发者。下面是我一路走到这里的故事。",

          startedTitle: "一切的开始",
          started:
            "我在2020年7月写下了人生中的第一行 HTML 代码，同年10月开始学习 CSS，2021年2月开始学习 JavaScript。当时使用原生 JavaScript 的职位并不多，所以我决定学习一个框架。2022年，我接触到了 React，并立刻爱上了它。从那一刻起，成为一名 React 开发者就成了我的梦想。",

          dreamTitle: "差一点就实现的梦想",
          dream:
            "几个月后，一家澳大利亚公司聘用我担任全远程的 React 开发者，这正是我一直努力追求的职位。然而，就在我寄回签好的合同的第二天，乌克兰战争爆发了，公司不得不取消了我的聘用。",

          applicationTitle: "我差点没有投出的那份申请",
          application1:
            "找了几个月工作之后，我偶然发现了一个以前从没见过的招聘网站，上面只有寥寥几个职位。其中一个来自英飞凌（Infineon），要求有3年以上的工作经验，而我的经验是零。我还是点了“申请”，但最后需要注册账号才能提交，当时已经很晚了，我就关掉浏览器去睡觉了。第二天，我觉得申请也没有意义，就把这件事忘了。",
          application2:
            "几周后，我收到一封邮件，提醒我申请还没有完成。我的光标在删除按钮上停了一会儿。犹豫之后，我还是决定把申请完成并提交。",
          application3:
            "一个多月后，我收到了面试邀请。我早已忘了这件事，甚至一时想不起这是哪家公司。面试时，他们告诉我工作地点在奥地利的克拉根福，如果录用就需要搬过去。我从没听说过克拉根福，也从没打算搬到奥地利，但我还是回答：“好的，没问题。”",
          application4:
            "之后我又和人事部门进行了第二轮面试，接下来就只能等待。将近一个月后的一个普通下午，我的手机响了，来电是一个奥地利号码。我立刻就知道是谁打来的。我听到的第一句话是：“Tisho，我有个好消息要告诉你！”",
          application5:
            "就这样，我来到了克拉根福，在英飞凌科技（Infineon Technologies）工作，至今已经四年半了。",

          todayTitle: "我现在的工作",
          today1:
            "我的职位是 Web 前端开发工程师，但这些年来我的角色早已超出了这个范围。刚入职时，我负责支持和开发公司新成立的数字设计系统（Digital Design System）。四年间，它成为所有对内和对外应用的必备标准，被数百个团队使用。在这个过程中，我也成了非正式的团队负责人：指导新同事，并在设计、开发和客户之间架起沟通的桥梁。",
          today2:
            "我还加入过多个跨领域团队，支持全栈应用的开发，并从零开始设计和开发了全新的、集中化的设计系统主页应用。",
          today3:
            "我在前端开发、Web Components、Stencil.js 和 Git 方面积累了丰富的经验，但我对 React 的热情依然不减。业余时间我仍然在家里开发 React 应用，这个网站就是其中之一。",

          stackTitle: "技术栈",
          stackCore: "核心技术",
          stackStyling: "样式与界面",
          stackBackend: "后端与数据",
          stackTools: "工具",

          langTitle: "语言",
          langBulgarian: "保加利亚语",
          langEnglish: "英语",
          langJapanese: "日语",
          langGerman: "德语",
          langChinese: "中文",
          levelNative: "母语",
          levelFluent: "流利",
          levelBasic: "基础",
        },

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
