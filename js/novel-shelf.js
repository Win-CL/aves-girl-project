/* ========================================
   AVES GIRL PROJECT / NOVEL SHELF
   各話のタイトル・あらすじ・表紙画像・本文URLを管理
======================================== */

const books = [
    {
        "number": 1,
        "title": "侵入者",
        "subtitle": "PROLOGUE",
        "description": "夜の森で侵入者を撃退していた文乃の前に、姿の見えない襲撃者が現れる。視覚・聴覚・嗅覚を封じられた文乃は、初めて侵入者を取り逃がしてしまう。",
        "outline": "夜の森で二人組の侵入者を追い詰め、任務を終えた鳴無文乃。後輩の導ヶ谷光路と通信で言葉を交わしていたところ、姿の見えない襲撃者から狙撃を受ける。頬に傷を負い、インカムも失った文乃は、相手の姿を捉えられないまま撤退を選ぶ。",
        "cover": "assets/cover/cover_01.png",
        "reader": null
    },
    {
        "number": 2,
        "title": "日常",
        "subtitle": "CHAPTER 02",
        "description": "司令部で侵入者が二人いたことを知る文乃。警戒を続けながら日常生活に戻り、学園でライミィや珠月先生と交流する。授業では、カタバネ市を取り巻く謎の空間とコロニーの世界について学ぶ。",
        "outline": "作戦を終えて司令部に戻った文乃は、センサーに映った侵入者が二人だったと知る。串木野依澄は、片方を透明化の異能を持つ運び屋ティティ・ラキウェヒだろうと推測するが、もう一人の正体も目的も分からない。文乃は日常生活に戻りながら警戒を続けるよう命じられ、学園ではライミィや嘉冠珠月先生と交流する。授業では、カタバネ市の周囲を囲む謎の空間、点在するコロニー、空間を越えて人が移動する可能性について説明を受ける。",
        "cover": "assets/cover/cover_02.png",
        "reader": null
    },
    {
        "number": 3,
        "title": "藍色の箱",
        "subtitle": "CHAPTER 03",
        "description": "カタバネ市にインレイ・グリントローヴの古物店が開店する。店の宝石箱から四人の仲間が現れ、この店が六人で企てるテロの拠点であることが明らかになる。",
        "outline": "カタバネ市で新たな店舗契約がまとまり、インレイ・グリントローヴの古物店が開かれる。隣に座るペドローナと不動産屋の契約が済むと、インレイは棚から宝石箱を下ろし、蓋を少し開ける。中から青紹彬、イヴ・シャルベール・ダーウィン、螺子抜さとり、《D・D》の四人が現れる。六人で企てるテロの拠点が、この古物店だった。運び屋のティティは彼女たちを市内へ運び終えた時点で仕事を終えており、別行動を取っている。",
        "cover": "assets/cover/cover_03.png",
        "reader": null
    },
    {
        "number": 4,
        "title": "違和感",
        "subtitle": "CHAPTER 04",
        "description": "ペドローナと青紹彬が文乃の高校に編入する。正式な手続きだと説明されるが、文乃は侵入者ではないかと疑う。ペドローナは文乃の頬の傷を手掛かりに探りを入れる。",
        "outline": "ペドローナと青紹彬が文乃の通う高校へ編入してくる。文乃はティティの手引きで侵入してきた者たちではないかと疑うが、ペドローナは正式な手続きで編入したと説明する。それは嘘だが、ペドローナの異能によって嘘と見抜くことはできない。ペドローナは文乃の頬に貼られた絆創膏を見て、ティティが付けた傷ではないかと考え、探りを入れる。",
        "cover": "assets/cover/cover_04.png",
        "reader": null
    },
    {
        "number": 5,
        "title": "サーカスのチケット",
        "subtitle": "CHAPTER 05",
        "description": "ペドローナと青紹彬にサーカスへ招待された文乃は、渡されたチケットを街の知り合いたちに配って回る。",
        "outline": "ペドローナと青紹彬から、自分たちのサーカスを見に来ないかと誘われた文乃は、約束を交わしてチケットを受け取る。街に出た文乃は、中華料理屋の娘・竹清歌つづら、酒とパチンコに溺れるニートの笠原トワ、街外れで果樹園を営む雨覆摩耶、大工の梁馬榉など、街の知り合いたちにチケットを配って回る。",
        "cover": "assets/cover/cover_05.png",
        "reader": null
    },
    {
        "number": 6,
        "title": "隣の芝",
        "subtitle": "CHAPTER 06",
        "description": "作戦決行までの空白期間、仲間たちは目立たないことを条件に自由行動を取る。それぞれが街や自室で思い思いの時間を過ごしていた。",
        "outline": "ペドローナたちの作戦決行までは、まだ日にちがある。各自は目立たないことを約束したうえで、自由に街中で行動する。ペドローナと紹彬はカフェでスイーツを楽しみ、ティティは別行動でウィンドウショッピングをする。イヴとインレイは外出せず趣味に没頭し、《D・D》は作戦の重要な鍵となるため外出を禁じられる。さとりがどこで過ごしているかは分からないが、いつものこととして誰も気に留めない。",
        "cover": "assets/cover/cover_06.png",
        "reader": null
    },
    {
        "number": 7,
        "title": "道化師",
        "subtitle": "CHAPTER 07",
        "description": "サーカス当日。仮面を付けた道化師として舞台に立つペドローナの胸中には、故郷のコロニーを救うため、他のコロニーを奪う計画が渦巻いていた。",
        "outline": "サーカス当日、小規模ながらもテントが張られ、その中ではさまざまなパフォーマンスが観客を沸かせていた。仮面で顔を隠した道化師のペドローナは、舞台の裏で自分たちのいたコロニーの限界が近づいていることを思う。仲間たちが生き残るには、別のコロニーを奪わなければならない。その思いが彼女の胸中を占めていた。",
        "cover": "assets/cover/cover_07.png",
        "reader": null
    },
    {
        "number": 8,
        "title": "標的",
        "subtitle": "CHAPTER 08",
        "description": "螺子抜さとりの異能によって、知代雪の居場所が敵側に知られてしまう。彼女たちの狙いは、雪の無力化と結界の解除、そして《カタバネ様の力》の奪取だった。",
        "outline": "螺子抜さとりの異能によって、知代雪の居場所がペドローナたちに露見する。テロリスト側の目的は、雪を無力化してカタバネ市を覆う結界を取り除くこと。そして、雪の能力を街全体を覆えるほどに強大なものへと底上げしている、《カタバネ様の力》と噂される何かを奪うことだった。",
        "cover": "assets/cover/cover_08.png",
        "reader": null
    },
    {
        "number": 9,
        "title": "防衛作戦",
        "subtitle": "CHAPTER 09",
        "description": "文乃は、知代雪が結界によってカタバネ市を外部の侵食から守っていることを知る。その力の源と、テロリストや外部の軍人がそれを狙う理由も明らかになる。",
        "outline": "知代雪の護衛が部隊の目的だとは知っていたものの、その具体的な内容を知らなかった文乃。ここでカタバネ市一帯の空間が周辺から徐々に侵食されており、雪が街を結界で覆って侵食を防いでいることを知る。雪の能力を底上げしているのは、街の守り神《カタバネ様》から与えられた《異能を進化させる力》だった。テロリストたちや外部から来る軍人も、その力を狙っている。",
        "cover": "assets/cover/cover_09.png",
        "reader": null
    },
    {
        "number": 10,
        "title": "直接対決",
        "subtitle": "CHAPTER 10",
        "description": "ペドローナは知代雪のいる神社へ正面から乗り込む。しかし、雪を守る串木野依澄が立ちはだかり、直後には狙撃も発生。文乃は狙撃手ティティを追跡する。",
        "outline": "ペドローナは知代雪のいる神社へ堂々と乗り込む。嘘を疑われない異能を使い、雪に接触して連れ出し、情報を聞き出すつもりだった。しかし、そこに立ちはだかった串木野依澄は、雪に近づく者を排除すると決めていた。依澄は有無を言わさず刀を突き立て、ペドローナの時を止める。その直後、依澄に向けてライフル弾が飛来する。間一髪で弾いた依澄のもとを離れ、文乃は狙撃手ティティ・ラキウェヒを追跡する。",
        "cover": "assets/cover/cover_10.png",
        "reader": null
    },
    {
        "number": 11,
        "title": "導きの光",
        "subtitle": "CHAPTER 11",
        "description": "透明化で文乃を翻弄するティティに対し、光路のテレパシーによる支援が突破口となる。文乃はティティを撃破し、偶然出会ったライミィと念のため行動を共にする。",
        "outline": "姿を消す異能で文乃を翻弄するティティ・ラキウェヒ。しかし、光路が脳内のイメージをテレパシーで送る異能によって文乃を支援し、ティティを撃破する。戦闘後、文乃はライミィ・アバンドールと偶然に鉢合わせる。念のため、文乃はライミィと同行することにした。",
        "cover": "assets/cover/cover_11.png",
        "reader": null
    },
    {
        "number": 12,
        "title": "決壊",
        "subtitle": "CHAPTER 12",
        "description": "さとりが雪の結界をこじ開けるが、帆風多加那が撃退する。しかし《カタバネ様の力》は雪のもとを離れ、敵側の仲間たちが再び集結する。",
        "outline": "螺子抜さとりが知代雪の結界の一部を異能でこじ開ける。危機を察知して神社に控えていた帆風多加那が異能で武器を奪い、さとりを撃退するものの、あと一歩のところで逃げられる。雪は無事だったが、雪が制御していた《カタバネ様の力》はそのもとを離れてしまう。さとりと青紹彬が合流したところで、インレイの異能によってイヴと《D・D》が現れる。",
        "cover": "assets/cover/cover_12.png",
        "reader": null
    },
    {
        "number": 13,
        "title": "渇き",
        "subtitle": "CHAPTER 13",
        "description": "文乃は《D・D》と遭遇し、その異能によって急激な脱水症状に陥る。絶体絶命の文乃を、突如現れた笠原トワが救い出し、戦線から離脱する。",
        "outline": "ティティを撃破して戻ってきた文乃は、《D・D》と邂逅する。「コーカスレース」という声が響き、文乃は身構えるが、すぐには何も起きない。無力化しようと距離を詰めた瞬間、喉の渇き、視界の霞み、吐き気、意識の混濁に襲われ、その場に倒れ伏す。絶体絶命のなか、天から下りてきた笠原トワが、動くと急速に水分を奪われると全員に告げ、文乃を拾い上げて戦線を離脱する。",
        "cover": "assets/cover/cover_13.png",
        "reader": null
    },
    {
        "number": 14,
        "title": "とんずら",
        "subtitle": "CHAPTER 14",
        "description": "文乃とトワが離脱しても戦況は好転しない。紹彬、イヴ、《D・D》、さとりが合流し、インレイの異能で再び開いた空間の入口から逃走する。",
        "outline": "文乃とトワがその場を離れても状況は改善しない。青紹彬、イヴ、《D・D》、螺子抜さとりの四人が合流する。依澄たちに察知されないように異能を解除したうえで、インレイの異能によって空間に入口を再び発生させ、そこから逃げていく。",
        "cover": "assets/cover/cover_14.png",
        "reader": null
    },
    {
        "number": 15,
        "title": "万人に効く毒",
        "subtitle": "CHAPTER 15",
        "description": "トワに救出された文乃は作戦拠点の救護室へ運ばれる。Avesのツーチムニーズ・サザーランドは極度の脱水症状と診断し、その危険性を光路たちに告げる。",
        "outline": "笠原トワの助けで戦線を離脱した文乃は、作戦拠点の救護室へ急いで運び込まれる。診断を下したのは、Avesであるツーチムニーズ・サザーランド。彼女の見立てでは、文乃は極度の脱水症状に陥っていた。病気ではないことに安堵する光路だったが、ツーチムニーズは、脱水症状でも人は死ぬし、下手な病よりもずっと恐ろしいと釘を刺す。",
        "cover": "assets/cover/cover_15.png",
        "reader": null
    },
    {
        "number": 16,
        "title": "カタバネ様争奪戦",
        "subtitle": "CHAPTER 16",
        "description": "雪のもとを離れた《カタバネ様の力》が新たな脅威となる。文乃以外の仲間たちが捜索に乗り出し、アロアと珠月の異能が重要な手掛かりとなる。",
        "outline": "一度は窮地を脱したものの、《カタバネ様の力》が知代雪の管理から外れ、どこかへ行ってしまった。雪本来の異能だけでは侵食を防ぎきれず、やがて人の住める場所が失われる恐れがある。さらに、その力が悪しき者の手に渡れば大量殺戮も可能になる。文乃はまだ動けないため、ほかの者たちが総出で捜索する。痕跡さえあれば対象を追えるアロア・ファンガレイと、一度見聞きしたものを忘れない嘉冠珠月の異能が活躍する。",
        "cover": "assets/cover/cover_16.png",
        "reader": null
    },
    {
        "number": 17,
        "title": "老戦士たち",
        "subtitle": "CHAPTER 17",
        "description": "空中を移動する《カタバネ様の力》を追った紹彬は、摩耶の果樹園にたどり着く。そこで待ち受けていた梁馬榉の異能によって、紹彬は弾き飛ばされる。",
        "outline": "青紹彬は、空中に物質を固定して空を駆ける異能で、飛びながら移動する《カタバネ様の力》を追う。たどり着いたのは街外れにある雨覆摩耶の果樹園だった。そこでは摩耶と梁馬榉が茶を飲みながら将棋を打っていた。紹彬が《カタバネ様の力》を捕らえようとした瞬間、梁馬榉が木槌の打撃を遠隔で伝える異能を使い、紹彬を弾き飛ばす。《カタバネ様の力》は古くからの知己である摩耶のもとへ逃げ込んでいた。",
        "cover": "assets/cover/cover_17.png",
        "reader": null
    },
    {
        "number": 18,
        "title": "攫われた！",
        "subtitle": "CHAPTER 18",
        "description": "《カタバネ様の力》の捜索で隙が生じた間に、ライミィが攫われてしまう。イヴはライミィの異能を見極めるが、求めていた強力なAvesではないと判断する。",
        "outline": "各自が《カタバネ様の力》を探している隙を突かれ、ライミィ・アバンドールが攫われてしまう。青紹彬の案によって、ライミィをペドローナ・ジェスターおよびティティ・ラキウェヒとの交換人質にしようとしていた。ライミィの血を舐めたイヴは彼女の異能を知り、「ハズレだな」と言い捨てる。イヴは《D・D》の予備案となる、強力な異能を持つAvesを探していた。",
        "cover": "assets/cover/cover_18.png",
        "reader": null
    },
    {
        "number": 19,
        "title": "覚醒",
        "subtitle": "CHAPTER 19",
        "description": "脱水症状から回復した文乃は、摩耶から届けられた《カタバネ様の力》によって異能を一時的に覚醒させる。行きたい場所を思い浮かべて駆け出すだけで移動できるようになり、ライミィのもとへ向かう。",
        "outline": "脱水症状の危険域を脱した文乃は、すぐにでもライミィを助けに行きたいが、彼女を攫ったイヴたちの居場所は分からない。そこへ摩耶から《カタバネ様の力》が届けられ、文乃の異能が一時的に覚醒する。条件付きの瞬間移動だった能力は、行きたい場所を思い浮かべて駆け出すだけで、その場所へたどり着けるようになっていた。文乃がライミィを思い浮かべて飛んだ先は、インレイが隠れ家として使っていた宝石箱の中の空間だった。",
        "cover": "assets/cover/cover_19.png",
        "reader": null
    },
    {
        "number": 20,
        "title": "機転",
        "subtitle": "CHAPTER 20",
        "description": "宝石箱の中で敵五人と対峙した文乃。ライミィが《D・D》の異能発動音声を真似たことを見抜き、反撃の糸口をつかんで敵を降参へ追い込む。",
        "outline": "宝石箱の中の空間は古物店に似た雰囲気で、捕らわれたライミィとペドローナを除く五人がいた。五対一で不利な文乃の前に、《D・D》の異能発動の声「コーカスレース！」が響き、全員が動けなくなる。しかし、文乃は声を発した本人であるはずの《D・D》まで動揺していることを見逃さない。一度聞いた音を自在に発する異能を持つライミィが声を真似たのだと察した文乃は、《D・D》を無力化し、続いて戦闘能力を持つさとりも倒す。勝ち目を失ったイヴがいち早く降参する。",
        "cover": "assets/cover/cover_20.png",
        "reader": null
    }
];


/* ========================================
   READ BUTTON URL SETTINGS
   各話の読書画面へのリンクを自動登録
======================================== */
books.forEach((book) => {
    const episodeId = String(book.number).padStart(2, "0");

    book.reader = `reader.html?episode=${encodeURIComponent(episodeId)}`;
});


/* 10冊 x 4段 = 40冊分の棚。話数がある場所にだけ本を置く。 */
const shelfCapacity = 40;
const spineStyles = [
    { width: 88, height: 96, color: '#51364f' },
    { width: 72, height: 88, color: '#31546b' },
    { width: 94, height: 100, color: '#263d63' },
    { width: 78, height: 91, color: '#6d3b32' },
    { width: 84, height: 94, color: '#75502e' },
    { width: 68, height: 86, color: '#40513a' },
    { width: 92, height: 98, color: '#713f55' },
    { width: 76, height: 90, color: '#51416f' },
    { width: 86, height: 95, color: '#6b5a2e' },
    { width: 70, height: 87, color: '#354f4a' },
    { width: 90, height: 97, color: '#7a4636' },
    { width: 74, height: 89, color: '#3d4d73' },
    { width: 82, height: 93, color: '#5d3550' },
    { width: 96, height: 100, color: '#684126' },
    { width: 69, height: 85, color: '#465c35' },
    { width: 87, height: 94, color: '#70424d' },
    { width: 79, height: 92, color: '#2f5a63' },
    { width: 93, height: 99, color: '#5a4630' },
    { width: 73, height: 88, color: '#4c3a68' },
    { width: 85, height: 96, color: '#63383a' }
];

const bookHotspots = document.getElementById('bookHotspots');
const bookCoverImage = document.getElementById('bookCoverImage');
const bookCoverFallback = document.getElementById('bookCoverFallback');
const bookNumberBadge = document.getElementById('bookNumberBadge');
const coverTitle = document.getElementById('coverTitle');
const coverSubtitle = document.getElementById('coverSubtitle');
const bookDetailTitle = document.getElementById('bookDetailTitle');
const bookDescription = document.getElementById('bookDescription');
const readButton = document.getElementById('readButton');
const readStatus = document.getElementById('readStatus');
let selectedBook = null;

if (!bookHotspots || !bookCoverImage || !bookCoverFallback || !readButton) {
    console.error('Novel shelf: 必要なHTML要素が見つかりません。novel.htmlの目次画面を確認してください。');
} else {
    function selectBook(number) {
        const nextBook = books.find(book => book.number === number);
        if (!nextBook) return;
        selectedBook = nextBook;

        document.querySelectorAll('.book-spine').forEach(button => {
            const active = Number(button.dataset.bookNumber) === number;
            button.classList.toggle('is-selected', active);
            button.setAttribute('aria-pressed', String(active));
        });

        bookNumberBadge.textContent = String(number).padStart(2, '0');
        coverTitle.textContent = selectedBook.title;
        coverSubtitle.textContent = selectedBook.subtitle;
        bookDetailTitle.textContent = '第' + number + '話　' + selectedBook.title;
        bookDescription.textContent = selectedBook.description;

        const coverPath = selectedBook.cover;
        const requestedBookNumber = selectedBook.number;
        bookCoverImage.hidden = true;
        bookCoverFallback.hidden = false;
        bookCoverImage.onload = () => {
            if (selectedBook && selectedBook.number === requestedBookNumber) {
                bookCoverImage.hidden = false;
                bookCoverFallback.hidden = true;
                bookCoverImage.alt = '第' + requestedBookNumber + '話「' + selectedBook.title + '」の表紙';
            }
        };
        bookCoverImage.onerror = () => {
            if (selectedBook && selectedBook.number === requestedBookNumber) {
                bookCoverImage.hidden = true;
                bookCoverFallback.hidden = false;
                console.warn('表紙画像を読み込めませんでした: ' + coverPath);
            }
        };
        bookCoverImage.src = coverPath;

        readButton.disabled = !selectedBook.reader;
        readStatus.textContent = selectedBook.number === 1 ? '本文掲載中' : '詳細あらすじ掲載中';
    }

    for (let slotIndex = 0; slotIndex < shelfCapacity; slotIndex += 1) {
        const slot = document.createElement('div');
        slot.className = 'shelf-slot';
        const book = books[slotIndex];

        if (book) {
            const style = spineStyles[slotIndex % spineStyles.length];
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'book-spine';
            button.dataset.bookNumber = book.number;
            button.setAttribute('aria-label', '第' + book.number + '話「' + book.title + '」を選択');
            button.setAttribute('aria-pressed', 'false');
            button.title = '第' + book.number + '話「' + book.title + '」';
            button.style.width = style.width + '%';
            button.style.height = style.height + '%';
            button.style.background = 'linear-gradient(90deg,rgba(255,255,255,.14),transparent 24%,rgba(0,0,0,.28) 82%),' + style.color;

            const number = document.createElement('span');
            number.className = 'spine-number';
            number.textContent = String(book.number).padStart(2, '0');
            const title = document.createElement('span');
            title.className = 'spine-title';
            title.textContent = book.title;
            const mark = document.createElement('span');
            mark.className = 'spine-mark';
            mark.textContent = '✦';
            button.append(number, title, mark);
            button.addEventListener('click', () => selectBook(book.number));
            slot.appendChild(button);
        } else {
            slot.setAttribute('aria-hidden', 'true');
        }

        bookHotspots.appendChild(slot);
    }

    readButton.addEventListener('click', () => {
        if (selectedBook && selectedBook.reader) {
            window.location.href = selectedBook.reader;
        }
    });

    selectBook(1);
}

