// 各話の順番・目次表示・読み込み先を一元管理します。
// タイトル・あらすじは本棚（js/novel-shelf.js）と統一しています。
export const episodes = [
  {
    "id": "01",
    "number": "01",
    "title": "侵入者",
    "subtitle": "PROLOGUE",
    "description": "夜の森で侵入者を撃退していた文乃の前に、姿の見えない襲撃者が現れる。視覚・聴覚・嗅覚を封じられた文乃は、初めて侵入者を取り逃がしてしまう。",
    "file": "stories/episode-01.json",
    "status": "published"
  },
  {
    "id": "02",
    "number": "02",
    "title": "日常",
    "subtitle": "CHAPTER 02",
    "description": "司令部で侵入者が二人いたことを知る文乃。警戒を続けながら日常生活に戻り、学園でライミィや珠月先生と交流する。授業では、カタバネ市を取り巻く謎の空間とコロニーの世界について学ぶ。",
    "file": "stories/episode-02.json",
    "status": "provisional"
  },
  {
    "id": "03",
    "number": "03",
    "title": "藍色の箱",
    "subtitle": "CHAPTER 03",
    "description": "カタバネ市にインレイ・グリントローヴの古物店が開店する。店の宝石箱から四人の仲間が現れ、この店が六人で企てるテロの拠点であることが明らかになる。",
    "file": "stories/episode-03.json",
    "status": "provisional"
  },
  {
    "id": "04",
    "number": "04",
    "title": "違和感",
    "subtitle": "CHAPTER 04",
    "description": "ペドローナと青紹彬が文乃の高校に編入する。正式な手続きだと説明されるが、文乃は侵入者ではないかと疑う。ペドローナは文乃の頬の傷を手掛かりに探りを入れる。",
    "file": "stories/episode-04.json",
    "status": "provisional"
  },
  {
    "id": "05",
    "number": "05",
    "title": "サーカスのチケット",
    "subtitle": "CHAPTER 05",
    "description": "ペドローナと青紹彬にサーカスへ招待された文乃は、渡されたチケットを街の知り合いたちに配って回る。",
    "file": "stories/episode-05.json",
    "status": "provisional"
  },
  {
    "id": "06",
    "number": "06",
    "title": "隣の芝",
    "subtitle": "CHAPTER 06",
    "description": "作戦決行までの空白期間、仲間たちは目立たないことを条件に自由行動を取る。それぞれが街や自室で思い思いの時間を過ごしていた。",
    "file": "stories/episode-06.json",
    "status": "provisional"
  },
  {
    "id": "07",
    "number": "07",
    "title": "道化師",
    "subtitle": "CHAPTER 07",
    "description": "サーカス当日。仮面を付けた道化師として舞台に立つペドローナの胸中には、故郷のコロニーを救うため、他のコロニーを奪う計画が渦巻いていた。",
    "file": "stories/episode-07.json",
    "status": "provisional"
  },
  {
    "id": "08",
    "number": "08",
    "title": "標的",
    "subtitle": "CHAPTER 08",
    "description": "螺子抜さとりの異能によって、知代雪の居場所が敵側に知られてしまう。彼女たちの狙いは、雪の無力化と結界の解除、そして《カタバネ様の力》の奪取だった。",
    "file": "stories/episode-08.json",
    "status": "provisional"
  },
  {
    "id": "09",
    "number": "09",
    "title": "防衛作戦",
    "subtitle": "CHAPTER 09",
    "description": "文乃は、知代雪が結界によってカタバネ市を外部の侵食から守っていることを知る。その力の源と、テロリストや外部の軍人がそれを狙う理由も明らかになる。",
    "file": "stories/episode-09.json",
    "status": "provisional"
  },
  {
    "id": "10",
    "number": "10",
    "title": "直接対決",
    "subtitle": "CHAPTER 10",
    "description": "ペドローナは知代雪のいる神社へ正面から乗り込む。しかし、雪を守る串木野依澄が立ちはだかり、直後には狙撃も発生。文乃は狙撃手ティティを追跡する。",
    "file": "stories/episode-10.json",
    "status": "provisional"
  },
  {
    "id": "11",
    "number": "11",
    "title": "導きの光",
    "subtitle": "CHAPTER 11",
    "description": "透明化で文乃を翻弄するティティに対し、光路のテレパシーによる支援が突破口となる。文乃はティティを撃破し、偶然出会ったライミィと念のため行動を共にする。",
    "file": "stories/episode-11.json",
    "status": "provisional"
  },
  {
    "id": "12",
    "number": "12",
    "title": "決壊",
    "subtitle": "CHAPTER 12",
    "description": "さとりが雪の結界をこじ開けるが、帆風多加那が撃退する。しかし《カタバネ様の力》は雪のもとを離れ、敵側の仲間たちが再び集結する。",
    "file": "stories/episode-12.json",
    "status": "provisional"
  },
  {
    "id": "13",
    "number": "13",
    "title": "渇き",
    "subtitle": "CHAPTER 13",
    "description": "文乃は《D・D》と遭遇し、その異能によって急激な脱水症状に陥る。絶体絶命の文乃を、突如現れた笠原トワが救い出し、戦線から離脱する。",
    "file": "stories/episode-13.json",
    "status": "provisional"
  },
  {
    "id": "14",
    "number": "14",
    "title": "とんずら",
    "subtitle": "CHAPTER 14",
    "description": "文乃とトワが離脱しても戦況は好転しない。紹彬、イヴ、《D・D》、さとりが合流し、インレイの異能で再び開いた空間の入口から逃走する。",
    "file": "stories/episode-14.json",
    "status": "provisional"
  },
  {
    "id": "15",
    "number": "15",
    "title": "万人に効く毒",
    "subtitle": "CHAPTER 15",
    "description": "トワに救出された文乃は作戦拠点の救護室へ運ばれる。Avesのツーチムニーズ・サザーランドは極度の脱水症状と診断し、その危険性を光路たちに告げる。",
    "file": "stories/episode-15.json",
    "status": "provisional"
  },
  {
    "id": "16",
    "number": "16",
    "title": "カタバネ様争奪戦",
    "subtitle": "CHAPTER 16",
    "description": "雪のもとを離れた《カタバネ様の力》が新たな脅威となる。文乃以外の仲間たちが捜索に乗り出し、アロアと珠月の異能が重要な手掛かりとなる。",
    "file": "stories/episode-16.json",
    "status": "provisional"
  },
  {
    "id": "17",
    "number": "17",
    "title": "老戦士たち",
    "subtitle": "CHAPTER 17",
    "description": "空中を移動する《カタバネ様の力》を追った紹彬は、摩耶の果樹園にたどり着く。そこで待ち受けていた梁馬榉の異能によって、紹彬は弾き飛ばされる。",
    "file": "stories/episode-17.json",
    "status": "provisional"
  },
  {
    "id": "18",
    "number": "18",
    "title": "攫われた！",
    "subtitle": "CHAPTER 18",
    "description": "《カタバネ様の力》の捜索で隙が生じた間に、ライミィが攫われてしまう。イヴはライミィの異能を見極めるが、求めていた強力なAvesではないと判断する。",
    "file": "stories/episode-18.json",
    "status": "provisional"
  },
  {
    "id": "19",
    "number": "19",
    "title": "覚醒",
    "subtitle": "CHAPTER 19",
    "description": "脱水症状から回復した文乃は、摩耶から届けられた《カタバネ様の力》によって異能を一時的に覚醒させる。行きたい場所を思い浮かべて駆け出すだけで移動できるようになり、ライミィのもとへ向かう。",
    "file": "stories/episode-19.json",
    "status": "provisional"
  },
  {
    "id": "20",
    "number": "20",
    "title": "機転",
    "subtitle": "CHAPTER 20",
    "description": "宝石箱の中で敵五人と対峙した文乃。ライミィが《D・D》の異能発動音声を真似たことを見抜き、反撃の糸口をつかんで敵を降参へ追い込む。",
    "file": "stories/episode-20.json",
    "status": "provisional"
  }
];

export const tocPath = "novel.html";
