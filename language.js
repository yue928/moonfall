// 1. All text for the whole site. Keys are shared; each page only uses
//    the keys it needs. (For a large site, split these into per-page
//    JSON files and fetch() the one you need instead.)
const translations = {
  "en-GB": {
    // shared chrome (top bar / lang switcher) — HomePage.html + Info.html
    name1: "YUE",
    navHome: "Home",
    navAbout: "Info",
    language: "Language",

    // Info.html — values
    name2: "Arana",
    location1: "Nanchang",
    location2: "Coventry",
    title: "Student",
    school: "University of Warwick",
    majorEEE: "Electrical and Electronic Engineering",
    skillHardware: "Hardware",
    skillSoftware: "Software",
    hobbySkiing: "Skiing",
    hobbyTravelling: "Travelling",
    hobbyPiano: "Piano",
    hobbyGuitar: "Guitar",
    hobbyPhotography: "Photography",
    hobbyMixology: "Mixology",

    // Info.html — struct/class field labels
    labelBasedIn: "based_in",
    labelTitle: "title",
    labelSchool: "school",
    labelMajor: "major",
    labelYear: "year",
    labelCore: "core",
    labelCreative: "creative",
    labelOffline: "offline",
    labelRole: "role",
    labelEducation: "education",
    labelHobbies: "hobbies",

    // HomePage.html
    back:"← Back",
    info:"Info",
    journey:"Journey",
    portfolio:"Portfolio",
    she:"She",
    "journey.globe.showAll":"Show all",
    "journey.globe.caption":"Drag to rotate · scroll to zoom",
    "journey.cat.CN-JX.title":"Jiangxi, China",
    "journey.cat.CN-JX.body":"Nanchang, Jiujiang, Jiangxi Province…\nI've had 18 years of memories and feeling tied to this place.\n\nI was born in Nanchang, though I spent my early childhood in Jiujiang before moving back to Nanchang for primary school.\n\nAfter school I liked wandering the corner shops by the school gate, and I've walked every well-known spot in the city at some point, usually in search of material for school essays. I grew up slowly, watching buildings come down and go up again, roads dug up and patched, the metro reaching further out, the ever-growing variety of things to do and food to try,  that's what counts as prosperity.\n\nI still try to move between the two cities as much as I can, but the memories are quietly fading, and the relationship feels like it's drifted a little — maybe held together now by a few recent photos proving the past existed.\n\nAh, and welcome to Jiangxi — if you love spicy food, ceramics, and a bit of history and culture.",
    "journey.cat.UK.title":"United Kingdom",
    "journey.cat.UK.body":"The UK was the first new country I ever experienced, it filled all four years of my university llife, and I could probably call it my second hometown.\n\nI lived for a while in Coventry, though I usually call it \"Cov-village\" rather than a city, somewhere you can walk the entire centre in 20 minutes with no standout buildings or events can hardly call itself interesting. I ended up there because I chose the University of Warwick, and I'm grateful to have made some new friends there, and reconnected with a few old ones too.\n\nI really love the UK, especially the weather, and that particular relaxed, polite quality Europe seems to carry with it. I didn't exactly graduate with flying colours, but I never once shortchanged myself along the way. I went to London more than 20 times over those four years, so I suppose I am still somewhat drawn to big cities after all.",
    "journey.cat.IS.title":"Iceland",
    "journey.cat.IS.body":"This was once a place I could only imagine.\n\nIt started with setting my region to Iceland, then came the landscape photography of Iceland that gradually found its way into my view, and eventually, I arrived on this lonely yet happy little island.\n\nThis was also my first trip with strangers and my first time driving on a trip. Glaciers, snowy plains, northern lights, whale watching... all remain vividly in my memory. Fermented shark, whale meat, and reindeer meat also became essential things to try.\n\nThe scenes from my dreams were finally reached. You should come and see its spring, summer, autumn, and winter too.",
    "journey.cat.FR.title":"France",
    "journey.cat.FR.body":"The only country I don't live in, yet keep coming back to. So far, twice to Paris and twice in the Alps.\n\nLearning rench is for this reason, though only a little has been learned so far.\n\nThat way, I still remember the streets walked through in Paris that year. The second time I found myself at a crossroads and realised, “Oh, it was here. I remember this place…” Only back then, I had chosen a different direction.",
    contact:"Contact",
    news:"News",

    // project.html + P1..P8.html
    "project.intro": "A shelf of things I've made — some tidy, some still taking shape.",
    "project.moreSoon": "More shelves soon.",
    "project.slides": "View slides (.pptx)",
    "project.imgPlaceholder": "Add project image",
    "project.p1.title": "Defect Detection",
    "project.p1.desc": "Add a short description of this project — what it is, what you built, and what you learned.",
    "project.p2.title": "Project 02",
    "project.p2.desc": "Add a short description of this project — what it is, what you built, and what you learned.",
    "project.p3.title": "Project 03",
    "project.p3.desc": "Add a short description of this project — what it is, what you built, and what you learned.",
    "project.p4.title": "Project 04",
    "project.p4.desc": "Add a short description of this project — what it is, what you built, and what you learned.",
    "project.p5.title": "Project 05",
    "project.p5.desc": "Add a short description of this project — what it is, what you built, and what you learned.",
    "project.p6.title": "Project 06",
    "project.p6.desc": "Add a short description of this project — what it is, what you built, and what you learned.",
    "project.p7.title": "Project 07",
    "project.p7.desc": "Add a short description of this project — what it is, what you built, and what you learned.",
    "project.p8.title": "Project 08",
    "project.p8.desc": "Add a short description of this project — what it is, what you built, and what you learned.",

    // news.html
    d1:"27 Jul 2026",
    b1:"Finally starting to design this website!!! Still brainstorming...(checking out how others have done it.",
    d2:"29 Jul 2026",
    b2:"Pulling an all-nighter to create this website, with many ideas to discuss with AI^^.",
    d3:"03 Aug 2026",
    b3:'Set a section called "She", but still no idea how to properly describe myself in detail after thinking about it for a long time. Putting it aside for now...',
    d4:"17 Aug 2026",
    b4:"Web changed from black text on a white background to white text on black, perhaps to keep that quiet and cool style like me. Even tempted to change the font to my own handwriting, but that might be a little too difficult?!",

    // contact.html
    labelEmail: "Email",
    chInstagram: "Instagram",
    chWeibo: "Weibo",
    chYoutube: "YouTube",
    chAck: "Anthropic Claude",
    chCopyright: "© 2026 Arana. All rights reserved.",
    "contact.direct.title": "Reach me directly",
    "contact.form.title": "Send a message",
    "contact.form.firstName": "First name",
    "contact.form.lastName": "Last name",
    "contact.form.message": "Message",
    "contact.form.messagePlaceholder": "Write your message here…",
    "contact.form.submit": "Send",
    "contact.form.success": "Thanks — your message is on its way. I'll get back to you soon.",
    "contact.form.error": "Something went wrong sending that. Please email me directly at",
    },



  "fr-FR": {
    // shared chrome (top bar / lang switcher) — HomePage.html + Info.html
    name1: "YUE",
    navHome: "Accueil",
    navAbout: "Infos",
    language: "Langue",

    // Info.html — values
    name2: "Arana",
    location1: "Nanchang",
    location2: "Coventry",
    title: "Étudiant",
    school: "Université de Warwick",
    majorEEE: "Génie électrique et électronique",
    skillHardware: "Matériel",
    skillSoftware: "Logiciel",
    hobbySkiing: "Ski",
    hobbyTravelling: "Voyages",
    hobbyPiano: "Piano",
    hobbyGuitar: "Guitare",
    hobbyPhotography: "Photographie",
    hobbyMixology: "Mixologie",

    // Info.html — struct/class field labels
    labelBasedIn: "basé_à",
    labelTitle: "titre",
    labelSchool: "école",
    labelMajor: "filière",
    labelYear: "année",
    labelCore: "essentiel",
    labelCreative: "créatif",
    labelOffline: "loisirs",
    labelRole: "rôle",
    labelEducation: "formation",
    labelHobbies: "loisirs",

    // HomePage.html
    back:"← Retour",
    info:"Infos",
    journey:"Voyage",
    portfolio:"Portefeuille",
    "journey.globe.showAll":"Tout afficher",
    "journey.globe.caption":"Glisser pour pivoter · molette pour zoomer",
    "journey.cat.CN-JX.title":"Jiangxi, Chine",
    "journey.cat.CN-JX.body":"Nanchang, Jiujiang, la province du Jiangxi…\n18 ans de souvenirs et d'attachement à cet endroit.\n\nJe suis née à Nanchang, mais j'ai passé ma petite enfance à Jiujiang avant de revenir à Nanchang pour l'école primaire.\n\nAprès l'école, j'aimais flâner dans les petites boutiques près du portail de l'école, et j'ai fini par parcourir tous les sites emblématiques de la ville, souvent pour trouver de quoi écrire mes rédaction. J'ai grandi peu à peu, regardant les bâtiments être démolis puis reconstruits, les routes creusées puis rebouchées, le métro s'étendre toujours plus loin, la diversité grandissante des activités et des choses à manger, c'est sans doute ce qu'on appelle la prospérité.\n\nJ'essaie encore d'aller et venir entre les deux villes autant que possible, mais les souvenirs s'effacent peu à peu, la relation semble s'être un peu distendue, peut-être tenue aujourd'hui par quelques photos récentes qui prouvent encore que le passé a bien existé.\n\nAh, et bienvenue dans le Jiangxi — si vous aimez les cuisine épicés, la céramique et un peu d'histoire et de culture.",
    "journey.cat.UK.title":"Royaume-Uni",
    "journey.cat.UK.body":"Le Royaume-Uni a été le premier nouveau pays que j'ai vraiment eu l'occasion de découvrir, il a accompagné mes quatre années d'université et pourrait presque être considéré comme mon deuxième chez-moi.\n\nJ'ai vécu assez longtemps à Coventry, que j'appelle souvent « Cov-village » plutôt qu'une ville. Après tout, comment un endroit dont on peut faire le tour du centre-ville en 20 minutes, sans bâtiment ni événements particulièrement remarquables, pourrait-il vraiment être considéré comme intéressant ? Je me suis retrouvée là parce que j'avais choisi l'Université de Warwick. J'ai eu la chance d'y rencontrer de nouveaux amis et d'y renouer avec quelques anciens liens.\n\nJ'aime beaucoup le Royaume-Uni, surtout son climat et ce mélange de décontraction et de politesse qui semble venir naturellement avec l'Europe. Même si j'ai obtenu mon diplôme avec des résultats assez mauvais, je ne me suis jamais privée en chemin. Je suis allée à Londres plus de 20 fois au cours de ces quatre années. Il semble donc que je sois toujours un peu attirée par les grandes villes.",
    "journey.cat.IS.title":"Islande",
    "journey.cat.IS.body":"C'était autrefois un endroit dont je ne faisais que rêver.\n\nTout a commencé par régler ma région sur l'Islande. Puis les photographies des paysages islandais ont commencé à apparaître devant mes yeux, jusqu'à ce que j'arrive finalement sur cette petite île, à la fois solitaire et heureuse.\n\nC'était aussi mon premier voyage avec des inconnus et mon premier voyage en voiture. Les glaciers, les étendues enneigées, les aurores boréales, l'observation des baleines... tout reste encore très vif dans ma mémoire. Le requin fermenté, la viande de baleine et la viande de renne sont également devenus des incontournables à goûter.\n\nLes paysages de mes rêves ont finalement été atteints. Toi aussi, viens admirer son printemps, son été, son automne et son hiver.",
    "journey.cat.FR.title":"France",
    "journey.cat.FR.body":"Le seul pays où je ne vis pas et où je reviens pourtant encore et encore.Jusqu'à présent, deux séjours à Paris, deux fois dans les Alpes, avec des passages par différents petits villages en chemin.\n\nC'est aussi pour cela que j'ai commencé à apprendre le français, même si je n'en connais encore que quelques bases.\n\nAinsi, je me souviens encore des rues que j'avais parcourues à Paris cette année-là. La deuxième fois, en arrivant à un carrefour, je me suis rendu compte : « Ah, c'était ici. Je me souviens de cet endroit… » Seulement, à l'époque, j'étais partie dans une autre direction.",
    she:"Elle",
    contact:"Contact",
    news:"Nouvelles",

    // project.html + P1..P8.html
    "project.intro": "Une étagère de choses que j'ai créées — certaines bien rangées, d'autres encore en cours.",
    "project.moreSoon": "D'autres étagères bientôt.",
    "project.slides": "Voir les diapositives (.pptx)",
    "project.imgPlaceholder": "Ajouter une image du projet",
    "project.p1.title": "Projet 01",
    "project.p1.desc": "Ajoutez une brève description de ce projet — ce que c'est, ce que vous avez créé et ce que vous en avez retenu.",
    "project.p2.title": "Projet 02",
    "project.p2.desc": "Ajoutez une brève description de ce projet — ce que c'est, ce que vous avez créé et ce que vous en avez retenu.",
    "project.p3.title": "Projet 03",
    "project.p3.desc": "Ajoutez une brève description de ce projet — ce que c'est, ce que vous avez créé et ce que vous en avez retenu.",
    "project.p4.title": "Projet 04",
    "project.p4.desc": "Ajoutez une brève description de ce projet — ce que c'est, ce que vous avez créé et ce que vous en avez retenu.",
    "project.p5.title": "Projet 05",
    "project.p5.desc": "Ajoutez une brève description de ce projet — ce que c'est, ce que vous avez créé et ce que vous en avez retenu.",
    "project.p6.title": "Projet 06",
    "project.p6.desc": "Ajoutez une brève description de ce projet — ce que c'est, ce que vous avez créé et ce que vous en avez retenu.",
    "project.p7.title": "Projet 07",
    "project.p7.desc": "Ajoutez une brève description de ce projet — ce que c'est, ce que vous avez créé et ce que vous en avez retenu.",
    "project.p8.title": "Projet 08",
    "project.p8.desc": "Ajoutez une brève description de ce projet — ce que c'est, ce que vous avez créé et ce que vous en avez retenu.",

    // news.html
    d1:"27 Juil 2026",
    b1:"Enfin commencé à concevoir ce site!!! Encore en pleine réflexion...(en regardant comment les s'y prennent",
    d2:"29 Juil 2026",
    b2:"Une nuit blnche pour travailler sur ce site, avec plain d'idées à discuter avec l'IA.^^",
    d3:"03 Août 2026",
    b3:'Un thème intitulé « She » pour ce petit projet, mais après mûre réflexion, toujours aucune idée de la manière de me décrire en détail. Mis de côté pour l’instant...',
    d4:"17 Août 2026",
    b4:"Modifier la page web avec texte noir sur fond blanc au texte blanc sur fond noir, peut-être pour garder ce style discret et cool comme moi. Même envie de remplacer la police par mon écriture manuscrite, mais ce serait peut-être un peu trop difficile?!",

    // contact.html
    labelEmail: "E-mail",
    chInstagram: "Instagram",
    chWeibo: "Weibo",
    chYoutube: "YouTube",
    chAck: "Anthropic Claude",
    chCopyright: "© 2026 Arana. Tous droits réservés.",
    "contact.direct.title": "Me contacter directement",
    "contact.form.title": "Envoyer un message",
    "contact.form.firstName": "Prénom",
    "contact.form.lastName": "Nom",
    "contact.form.message": "Message",
    "contact.form.messagePlaceholder": "Écrivez votre message ici…",
    "contact.form.submit": "Envoyer",
    "contact.form.success": "Merci — votre message est en route. Je vous répondrai bientôt.",
    "contact.form.error": "Une erreur est survenue lors de l'envoi. Merci de m'écrire directement à",
  },
 


  "zh-Hans": {
    // shared chrome (top bar / lang switcher) — HomePage.html + Info.html
    name1: "YUE",
    navHome: "首页",
    navAbout: "关于",
    language: "语言",

    // Info.html — values
    name2: "月亮",
    location1: "南昌",
    location2: "考文垂",
    title: "学生",
    school: "华威大学",
    majorEEE: "电子电气工程",
    skillHardware: "硬件",
    skillSoftware: "软件",
    hobbySkiing: "滑雪",
    hobbyTravelling: "旅行",
    hobbyPiano: "钢琴",
    hobbyGuitar: "吉他",
    hobbyPhotography: "摄影",
    hobbyMixology: "调酒",

    // Info.html — struct/class field labels
    labelBasedIn: "所在地",
    labelTitle: "角色",
    labelSchool: "学校",
    labelMajor: "专业",
    labelEmail: "邮箱",
    labelCore: "核心",
    labelCreative: "创意",
    labelOffline: "业余",
    labelRole: "角色",
    labelEducation: "教育",
    labelHobbies: "爱好",

    // HomePage.html
    back:"← 返回",
    info:"关于",
    journey:"旅程",
    portfolio:"作品集",
    "journey.globe.showAll":"显示全部",
    "journey.globe.caption":"拖动旋转 · 滚动缩放",
    "journey.cat.CN-JX.title":"江西",
    "journey.cat.CN-JX.body":"南昌，九江，江西省……\n我对此地有着18年的感情。\n\n我出生于南昌，不过幼年在九江度过，小学后才搬回南昌。\n\n放学后喜欢在校门口的小卖部乱逛，市区的标志景点也会因为要完成作文而逛遍。我慢慢长大，看着城市的建筑拆了又建，路面凿了又补，地铁一条条通向远方，不断丰富的活动和食物，应该是繁华的象征吧。\n\n我仍尽可能在两市间多转转，但事实上回忆在慢慢磨灭，关系好似有了隔阂，或许靠着一些近期照片证明过去。\n\n啊对了，欢迎你来江西玩，如果你爱吃辣，爱陶瓷，爱一些历史文化。",
    "journey.cat.UK.title":"英国",
    "journey.cat.UK.body":"英国是我第一次抵达的新的国家，占据了我整个大学四年，也可以被称为我的第二故乡。\n\n我短暂长居在考文垂，我经常称它为考村而非城市，毕竟在一个市中心20分钟便可以逛完并且没有特殊建筑和活动的地方怎能算得上有意思？选择这里是因为选择了华威大学，很荣幸在这里认识了一些新朋友，也续上一些旧缘。\n\n很喜欢英国，尤其是这里的天气和欧洲自带的些许松弛和礼貌。虽然我很糟糕得毕业了，但还是从不亏待自己。这四年去了伦敦不下20次，看来还是有些向往大城市的。",
    "journey.cat.IS.title":"冰岛",
    "journey.cat.IS.body":"这是曾经幻想过的地方。\n\n从地区设置成冰岛开始，再到关于冰岛的风景摄影作品映入我眼帘，最终抵达这个孤独且幸福的小岛。\n\n这是首次与陌生人出游且首次自驾旅行。无论是冰川，雪原，极光，观鲸…都记忆犹新。鲨鱼肉，鲸鱼肉，鹿肉也成了必要打卡物。\n\n梦里的场景终究抵达，你也要来欣赏它的春秋冬夏。",
    "journey.cat.FR.title":"法国",
    "journey.cat.FR.body":"唯一一个非常驻国家来了一次又一次。迄今为止，两次在巴黎，两次上阿尔卑斯山，期间途径不同的小镇。\n\n为此还开始学习了法语，不过仍然是些皮毛。\n\n如此，我记得那年在巴黎城区走过的路。当我第二次有走到十字路口后发现，原来是这里啊，我记得这里…只是当初的我走向了另一个方向",
    she:"她",
    contact:"联系",
    news:"新闻",

    // project.html + P1..P8.html
    "project.intro": "我做过的一些东西，摆在架子上——有些整齐，有些还在进行中。",
    "project.moreSoon": "更多架子即将上线。",
    "project.slides": "查看幻灯片 (.pptx)",
    "project.imgPlaceholder": "添加项目图片",
    "project.p1.title": "项目 01",
    "project.p1.desc": "在这里添加这个项目的简短描述——它是什么、你做了什么、学到了什么。",
    "project.p2.title": "项目 02",
    "project.p2.desc": "在这里添加这个项目的简短描述——它是什么、你做了什么、学到了什么。",
    "project.p3.title": "项目 03",
    "project.p3.desc": "在这里添加这个项目的简短描述——它是什么、你做了什么、学到了什么。",
    "project.p4.title": "项目 04",
    "project.p4.desc": "在这里添加这个项目的简短描述——它是什么、你做了什么、学到了什么。",
    "project.p5.title": "项目 05",
    "project.p5.desc": "在这里添加这个项目的简短描述——它是什么、你做了什么、学到了什么。",
    "project.p6.title": "项目 06",
    "project.p6.desc": "在这里添加这个项目的简短描述——它是什么、你做了什么、学到了什么。",
    "project.p7.title": "项目 07",
    "project.p7.desc": "在这里添加这个项目的简短描述——它是什么、你做了什么、学到了什么。",
    "project.p8.title": "项目 08",
    "project.p8.desc": "在这里添加这个项目的简短描述——它是什么、你做了什么、学到了什么。",

    // news.html
    d1:"2026.07.27",
    b1:"终于开始设计这个网站了！！！仍在构思中…（看看其他人怎么做的。",
    d2:"2026.07.29",
    b2:"为了做这个网站而熬通宵，有很多想法跟AI聊^^。",
    d3:"2026.08.03",
    b3:'给自己定了个专题叫“她”，但思索半天也不知道应该如何详细地描述我自己，准备暂时搁置...',
    d4:"2026.08.17",
    b4:"将网页白底黑字改成黑底白字，或许是为了保持本人缄默且酷的风格kk。甚至很想把字体改成我的手写体，但这未免有些太难了？！",

    // contact.html
    chInstagram: "Instagram",
    chWeibo: "微博",
    chYoutube: "YouTube",
    chAck: "Anthropic Claude",
    chCopyright: "© 2026 Arana。保留所有权利。",
    "contact.direct.title": "直接联系我",
    "contact.form.title": "发送消息",
    "contact.form.firstName": "名",
    "contact.form.lastName": "姓",
    "contact.form.message": "留言",
    "contact.form.messagePlaceholder": "在此写下你的留言…",
    "contact.form.submit": "发送",
    "contact.form.success": "谢谢，你的留言已发送，我会尽快回复你。",
    "contact.form.error": "发送时出了点问题，请直接发邮件给我：",
  },



  "zh-Hant": {
    // shared chrome (top bar / lang switcher) — HomePage.html + Info.html
    name1: "YUE",
    navHome: "首頁",
    navAbout: "資訊",
    language: "語言",

    // Info.html — values
    name2: "月亮",
    location1: "南昌",
    location2: "考文垂",
    title: "學生",
    school: "華威大學",
    majorEEE: "電子電氣工程",
    skillHardware: "硬體",
    skillSoftware: "軟體",
    hobbySkiing: "滑雪",
    hobbyTravelling: "旅行",
    hobbyPiano: "鋼琴",
    hobbyGuitar: "吉他",
    hobbyPhotography: "攝影",
    hobbyMixology: "調酒",

    // Info.html — struct/class field labels
    labelBasedIn: "所在地",
    labelTitle: "角色",
    labelSchool: "學校",
    labelMajor: "專業",
    labelYear: "年份",
    labelCore: "核心",
    labelCreative: "創意",
    labelOffline: "業餘",
    labelRole: "角色",
    labelEducation: "教育",
    labelHobbies: "愛好",

    // HomePage.html
    back:"← 返回",
    info:"關於",
    journey:"旅程",
    portfolio:"專案",
    "journey.globe.showAll":"顯示全部",
    "journey.globe.caption":"拖曳旋轉 · 捲動縮放",
    "journey.cat.CN-JX.title":"江西",
    "journey.cat.CN-JX.body":"南昌，九江，江西省……\n我對此地有著18年的感情。\n\n我出生於南昌，不過幼年在九江度過，小學後才搬回南昌。\n\n放學後喜歡在校門口的小賣部亂逛，市區的標誌景點也會因為要完成作文而逛遍。我慢慢長大，看著城市的建築拆了又建，路面鑿了又補，地鐵一條條通向遠方，不斷豐富的活動和食物，應該是繁華的象徵吧。\n\n我仍盡可能在兩市間多轉轉，但事實上回憶在慢慢磨滅，關係好似有了隔閡，或許靠著一些近期照片證明過去。\n\n啊對了，歡迎你來江西玩，如果你愛吃辣，愛陶瓷，愛一些歷史文化。",
    "journey.cat.UK.title":"英國",
    "journey.cat.UK.body":"英國是我第一次抵達的新的國家，佔據了我整個大學四年，也可以被稱為我的第二故鄉。\n\n我短暫長居在考文垂，我經常稱它為考村而非城市，畢竟在一個市中心20分鐘便可以逛完並且沒有特殊建築和活動的地方怎能算得上有意思？選擇這裡是因為選擇了華威大學，很榮幸在這裡認識了一些新朋友，也續上一些舊緣。\n\n很喜歡英國，尤其是這裡的天氣和歐洲自帶的些許鬆弛和禮貌。雖然我很糟糕得畢業了，但還是從不虧待自己。這四年去了倫敦不下20次，看來還是有些嚮往大城市的。",
    "journey.cat.IS.title":"冰島",
    "journey.cat.IS.body":"這是曾經幻想過的地方。\n\n從將地區設定成冰島開始，到關於冰島的風景攝影作品映入眼簾，最終抵達這座孤獨且幸福的小島。\n\n這是首次與陌生人出遊，也是首次自駕旅行。無論是冰川、雪原、極光、觀鯨……都記憶猶新。鯊魚肉、鯨魚肉和馴鹿肉，也成了必須打卡的體驗。\n\n夢裡的場景終究抵達，你也要來欣賞它的春夏秋冬。",
    "journey.cat.FR.title":"法國",
    "journey.cat.FR.body":"唯一一個一次又一次前往的非定居國家。迄今為止，兩次在巴黎，兩次上阿爾卑斯山，其間也途經了不同的小鎮。。\n\n也因此開始學習法語，不過至今仍只學了些皮毛。\n\n如此，仍記得那年在巴黎城區走過的路。第二次走到一個十字路口時才發現，原來是這裡啊，我記得這裡……只是當初的我，走向了另一個方向。",
    she:"她",
    contact:"聯絡",
    news:"新聞",

    // project.html + P1..P8.html
    "project.intro": "我做過的一些東西，擺在架子上——有些整齊，有些還在進行中。",
    "project.moreSoon": "更多架子即將上線。",
    "project.slides": "查看投影片 (.pptx)",
    "project.imgPlaceholder": "添加專案圖片",
    "project.p1.title": "專案 01",
    "project.p1.desc": "在這裡添加這個專案的簡短描述——它是什麼、你做了什麼、學到了什麼。",
    "project.p2.title": "專案 02",
    "project.p2.desc": "在這裡添加這個專案的簡短描述——它是什麼、你做了什麼、學到了什麼。",
    "project.p3.title": "專案 03",
    "project.p3.desc": "在這裡添加這個專案的簡短描述——它是什麼、你做了什麼、學到了什麼。",
    "project.p4.title": "專案 04",
    "project.p4.desc": "在這裡添加這個專案的簡短描述——它是什麼、你做了什麼、學到了什麼。",
    "project.p5.title": "專案 05",
    "project.p5.desc": "在這裡添加這個專案的簡短描述——它是什麼、你做了什麼、學到了什麼。",
    "project.p6.title": "專案 06",
    "project.p6.desc": "在這裡添加這個專案的簡短描述——它是什麼、你做了什麼、學到了什麼。",
    "project.p7.title": "專案 07",
    "project.p7.desc": "在這裡添加這個專案的簡短描述——它是什麼、你做了什麼、學到了什麼。",
    "project.p8.title": "專案 08",
    "project.p8.desc": "在這裡添加這個專案的簡短描述——它是什麼、你做了什麼、學到了什麼。",

    // news.html
    d1:"2026.07.27",
    b1:"終於開始設計這個網站了！！！仍在構思中……（看看其他人怎麼做的。",
    d2:"2026.07.29",
    b2:"為了做這個網站而熬通宵，還有很多想法想跟 AI 聊聊 ^^。",
    d3:"2026.08.03",
    b3:'給自己定了個主題叫「她」，但思索半天，還是不知道該如何詳細地描述自己。暫時擱置...',
    d4:"2026.08.17",
    b4:"將網頁的白底黑字改成黑底白字，或許是為了保持本人那種沉默又酷的風格kk。甚至很想把字體改成自己的手寫體，但這未免有些太難了？！",

    // contact.html
    labelEmail: "電郵",
    chInstagram: "Instagram",
    chWeibo: "微博",
    chYoutube: "YouTube",
    chAck: "Anthropic Claude",
    chCopyright: "© 2026 Arana。保留所有權利。",
    "contact.direct.title": "直接聯絡我",
    "contact.form.title": "傳送訊息",
    "contact.form.firstName": "名",
    "contact.form.lastName": "姓",
    "contact.form.message": "留言",
    "contact.form.messagePlaceholder": "在此寫下你的留言…",
    "contact.form.submit": "傳送",
    "contact.form.success": "謝謝，你的留言已傳送，我會盡快回覆你。",
    "contact.form.error": "傳送時出了點問題，請直接寄信給我：",
  }
};

const SUPPORTED = ["en-GB", "fr-FR", "zh-Hans", "zh-Hant"];

// 2. First-time visitors: choose from their device setting.
function detectLanguage() {
  const pref = navigator.language || "en-GB";
  if (SUPPORTED.includes(pref)) return pref;
  if (pref.startsWith("fr")) return "fr-FR";
  if (pref === "zh-TW" || pref === "zh-HK" || pref === "zh-Hant") return "zh-Hant";
  if (pref.startsWith("zh")) return "zh-Hans";
  return "en-GB";
}

// 3. The shared memory across pages: read + write the saved choice.
function getSavedLanguage() {
  try { return localStorage.getItem("lang"); } catch (e) { return null; }
}
function saveLanguage(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

// 4. Apply a language to whatever page we're currently on.
function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang;
  document.querySelectorAll("[data-language]").forEach(el => {
    const key = el.getAttribute("data-language");
    if (dict[key]) el.textContent = dict[key];
  });

  const label = document.getElementById("langBtnLabel");
  if (label) label.textContent = dict.label;
  document.querySelectorAll("#langMenu button").forEach(b => {
    b.setAttribute("aria-current", b.dataset.lang === lang ? "true" : "false");
  });

  saveLanguage(lang);   // <-- this is what carries the choice to the next page
}

// 5. Build the language button + menu, so every page just needs
//    <div id="lang-switcher"></div> in its header.
function buildSwitcher() {
  const mount = document.getElementById("lang-switcher");
  if (!mount) return;

  mount.className = "lang";
  mount.innerHTML = `
    <button class="lang-btn" id="langBtn" aria-haspopup="true" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <circle cx="12" cy="12" r="9"/>
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>
      </svg>
      <span id="langBtnLabel">English (UK)</span>
    </button>
    <div class="lang-menu" id="langMenu" role="menu">
      <button role="menuitem" data-lang="en-GB">English (UK)</button>
      <button role="menuitem" data-lang="fr-FR">Français (FR)</button>
      <button role="menuitem" data-lang="zh-Hans">简体中文</button>
      <button role="menuitem" data-lang="zh-Hant">繁體中文</button>
    </div>`;

  const btn = document.getElementById("langBtn");
  const menu = document.getElementById("langMenu");

  btn.addEventListener("click", e => {
    e.stopPropagation();
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  menu.querySelectorAll("button").forEach(item => {
    item.addEventListener("click", () => {
      setLanguage(item.dataset.lang);
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("click", () => {
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  });
}

// 6. On every page load: build the switcher, then apply the language.
//    Saved choice wins; if there's none (first visit), use the device.
document.addEventListener("DOMContentLoaded", () => {
  buildSwitcher();
  setLanguage(getSavedLanguage() || detectLanguage());
});