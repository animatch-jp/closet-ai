// CLOSET.AI — コーデ・天気・1週間・診断・シェア
{
const LIB = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";
const MODEL = "Xenova/clip-vit-base-patch32";
const T = {
ja: {
  cap1: "あなたのクローゼットが、<br><span>AIになる。</span>", cap2: "写真1枚で、<br>服を読み取る。", cap3: "色・種類・きちんと感まで、<br>一瞬でスキャン。", cap3b: "あこがれのコーデも、<br><span>手持ちの服で再現。</span>", hRe: "手持ちの服で再現", hWx: "晴れ 16°C ・ 通勤", nav4: "再現", photos: "写真", rxTitle: "憧れコーデ再現", rxSub: "SNSや雑誌で見たコーデを、あなたの手持ちの服で再現します。見本を選ぶか、写真をアップしてください。", rxUp: "写真から再現", rxCam: "カメラで撮る", rxTap: "写真の服のところをタップしてください（上着・トップス・ボトムス・靴など）。種類は下で直せます。", rxScore: "再現度", rxNone: "合う服がまだありません", rxLow: "似た服をさがす", rxLook: "見本", rxWear: "今日これを着る", rxMine: "あなたの写真のコーデ", camTile: "カメラで撮る", camHint: "その場で撮って登録", err: "うまくいきませんでした。もう一度お試しください。", cap4: "今日の天気に合わせて、<br><span>コーデ完成。</span>", start: "はじめる", hint: "スクロール",
  nav1: "今日", nav2: "1週間", nav3: "診断",
  tourLabel: "できること", nav6: "買う前", byTitle: "買う前チェック", bySub: "お店で迷った服を撮ると、手持ちの服と合うか、似た服をもう持っていないかをAIが調べます。", byCam: "カメラで撮る", byUp: "写真から", byOr: "写真がないときは、種類と色を選んで調べられます。", byGoBtn: "調べる",
  byReading: "読み取り中", byChecked: "チェック結果", byFixHint: "種類や色がちがうときは、上で直して「調べる」を押してください。", byScore: "買い度", byGo: "買ってよし", byThink: "よく考えて", byWait: "待った", byDup: "似た服あり",
  byMore: "増えるコーデ", byPartners: "合わせられる服", bySimilar: "似ている服", byPcs: "点", bySimHave: "もう持っている似た服", byLooks: "これを使ったコーデ", byGoesWith: "合わせやすい手持ちの服", byThis: "この服",
  byWish: "ほしいものリストへ", byBought: "買った！クローゼットへ", byWishT: "ほしいものリスト", byWished: "ほしいものリストに入れました", byAdded: "クローゼットに入れました", byNot: "服が写っていないようです。種類を選んでください。", byFix: "読み取れなかったので、種類を選んでください。",
  worn: "今日これを着た", wornOn: "今日の服として記録ずみ", wornDone: "今日の服を記録しました", repeatT: "同じ服装に注意",
  logT: "着た記録", logEmpty: "コーデを着た日に「今日これを着た」を押すと、よく着る服と、しばらく着ていない服が分かります。", logDays: "記録した日", logUse: "クローゼットの活用度", logTop: "よく着る服", logSleep: "眠っている服", logSleepP: "3週間以上着ていない服です。押すと、その服を使ったコーデをAIスタイリストが考えます。",
  pkTitle: "旅行の荷物リスト", pkSub: "行き先の天気予報に合わせて、少ない服で毎日のコーデを組み、持ち物リストにします。", pkCity: "行き先", pkDate: "出発日", pkDays: "日数", pkOcc: "旅の目的", pkGo: "荷物リストを作る", pkNeed: "行き先を入れてください", pkFar: "天気予報が出ているのは9日先までです。もう少し近い日で試してください。", pkPast: "出発日が過ぎています", pkSub2: "同じボトムスや靴を何度も使って、荷物を少なくしました。", pkReady: "準備OK", pkClothes: "服", pkOther: "そのほか",
  rTotal: "相性", rPts: "点", rColor: "色", rScene: "場面", rTemp: "気温",
  chFollow: ["もっと明るく", "もっときれいめに", "もっとカジュアルに", "ジャケットなしで", "もっと暖かく", "別の案"],
  pfTag: "あなたに合わせる", pfT: "好みを教えてください", pfP: "答えるほど、あなたに合ったコーデを選べるようになります。全部あとから変えられます。この内容はこのスマホの中だけに保存されます。",
  pfName: "呼び名（なくてもOK）", pfNamePh: "例：ゆう", pfWear: "ふだん着る服", pfWm: "メンズ", pfWw: "レディース", pfWa: "どちらも",
  pfStyle: "好きな雰囲気", pfMulti: "いくつでも選べます", pfOcc: "いちばん多い予定", pfTemp: "暑さ・寒さ", pfCold: "寒がり", pfNorm: "ふつう", pfHot: "暑がり",
  pfAvoid: "あまり着たくない色", pfSave: "この内容で決める", pfDone: "{n}に合わせて選ぶようにしました。", pfOpen: "好みを設定", pfEdit: "好みを変える",
  s0: "好みを設定する",
  ovT: "あなたのクローゼット", ovOwn: "自分の服 {n}点", ovNone: "まだ自分の服がありません。", ovSamp: "（見本 {n}点も入っています）", ovAll: "全部の服", ovCombos: "組めるコーデ", ovUsed: "着たことがある服",
  ovColT: "持っている服の色", famN: { m: "白・黒・グレーが中心", n: "ネイビー系が中心", e: "ベージュ・茶色系が中心", c: "色のある服が中心" },
  ovMiss: "{x}がまだありません。入れると、組めるコーデが一気にふえます。", ovNext: "次に「{x}」を足すと、コーデが{n}通りふえます。",
  fMine: "自分の服", tWorn: "{n}回着た", tNever: "まだ着ていない", cNone: "見つかりませんでした。", csearchPh: "服をさがす（例：白、シャツ）",
  soNew: "新しい順", soWorn: "よく着る順", soSleep: "着ていない順", soColor: "色の順", soKind: "種類の順",
  itSample: "見本", itMine: "自分の服", itWorn: "着た回数", itLast: "最後に着た日", itCombos: "組めるコーデ", itPairs: "よく合う服",
  itLook: "この服でコーデを作る", itEdit: "名前・種類・色を直す", itSave: "直す", itSaved: "直しました。",
  itPcGood: "パーソナルカラーで、あなたに似合う色の服です。顔の近くに着ると映えます。", itPcHard: "パーソナルカラーでは少し苦手な色です。顔から離して、ボトムスに近い位置で使うのがおすすめです。",
  shTag: "SNSにシェア", shT: "画像を作りました", shFmt: "大きさ", shStory: "ストーリー 9:16", shPost: "投稿 4:5", shTheme: "デザイン", thNight: "ナイト", thPaper: "ペーパー", thColor: "カラー",
  shSave: "画像を保存・シェア", shHint: "ストーリーは、SNSのボタンが重なる上下をさけて、大事な文字を真ん中に置いています。", shAlt: "シェア用の画像", wrapBtn: "まとめを画像にする",
  unitA: "気温の単位を切りかえる", unitC: "気温を°Cで表示します。", unitF: "気温を°Fで表示します。",
  plTag: "くわしい診断パック", plOnce: "1回払い", plT: "もっとくわしく、16タイプで知る", plP: "あなたは「{s}」。でも同じタイプでも、明るい色が似合う人、深い色が似合う人がいます。あと4回だけ見比べると、16タイプのどれかが分かります。",
  plLock: "買うと見られます", pl1: "16タイプのパーソナルカラーと、似合う12色", pl2: "手持ちの服を全部チェックして「似合う・顔から離す」に仕分け", pl3: "似合う色で選んだ「次に買う服リスト」", pl4: "似合うリップ・髪色・アクセの色", pl5: "16タイプの診断カード画像（SNS用）",
  plCompare: "お店のパーソナルカラー診断は1回5,000円ほど。CLOSET.AIなら手持ちの服の仕分けまでついて、1回払いです。", plBuy: "{p}で買う", plSoon: "もうすぐ買えます（準備中）", plSoonMsg: "いま売り場を準備中です。もう少しお待ちください。", plHave: "解除コードを入れる",
  plCodeA: "解除コード", plOpen: "開く", plNote: "買ったあとに届く解除コードを入れると、このスマホで使えるようになります。写真はどこにも送られません。", plThanks: "ありがとうございます！くわしい診断パックが使えるようになりました。", plBad: "コードがちがうようです。もう一度確かめてください。",
  plMine: "くわしい診断パック", plStartT: "16タイプを調べましょう", plStartP: "自撮りで、あと4回だけ色の布を見比べます。写真がないときは、質問2つでも分かります。", plSelfie: "自撮りで始める", plStep: "布", plQ: "顔が明るく、すっきり見えるのはどっち？",
  plResult: "16タイプの結果", plLip: "似合うリップ", plHair: "似合う髪色", plAcc: "似合うアクセ", plSortT: "手持ちの服の仕分け", plSortP: "似合う色 {g}点・どちらでもない {m}点・顔から離したい {a}点（似合う色の服は {p}%）",
  plGood: "似合う色の服", plAway: "顔から離して着たい服（ボトムスや小物の近くで使う）", plNone: "まだありません。", plShopT: "次に買う服リスト", plShopP: "似合う色で、まだ持っていない種類を選びました。", plSelf: "この診断は、写真と答えをもとにしたセルフ診断の目安です。光や写真によって結果が変わることがあります。",
  privacy: "プライバシーと使い方のきまり",
  frFree: "今だけ無料（先行公開）", frFreeP: "いつかは有料（{p}）になる予定です。先行公開中に使った人は、有料になったあともずっと無料のままです。",
  close: "閉じる", dataBtn: "保存・引っ越し", bnSnap: "撮る",
  bkTag: "データを守る", bkT: "保存と引っ越し", bkP: "服のデータは、このブラウザの中だけに保存されています。スマホを変えたり、ブラウザの履歴を消したりすると消えてしまうので、ときどきファイルに保存しておきましょう。",
  bkLast: "最後に保存", bkNever: "まだ保存していません", bkNow: "いまのデータ", bkUse: "保存場所の使用量",
  bkSave: "ファイルに保存", bkLoad: "ファイルから読みこむ", bkMoveT: "新しいスマホへ引っ越すとき",
  bkMove1: "前のスマホで「ファイルに保存」を押す", bkMove2: "できたファイルを、LINEのKeepメモやメールで新しいスマホへ送る", bkMove3: "新しいスマホでこのサイトを開き、「ファイルから読みこむ」を押す",
  bkAppOk: "ホーム画面から使っているので、7日で消える心配はありません。それでも、ときどき保存しておくと安心です。",
  bkWarnT: "消えないようにするには", bkWarnIOS: "iPhoneのSafariでは、7日間このサイトを開かないとデータが消えることがあります。ホーム画面に追加して使うと、この心配がなくなります。", bkWarn: "ホーム画面に追加して使うと、データが消えにくくなります。",
  bkDone: "保存しました。ファイルは大切にとっておいてください。", bkLoaded: "読みこみました。服が{n}点ふえました。", bkBad: "このファイルは読みこめませんでした。CLOSET.AIで保存したファイルを選んでください。",
  nuP: "服を{n}点入れました。消えないように、ファイルに保存しておきましょう。", nuBtn: "保存する",
  inBtn: "ホーム画面に追加", inTag: "アプリのように使う", inT: "ホーム画面に追加しよう", inP: "アプリのように1回のタップで開けて、服のデータも消えにくくなります。お金はかかりません。",
  inI1: "画面の下（または上）にある共有ボタンを押す", inI2: "下にスクロールして「ホーム画面に追加」を選ぶ", inI3: "右上の「追加」を押す",
  inA1: "右上の「︙」メニューを押す", inA2: "「ホーム画面に追加」か「アプリをインストール」を選ぶ", inA3: "「インストール」または「追加」を押す",
  inD1: "アドレスバーの右にある、インストールのマークを押す", inD2: "「インストール」を押す", inD3: "デスクトップやアプリ一覧から開けるようになります",
  inWhy: "iPhoneのSafariは、7日間開かないサイトのデータを消すことがあります。ホーム画面のアプリは、そのしくみの外で動きます。", inDid: "追加できた", inThanks: "ありがとうございます！次からはホーム画面のアイコンから開いてください。", inDone: "ホーム画面に追加されました。", inAlready: "もうホーム画面から使っています。",
  s6: "ホーム画面に追加",
  stkDays: "日連続", stkKeep: "今日も着たら記録しよう", wornStreak: "記録しました。{n}日連続です！",
  lockOn: "この服を固定しました。次のコーデにも必ず入ります。", lockOff: "固定をやめました。", lockFail: "固定した服では組めなかったので、固定なしで選びました。", lockOnA: "この服を固定する", lockOffA: "固定をやめる",
  dailyMsg: "おはようございます。今日の天気に合わせて、1着選んでおきました。", dailyTag: "今日の1着",
  jumpNew: "今すぐ試す", jumpBack: "今日のコーデへ", trendT: "今季っぽい",
  frBtn: "友だちと比べる", frCopied: "リンクをコピーしました。LINEなどにはりつけて送ってください。", frTag: "友だちの結果", frT: "友だちから診断が届きました",
  frThem: "友だち", frYou: "あなた", frSame: "おなじタイプです！似合う色がそろっているので、おそろいコーデもまとまりやすいです。", frDiff: "ちがうタイプです。おたがいの得意な色を交換すると、新しい発見があるかも。",
  frBoth: "ふたりとも似合う色：", frBothP: "おそろいの色で写真を撮ると、どちらも映えます。", frNone: "共通の色は少なめ。白や黒など、どちらにも合う色でそろえましょう。",
  frAsk: "あなたはどのタイプ？自撮りで診断して、ふたりの共通の色を見てみましょう。", frAsk2: "友だちが診断しました。あなたも試してみましょう。", frGo: "自分も診断する", frBack: "友だちに送り返す",
  help: "使い方", gw1: "撮る", gw1s: "服を1枚ずつ撮るだけ", gw2: "選ぶ", gw2s: "AIが天気と行き先から", gw3: "着る", gw3s: "記録して着回し上手に",
  gwT: "CLOSET.AIへようこそ", gwP: "手持ちの服から、AIが毎日のコーデを選びます。見本の服が入っているので、まずはさわってみましょう。30秒で案内します。", gwGo: "使い方を見る（30秒）", gwSkip: "自分でさわる",
  g1t: "まずは押してみよう", g1p: "見本の服が入っています。「コーデを生成」を押すと、AIが組み合わせを選びます。",
  g2t: "これがAIの答え", g2p: "天気と行き先から選んだコーデです。理由とコツも出ます。気に入ったら画像で保存して、着た日は「今日これを着た」を押しましょう。",
  g3t: "行き先を変えてみよう", g3p: "仕事・デート・旅行など、行き先や気温を変えると、ちがうコーデを選び直します。",
  g4t: "話しかけてもOK", g4p: "「明日のデート何着る？」のように話しかけても選べます。服の悩みや、色の相談にも答えます。",
  g5t: "自分の服を入れよう", g5p: "ここから服を1枚ずつ撮るだけで、AIが種類と色を読み取ります。まずはトップス・ボトムス・靴の3枚からでOKです。",
  gTap: "↑ 押してみて", gEnd: "案内を終わる", gNext: "次へ", gLast: "できた！",
  gfTag: "案内おわり", gfT: "準備できました！", gfP: "ほかにも、こんなことができます。",
  gm1: "相談", gm1s: "話しかけてコーデを選ぶ", gm2: "買う前チェック", gm2s: "似た服を持っていないか調べる", gm3: "パーソナルカラー", gm3s: "自撮りで似合う色を知る", gm4: "旅行の荷物", gm4s: "少ない服で着回すリスト",
  gfHelp: "使い方は、右上の「？」でいつでも見られます。", gfShoot: "自分の服を撮る", gfPlay: "見本で遊ぶ",
  stT: "はじめの一歩", stP: "ぜんぶできたら、CLOSET.AIを使いこなせています", stAll: "ぜんぶできました！", stAllP: "あなた専属のAIスタイリストの準備ができました",
  s1: "コーデを作ってみる", s2: "自分の服を3枚入れる", s3: "AIに相談してみる", s4: "着た日を記録する", s5: "パーソナルカラー診断",
  outQ: "明日、なに着る？", outSub: "答えは、もうクローゼットの中にあります。", outGo: "AIに聞いてみる", outPc: "パーソナルカラー診断",
  nav5: "相談", chTitle: "AIスタイリストに相談", chSub: "「明日のデート何着る？」のように話しかけると、手持ちの服から選んで答えます。", chPh: "メッセージを入力", chSend: "送る", chStop: "止める", chClear: "会話を消す",
  chName: "AIスタイリスト", chLLMName: "AIスタイリスト（なんでもAI）", chOpen: "大きく見る", chDx: "診断を見る",
  chHello: "こんにちは！あなたのクローゼット専属のAIスタイリストです。行き先や天気、気分を教えてくれれば、手持ちの服からコーデを選びます。",
  chSugg: ["明日のデート、何着る？", "ライブに行く服は？", "雨の日の通勤コーデ", "白いスニーカーに合うコーデは？", "ネイビーに合う色は？", "背を高く見せたい", "清潔感を出すには？", "いちばん活躍する服は？", "この服、買うべき？", "旅行の荷造りを手伝って", "私の服のタイプは？", "クローゼットに何がある？"],
  chLLMTitle: "なんでも話せるAI", chLLMNote: "服以外のことも自由に話せるAIを、この端末の中に読みこめます（約300MB・はじめの1回だけ。Wi-Fiがおすすめ）。", chLoad: "読みこむ", chOff: "オフにする", chLoading: "AIを読みこみ中…", chReady: "オン：服以外のことも話せます。答えはこの端末の中で作られ、どこにも送られません。小さなAIなので、ときどきまちがえます。", chFail: "この端末では読みこめませんでした。服の相談はこのまま使えます。",
  occ: "どこに着ていく？", temp: "気温", mood: "気分・リクエスト（任意）", moodph: "例：明るめの色、たくさん歩く日", gen: "コーデを生成", again: "別の案",
  here: "現在地の天気", cityph: "都市名（例：大阪、Paris）", find: "天気を読む", wxFail: "天気を読みこめませんでした。気温は手で選んでください。", geoFail: "現在地を使えませんでした。都市名で探してください。", noCity: "その都市が見つかりませんでした。",
  closet: "クローゼット", name: "名前", nameph: "例：グレーのパーカー", kind: "種類", color: "色", save: "追加する", cancel: "やめる",
  all: "すべて", top: "トップス", outer: "アウター", bottom: "ボトムス", onepiece: "ワンピース", shoes: "靴", acc: "小物",
  tip: "着こなしのコツ", buy: "買い足すなら", thinking: "組み合わせを計算中…", loading: "AIを準備中…（はじめての1回だけ）", tagging: "AIが解析中…",
  aiFail: "AIを読みこめませんでした。種類を選んで追加してください。", need: "トップスとボトムス（またはワンピース）を1点ずつ以上登録してください。", notCloth: "服が写っていないようです。",
  deleted: "削除しました", undo: "元に戻す", full: "保存容量がいっぱいです。古い服を消してください。", sampleTag: "サンプル", aiTag: "AIコーデ", items: "点", del: "削除",
  addPhoto: "写真で追加", addHint: "撮るとAIが種類と色を読み取ります", addText: "文字で追加",
  saveImg: "画像で保存", shareX: "Xでシェア", shareTh: "Threads", shareLine: "LINE", made: "画像を作りました", madeFail: "画像を作れませんでした",
  findAt: "で探す", inspo: "コーデ例を見る",
  wkTitle: "1週間コーデ", wkSub: "天気予報に合わせて、7日分を同じ服が続かないように組みます。", wkDay: "平日の予定", wkEnd: "休日の予定", wkGo: "1週間ぶん作る", wkNeed: "先に場所を決めてください（現在地か都市名）。", wkTap: "日にちを押すと、くわしく見られます。",
  dxTitle: "クローゼット診断", dxSub: "あなたの服から、スタイルのタイプと、着回しの力を読み取ります。", dxGo: "診断する", dxCombos: "相性のいいコーデ", dxWays: "通り", dxStar: "いちばん活躍する服", dxAdd: "これを足すと", dxMore: "通り増える", dxColors: "色のバランス",
  h_1: "撮る", p_1: "服を1枚ずつ撮ると、AIが種類と色を読み取ってクローゼットに入れます。", h_2: "選ぶ", p_2: "行き先と天気から、色の相性ときちんと感で、いちばん合う組み合わせを探します。", h_3: "外に出ない", p_3: "AIはこのスマホやパソコンの中で動きます。写真はどこにも送られず、このブラウザにだけ保存されます。",
  foot: "最初から入っている服はサンプルです。はじめて写真を読みこむときだけ、AIのデータを読みこみます（Wi-Fiがおすすめ）。", clearSample: "サンプルを消す", credit: "天気データ：MET Norway（ノルウェー気象研究所・CC BY 4.0）／地名検索：© OpenStreetMap contributors／写真の読み取り：CLIP（Transformers.js）／なんでも話せるAI：LFM2.5-350M（Liquid AI）",
  emptyT: "服を追加しよう", emptyP: "下のクローゼットに服を入れて「コーデを生成」を押すと、ここに今日のコーデが出ます。",
  occs: ["休日", "仕事", "デート", "旅行", "きちんと（式・会食）"], occW: ["休日", "通勤", "デート", "旅コーデ", "お呼ばれ"],
  dows: ["日", "月", "火", "水", "木", "金", "土"], wx: { sun: "晴れ", cloud: "くもり", rain: "雨", snow: "雪", storm: "雷雨", fog: "きり" }
},
en: {
  cap1: "Your closet, <br><span>now with AI.</span>", cap2: "One photo. <br>Every piece, read.", cap3: "Color, type and dressiness, <br>scanned in a blink.", cap3b: "Love a look? <br><span>Rebuild it from your closet.</span>", hRe: "Rebuilt from your closet", hWx: "Sunny 16°C · Commute", nav4: "Recreate", photos: "Photos", rxTitle: "Recreate a look", rxSub: "Saw an outfit you love? Rebuild it from what you already own. Pick an example or upload a photo.", rxUp: "Recreate from photo", rxCam: "Take a photo", rxTap: "Tap each piece in the photo (jacket, top, bottoms, shoes). You can fix the type below.", rxScore: "Match", rxNone: "Nothing similar yet", rxLow: "Find similar", rxLook: "Look", rxWear: "Wear this today", rxMine: "Outfit from your photo", camTile: "Take a photo", camHint: "Snap and add it now", err: "Something went wrong. Please try again.", cap4: "Matched to today's weather. <br><span>Outfit done.</span>", start: "Get started", hint: "Scroll",
  nav1: "Today", nav2: "Week", nav3: "Style type",
  tourLabel: "WHAT IT DOES", nav6: "Before you buy", byTitle: "Before-you-buy check", bySub: "Snap something you're eyeing in a store. AI checks whether it works with your closet and whether you already own something similar.", byCam: "Take a photo", byUp: "From photos", byOr: "No photo? Pick a type and color instead.", byGoBtn: "Check",
  byReading: "Reading", byChecked: "Result", byFixHint: "Wrong type or color? Fix it above and tap Check.", byScore: "Buy score", byGo: "Go for it", byThink: "Think it over", byWait: "Hold off", byDup: "You have one",
  byMore: "New outfits", byPartners: "Pairs with", bySimilar: "Similar owned", byPcs: "", bySimHave: "Similar pieces you own", byLooks: "Outfits with it", byGoesWith: "Easy matches in your closet", byThis: "This item",
  byWish: "Add to wishlist", byBought: "Bought it! Add to closet", byWishT: "Wishlist", byWished: "Added to your wishlist", byAdded: "Added to your closet", byNot: "That doesn't look like clothing. Pick a type.", byFix: "Couldn't read it. Pick a type.",
  worn: "Wore this today", wornOn: "Logged as today's outfit", wornDone: "Logged today's outfit", repeatT: "Repeat alert",
  logT: "Wear log", logEmpty: "Tap \"Wore this today\" on days you wear a look. You'll see your most-worn pieces and the ones gathering dust.", logDays: "Days logged", logUse: "Closet in use", logTop: "Most worn", logSleep: "Sleeping pieces", logSleepP: "Not worn for 3+ weeks. Tap one and the AI stylist builds a look around it.",
  pkTitle: "Trip packing list", pkSub: "Uses your destination's forecast to plan each day with as few clothes as possible, then turns it into a checklist.", pkCity: "Destination", pkDate: "Leaving", pkDays: "Days", pkOcc: "Trip type", pkGo: "Make my list", pkNeed: "Enter a destination", pkFar: "Forecasts only go 9 days out. Try a closer date.", pkPast: "That date has passed", pkSub2: "Bottoms and shoes repeat so your bag stays light.", pkReady: "packed", pkClothes: "Clothes", pkOther: "Everything else",
  rTotal: "Match", rPts: "/100", rColor: "Color", rScene: "Occasion", rTemp: "Weather",
  chFollow: ["Brighter", "Make it smarter", "More casual", "Without the jacket", "Warmer", "Another idea"],
  pfTag: "Make it yours", pfT: "Tell us your taste", pfP: "The more you answer, the better the picks fit you. Change anything later. This stays on this device.",
  pfName: "Nickname (optional)", pfNamePh: "e.g. Yu", pfWear: "What you usually wear", pfWm: "Menswear", pfWw: "Womenswear", pfWa: "Both",
  pfStyle: "Styles you like", pfMulti: "Pick as many as you like", pfOcc: "Your most common plan", pfTemp: "Heat and cold", pfCold: "I get cold", pfNorm: "Normal", pfHot: "I get hot",
  pfAvoid: "Colors you'd rather not wear", pfSave: "Save", pfDone: "Picks are now tuned to {n}.", pfOpen: "Set preferences", pfEdit: "Edit preferences",
  s0: "Set your preferences",
  ovT: "Your closet", ovOwn: "{n} of your own pieces", ovNone: "No pieces of your own yet.", ovSamp: "(plus {n} sample pieces)", ovAll: "All pieces", ovCombos: "Outfits", ovUsed: "Worn at least once",
  ovColT: "Your color mix", famN: { m: "mostly white, black and grey", n: "mostly navy tones", e: "mostly beige and brown", c: "mostly colorful" },
  ovMiss: "No {x} yet. Adding them unlocks a lot more outfits.", ovNext: "Adding {x} next unlocks {n} more outfits.",
  fMine: "Mine", tWorn: "Worn {n}×", tNever: "Not worn yet", cNone: "Nothing found.", csearchPh: "Search (e.g. white, shirt)",
  soNew: "Newest", soWorn: "Most worn", soSleep: "Least recently worn", soColor: "By color", soKind: "By type",
  itSample: "Sample", itMine: "Mine", itWorn: "Times worn", itLast: "Last worn", itCombos: "Outfits", itPairs: "Goes well with",
  itLook: "Build a look with this", itEdit: "Fix name, type or color", itSave: "Save", itSaved: "Updated.",
  itPcGood: "This is one of your personal colors. Wear it near your face.", itPcHard: "A less flattering color for you. Keep it away from your face, like on the bottom.",
  shTag: "Share", shT: "Your image is ready", shFmt: "Size", shStory: "Story 9:16", shPost: "Post 4:5", shTheme: "Design", thNight: "Night", thPaper: "Paper", thColor: "Color",
  shSave: "Save / share image", shHint: "For stories, key text stays clear of the top and bottom where app buttons sit.", shAlt: "Share image", wrapBtn: "Make a closet recap image",
  unitA: "Switch temperature unit", unitC: "Showing temperatures in °C.", unitF: "Showing temperatures in °F.",
  plTag: "Full color report", plOnce: "one-time", plT: "Go deeper with 16 types", plP: "You're {s}. But even within one type, some people suit lighter shades and some deeper ones. Four more comparisons reveal which of 16 types you are.",
  plLock: "Unlocks with purchase", pl1: "Your 16-type result and 12 best colors", pl2: "Your whole closet sorted into \"flattering\" and \"keep away from face\"", pl3: "A next-to-buy list in your colors", pl4: "Best lip, hair and metal colors", pl5: "A 16-type result card for social",
  plCompare: "An in-salon color analysis costs around ¥5,000. This one sorts your actual closet too, for a single small payment.", plBuy: "Buy for {p}", plSoon: "Coming soon", plSoonMsg: "The store is being set up. Check back soon.", plHave: "Enter unlock code",
  plCodeA: "Unlock code", plOpen: "Unlock", plNote: "Enter the code you receive after purchase to unlock it on this device. Your photos are never uploaded.", plThanks: "Thank you! The full color report is unlocked.", plBad: "That code doesn't look right. Please check it and try again.",
  plMine: "Full color report", plStartT: "Find your 16-type", plStartP: "Four more drape comparisons with a selfie. No photo? Two questions work too.", plSelfie: "Start with a selfie", plStep: "Drape", plQ: "Which makes your face look brighter and clearer?",
  plResult: "Your 16-type result", plLip: "Lip colors", plHair: "Hair colors", plAcc: "Metals", plSortT: "Your closet, sorted", plSortP: "{g} flattering · {m} neutral · {a} keep away from face ({p}% in your colors)",
  plGood: "In your colors", plAway: "Wear away from your face (near bottoms or as accents)", plNone: "None yet.", plShopT: "Next to buy", plShopP: "Types you don't own yet, in your best colors.", plSelf: "This is a self-assessment guide based on your photo and answers. Lighting and cameras can change results.",
  privacy: "Privacy & Terms",
  frFree: "Free during early access", frFreeP: "This will become paid ({p}) later. Anyone who uses it during early access keeps it free for good.",
  close: "Close", dataBtn: "Backup & move", bnSnap: "Snap",
  bkTag: "Protect your data", bkT: "Backup & moving phones", bkP: "Your closet lives only in this browser. Changing phones or clearing browsing data erases it, so save a backup file now and then.",
  bkLast: "Last backup", bkNever: "Never", bkNow: "Current data", bkUse: "Storage used",
  bkSave: "Save to a file", bkLoad: "Load from a file", bkMoveT: "Moving to a new phone",
  bkMove1: "On the old phone, tap \"Save to a file\"", bkMove2: "Send the file to the new phone by email or a chat app", bkMove3: "Open this site on the new phone and tap \"Load from a file\"",
  bkAppOk: "You're using the home screen app, so the 7-day wipe doesn't apply. A backup now and then is still smart.",
  bkWarnT: "Keep it safe", bkWarnIOS: "Safari on iPhone can erase a site's data if you don't open it for 7 days. Adding it to your home screen avoids that.", bkWarn: "Adding it to your home screen makes your data much safer.",
  bkDone: "Saved. Keep that file somewhere safe.", bkLoaded: "Loaded. {n} pieces added.", bkBad: "That file couldn't be read. Choose a file saved from CLOSET.AI.",
  nuP: "You've added {n} pieces. Save a backup so they're never lost.", nuBtn: "Save",
  inBtn: "Add to home screen", inTag: "Use it like an app", inT: "Add to your home screen", inP: "Open it in one tap like an app, and keep your data safer. It's free.",
  inI1: "Tap the Share button", inI2: "Scroll down and choose \"Add to Home Screen\"", inI3: "Tap \"Add\" in the top right",
  inA1: "Tap the ⋮ menu in the top right", inA2: "Choose \"Add to Home screen\" or \"Install app\"", inA3: "Tap \"Install\" or \"Add\"",
  inD1: "Click the install icon at the right of the address bar", inD2: "Click \"Install\"", inD3: "Open it from your desktop or app list",
  inWhy: "Safari on iPhone can erase data for sites you don't open for 7 days. Home screen apps are outside that rule.", inDid: "I added it", inThanks: "Thanks! Open it from the home screen icon from now on.", inDone: "Added to your home screen.", inAlready: "You're already using the home screen app.",
  s6: "Add to home screen",
  stkDays: "-day streak", stkKeep: "Log today to keep it", wornStreak: "Logged. {n}-day streak!",
  lockOn: "Locked. This piece stays in your next outfits.", lockOff: "Unlocked.", lockFail: "Couldn't build a look with the locked pieces, so I picked freely.", lockOnA: "Lock this piece", lockOffA: "Unlock",
  dailyMsg: "Good morning. I picked today's outfit for the weather.", dailyTag: "Today's pick",
  jumpNew: "Try it now", jumpBack: "Today's outfit", trendT: "On trend",
  frBtn: "Compare with a friend", frCopied: "Link copied. Paste it into a chat to send.", frTag: "A friend's result", frT: "A friend sent you their result",
  frThem: "Friend", frYou: "You", frSame: "Same type! Your colors line up, so matching outfits come easy.", frDiff: "Different types. Swap each other's best colors for something new.",
  frBoth: "Colors you both suit: ", frBothP: "Wear these together and you'll both look great in photos.", frNone: "Few shared colors. Match in white or black, which suit you both.",
  frAsk: "What's yours? Take the selfie test and see your shared colors.", frAsk2: "Your friend took the test. Try it yourself.", frGo: "Take the test", frBack: "Send mine back",
  help: "How to use", gw1: "Snap", gw1s: "Photograph each piece", gw2: "Pick", gw2s: "AI reads weather and plans", gw3: "Wear", gw3s: "Log it, rotate smarter",
  gwT: "Welcome to CLOSET.AI", gwP: "AI picks a daily outfit from clothes you already own. There's a sample closet loaded, so try it first. This takes 30 seconds.", gwGo: "Show me (30 sec)", gwSkip: "I'll explore",
  g1t: "Tap this first", g1p: "A sample closet is loaded. Tap \"Generate outfit\" and the AI picks a combo.",
  g2t: "Here's the AI's answer", g2p: "An outfit for your weather and plans, with reasons and a tip. Save it as an image, and tap \"I wore this today\" when you do.",
  g3t: "Change the plan", g3p: "Switch to work, date or travel, or change the temperature, and it re-picks.",
  g4t: "Or just ask", g4p: "Ask things like \"what should I wear on my date tomorrow?\" It also answers style and color questions.",
  g5t: "Add your own clothes", g5p: "Snap one piece at a time and the AI reads the type and color. Start with just three: a top, a bottom and shoes.",
  gTap: "↑ Tap it", gEnd: "End tour", gNext: "Next", gLast: "Done!",
  gfTag: "Tour complete", gfT: "You're all set!", gfP: "There's more you can do.",
  gm1: "Ask", gm1s: "Chat to get an outfit", gm2: "Before you buy", gm2s: "Check for look-alikes you own", gm3: "Personal color", gm3s: "Find your colors with a selfie", gm4: "Trip packing", gm4s: "Fewest clothes, every day covered",
  gfHelp: "Replay this anytime with the ? at the top right.", gfShoot: "Snap my clothes", gfPlay: "Play with the sample",
  stT: "First steps", stP: "Finish these and you'll know CLOSET.AI inside out", stAll: "All done!", stAllP: "Your personal AI stylist is ready",
  s1: "Make an outfit", s2: "Add 3 of your own pieces", s3: "Ask the AI stylist", s4: "Log a day you wore a look", s5: "Personal color test",
  outQ: "What are you wearing tomorrow?", outSub: "The answer is already in your closet.", outGo: "Ask the AI", outPc: "Personal color test",
  nav5: "Ask", chTitle: "Ask your AI stylist", chSub: "Ask things like \"what should I wear on my date tomorrow?\" and it picks from your own clothes.", chPh: "Type a message", chSend: "Send", chStop: "Stop", chClear: "Clear chat",
  chName: "AI stylist", chLLMName: "AI stylist (chat-anything AI)", chOpen: "View larger", chDx: "See my type",
  chHello: "Hi! I'm your closet's own AI stylist. Tell me where you're going, the weather or your mood, and I'll build a look from what you own.",
  chSugg: ["What should I wear on my date tomorrow?", "Outfit for a concert?", "Rainy commute outfit", "What goes with my white sneakers?", "What color goes with navy?", "How do I look taller?", "How do I look neater?", "My most useful piece?", "Should I buy this?", "Help me pack for a trip", "What's my style type?", "What do I have?"],
  chLLMTitle: "Chat-anything AI", chLLMNote: "Load a small AI onto this device so you can talk about anything, not just clothes (about 300 MB, first time only; Wi-Fi recommended).", chLoad: "Load", chOff: "Turn off", chLoading: "Loading the AI…", chReady: "On: you can talk about anything. Replies are made on this device and never sent anywhere. It's a small AI, so it sometimes gets things wrong.", chFail: "This device couldn't load it. Clothing questions still work.",
  occ: "Where are you going?", temp: "Temperature", mood: "Mood or request (optional)", moodph: "e.g. bright colors, lots of walking", gen: "Generate look", again: "Another idea",
  here: "Weather here", cityph: "City (e.g. Osaka, Paris)", find: "Get weather", wxFail: "Couldn't load the weather. Set the temperature by hand.", geoFail: "Couldn't use your location. Search a city instead.", noCity: "City not found.",
  closet: "Closet", name: "Name", nameph: "e.g. grey hoodie", kind: "Type", color: "Color", save: "Add", cancel: "Cancel",
  all: "All", top: "Tops", outer: "Outerwear", bottom: "Bottoms", onepiece: "Dresses", shoes: "Shoes", acc: "Accessories",
  tip: "Styling tip", buy: "Worth adding", thinking: "Working out the best match…", loading: "Getting the AI ready… (first time only)", tagging: "AI is reading it…",
  aiFail: "The AI couldn't load. Pick the type and add it yourself.", need: "Add at least one top and one bottom (or a dress).", notCloth: "That doesn't look like clothing.",
  deleted: "Removed", undo: "Undo", full: "Storage is full. Remove a few items.", sampleTag: "Sample", aiTag: "AI look", items: "items", del: "Remove",
  addPhoto: "Add from photo", addHint: "AI reads the type and color for you", addText: "Add by text",
  saveImg: "Save image", shareX: "Share on X", shareTh: "Threads", shareLine: "LINE", made: "Image ready", madeFail: "Couldn't make the image",
  findAt: "", inspo: "See outfit ideas",
  wkTitle: "Week planner", wkSub: "Seven outfits from the forecast, without repeating yesterday's clothes.", wkDay: "Weekdays", wkEnd: "Weekend", wkGo: "Plan my week", wkNeed: "Set a location first (here, or a city).", wkTap: "Tap a day for details.",
  dxTitle: "Closet type", dxSub: "Reads your style type and how far your clothes stretch.", dxGo: "Analyze", dxCombos: "Good outfits", dxWays: "ways", dxStar: "Your hardest-working piece", dxAdd: "Add this for", dxMore: "more outfits", dxColors: "Color balance",
  h_1: "Snap", p_1: "Photograph each item and the AI reads its type and color into your closet.", h_2: "Pick", p_2: "From where you're going and the weather, it finds the best match by color and dressiness.", h_3: "Stays with you", p_3: "The AI runs on this phone or computer. Photos are never uploaded; they stay in this browser.",
  foot: "The starting items are samples. The AI data downloads once, the first time you add a photo (Wi-Fi recommended).", clearSample: "Remove samples", credit: "Weather data: MET Norway (CC BY 4.0) / Place search: © OpenStreetMap contributors / Photo reading: CLIP (Transformers.js) / Chat-anything AI: LFM2.5-350M (Liquid AI)",
  emptyT: "Add your clothes", emptyP: "Put clothes in your closet below, then tap Generate look to see your outfit here.",
  occs: ["Weekend", "Work", "Date", "Travel", "Formal event"], occW: ["weekend", "commute", "date", "travel look", "guest look"],
  dows: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], wx: { sun: "Sunny", cloud: "Cloudy", rain: "Rain", snow: "Snow", storm: "Storm", fog: "Fog" }
}};
const KINDS = {
  shirt: ["top", "シャツ", "shirt", 3, 1, "a button-up shirt"], tshirt: ["top", "Tシャツ", "T-shirt", 1, 0, "a t-shirt"], sweater: ["top", "ニット", "sweater", 2, 2, "a knit sweater"], hoodie: ["top", "パーカー", "hoodie", 0, 2, "a hoodie"], blouse: ["top", "ブラウス", "blouse", 3, 1, "a blouse"],
  jacket: ["outer", "ジャケット", "jacket", 2, 1, "a casual jacket"], blazer: ["outer", "ブレザー", "blazer", 4, 1, "a tailored blazer"], coat: ["outer", "コート", "coat", 3, 3, "a long coat"], down: ["outer", "ダウンジャケット", "puffer jacket", 1, 4, "a puffer down jacket"], cardigan: ["outer", "カーディガン", "cardigan", 2, 1, "a cardigan"],
  jeans: ["bottom", "デニム", "jeans", 1, 1, "blue jeans"], trousers: ["bottom", "スラックス", "trousers", 3, 1, "dress trousers"], chinos: ["bottom", "チノパン", "chinos", 2, 1, "chino pants"], skirt: ["bottom", "スカート", "skirt", 2, 1, "a skirt"], shorts: ["bottom", "ショートパンツ", "shorts", 0, 0, "shorts"],
  dress: ["onepiece", "ワンピース", "dress", 3, 1, "a dress"],
  sneakers: ["shoes", "スニーカー", "sneakers", 1, 1, "sneakers"], leather: ["shoes", "革靴", "leather shoes", 4, 1, "leather dress shoes"], boots: ["shoes", "ブーツ", "boots", 2, 2, "boots"], sandals: ["shoes", "サンダル", "sandals", 0, 0, "sandals"],
  bag: ["acc", "バッグ", "bag", 2, 0, "a bag"], cap: ["acc", "キャップ", "cap", 0, 0, "a cap or hat"], scarf: ["acc", "マフラー", "scarf", 2, 2, "a scarf"]
};
Object.assign(T.ja, { rxScan: "AIが服をさがしています…", rxScanLong: "AIが写真の中の服を1着ずつ見つけて、あなたのクローゼットの中から見た目が近い服をさがしています。はじめてのときは少し時間がかかります。", rxAutoNone: "服を見つけられませんでした。全身が写った写真だと見つけやすくなります。写真を押して、服の場所を自分で選ぶこともできます。", rxAutoFail: "AIの読みこみに失敗しました。写真を押して、服の場所を自分で選んでください。", rxAddN: "これを1着足すと、コーデが＋{n}通り。" });
Object.assign(T.en, { rxScan: "AI is finding the clothes…", rxScanLong: "AI is spotting each piece in the photo and searching your closet for the closest look-alikes. The first run takes a little longer.", rxAutoNone: "Couldn't find clothes. Full-body photos work best. You can also tap the photo to mark pieces yourself.", rxAutoFail: "AI failed to load. Tap the photo to mark the pieces yourself.", rxAddN: "Adding one unlocks +{n} outfits." });
Object.assign(T.ja, { bkTile: "まとめて登録", bkTileS: "床やベッドに服を並べて、1枚撮るだけ", bkT: "まとめて登録", bkFound: "{n}着を見つけました。", bkNone: "服を見つけられませんでした。下のコツを見て、もう一度撮ってみてください。", bkTap: "まちがって囲まれたところは、押すと外せます。", bkTip: "コツ：服と色がちがう床やシーツの上に、服どうしを少し離して並べて、真上から撮ると見つけやすくなります。", bkGo: "{n}着を登録する", bkNow: "AIが読み取り中… {i} / {n}", bkDone: "{n}着を登録しました。", bkSkip: "（服ではなさそうなもの{n}つは外しました）" });
Object.assign(T.en, { bkTile: "Add many at once", bkTileS: "Lay clothes on the floor or bed, snap one photo", bkT: "Add many at once", bkFound: "Found {n} pieces.", bkNone: "No clothes found. Check the tip below and try another photo.", bkTap: "Tap a box to drop anything that isn't clothing.", bkTip: "Tip: lay clothes apart on a floor or sheet of a different color and shoot from straight above.", bkGo: "Add {n} pieces", bkNow: "AI is reading… {i} / {n}", bkDone: "Added {n} pieces.", bkSkip: " (skipped {n} that didn't look like clothing)" });
Object.assign(T.ja, { moBtn: "30日着回し動画", moT: "30日着回し動画", moH1: "服{n}着で", moH2: "{d}日間", moH3: "毎日ちがうコーデ、できる？", moDay: "DAY", moStamp: "同じコーデ 0回", moLeft: "まだ {c} 通り残ってる", moHow: "しくみ", moHow1: "服を並べて1枚撮るだけで、AIが1着ずつ切り抜いて登録", moHow2: "天気と、似合う色まで考えてコーデを組む", moHow3: "写真はスマホの外に出ない", moEnd: "プロフィールのリンクから" });
Object.assign(T.en, { moBtn: "30-day video", moT: "30-day outfit video", moH1: "{n} pieces.", moH2: "{d} days.", moH3: "Zero repeats?", moDay: "DAY", moStamp: "0 REPEATS", moLeft: "{c} more combos left", moHow: "How it works", moHow1: "One photo of your clothes. AI cuts out every piece", moHow2: "Plans around the weather and your best colors", moHow3: "Runs on your phone. Photos never leave it", moEnd: "Link in bio" });
Object.assign(T.ja, { slotBtn: "くじ引きで決める", slotT: "くじ引きコーデ", rvT: "わたしのクローゼット", rvSampT: "見本の服", rvSub: "{n}着が流れています。カードを押すと、その服でコーデを作れます", rvStop: "止める", rvGo: "動かす", showBtn: "動画用に再生", showT: "動画用に再生", showP: "15秒ほどの動きが自動で流れます。スマホの画面収録を始めてから「スタート」を押してください。最初のカウントと最後のボタンは、編集で切ってください。", showGo: "スタート", showAgain: "もう一度", shHook1: "服{n}着で", shHook2: "{c}通りのコーデ", shCap2: "撮るだけで、<br>AIがクローゼットに", shCap3: "今日のコーデを、<br>AIが決める", shCap4: "別の案も、何通りでも", shCap4pc: "似合う色まで分かる", shEnd1: "手持ちの服で、<br>AIコーデ", shFree: "今だけ無料", shEnd2: "「CLOSET.AI」で検索", tagOk: "AIが読み取り", rv10: "10着そろいました！ 組めるコーデがぐっと増えました。" });
Object.assign(T.en, { slotBtn: "Spin it", slotT: "OUTFIT SLOT", rvT: "My closet", rvSampT: "Sample clothes", rvSub: "{n} pieces on parade. Tap one to build an outfit around it", rvStop: "Pause", rvGo: "Play", showBtn: "Play for video", showT: "Play for video", showP: "A ~15-second animation plays on its own. Start your phone's screen recording, then tap Start. Trim the countdown and the end buttons when you edit.", showGo: "Start", showAgain: "Replay", shHook1: "{n} pieces of clothing", shHook2: "{c} outfits", shCap2: "Just snap.<br>AI hangs it in your closet", shCap3: "AI picks today's outfit", shCap4: "More ideas, endlessly", shCap4pc: "It even finds your colors", shEnd1: "AI outfits from your own closet", shFree: "Free for now", shEnd2: "Search “CLOSET.AI”", tagOk: "AI tagged", rv10: "10 pieces in! Way more outfits unlocked." });
const NOT = ["a person's face", "food", "an animal", "a room interior", "a landscape", "a screenshot of text"];
const DEF = { top: "tshirt", outer: "jacket", bottom: "trousers", onepiece: "dress", shoes: "sneakers", acc: "bag" };
const K = k => { const a = KINDS[k]; return { cat: a[0], ja: a[1], en: a[2], f: a[3], w: a[4], label: a[5] }; };
const PAL = [["白", "white", "#f2f2f0", "m"], ["グレー", "grey", "#8c8c8e", "m"], ["チャコール", "charcoal", "#3f4046", "m"], ["黒", "black", "#18181a", "m"], ["ネイビー", "navy", "#1f2a4a", "n"], ["インディゴ", "indigo", "#34477c", "n"], ["ベージュ", "beige", "#d2bc94", "e"], ["キャメル", "camel", "#b88b56", "e"], ["茶色", "brown", "#6b4630", "e"], ["カーキ", "khaki", "#76704a", "e"], ["青", "blue", "#2f5fd0", "c"], ["水色", "light blue", "#8fc1e8", "c"], ["赤", "red", "#c8323a", "c"], ["えんじ", "burgundy", "#6e1f2e", "c"], ["ピンク", "pink", "#ef9ab5", "c"], ["紫", "purple", "#7d4fa8", "c"], ["緑", "green", "#2f7a4e", "c"], ["ミント", "mint", "#a8d6b2", "c"], ["ライトグレー", "light grey", "#c9c9cb", "m"], ["黄色", "yellow", "#f0cf3a", "c"], ["オレンジ", "orange", "#e57a2e", "c"]];
const CATS = ["top", "outer", "bottom", "onepiece", "shoes", "acc"];
const ORDER = { outer: 0, top: 1, onepiece: 1, bottom: 2, shoes: 3, acc: 4 };
const PH = window.CA_PHOTOS;
const SAMPLE = PH.SAMPLE.map(x => ({ ...x, cat: KINDS[x.kind][0], img: PH.U(x.photo, 480, 480) }));
const DEF_LOOK = ["s7", "s2", "s6", "s10"];
const SH = { top: "M30 20L42 13Q50 21 58 13L70 20L87 36L77 46L70 40V88H30V40L23 46L13 36Z", outer: "M28 15L42 10Q50 19 58 10L72 15L89 42V82H77L74 46V91H26V46L23 82H11V42Z", bottom: "M30 9H70L77 91H56L50 38L44 91H23Z", onepiece: "M38 9H62L64 30L81 91H19L36 30Z", shoes: "M12 62Q14 45 29 47L44 51Q58 59 80 62Q91 64 89 72H12Z", acc: "M22 42H78L82 90H18Z" };

const $ = s => document.getElementById(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const col = c => /^#[0-9a-f]{6}$/i.test(c || "") ? c : "#8a8f9e";
const rgb = h => { const n = parseInt(col(h).slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const hex = (r, g, b) => "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
const shade = (h, a) => { const f = v => Math.max(0, Math.min(255, Math.round(a < 0 ? v * (1 + a) : v + (255 - v) * a))); const [r, g, b] = rgb(h); return hex(f(r), f(g), f(b)); };
const hsl = h => { const [r, g, b] = rgb(h).map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let s = 0, hu = 0; if (d) { s = d / (1 - Math.abs(2 * l - 1)); hu = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hu *= 60; if (hu < 0) hu += 360; } return { h: hu, s, l }; };
const nearMemo = new Map();
const near = h => { if (nearMemo.has(h)) return nearMemo.get(h); const [r, g, b] = rgb(h); let best = PAL[0], bd = 1e9; for (const p of PAL) { const [R, G, B] = rgb(p[2]), rm = (r + R) / 2, d = (2 + rm / 256) * (r - R) ** 2 + 4 * (g - G) ** 2 + (2 + (255 - rm) / 256) * (b - B) ** 2; if (d < bd) { bd = d; best = p; } } const o = { ja: best[0], en: best[1], hex: best[2], fam: best[3], n: best[3] !== "c" }; nearMemo.set(h, o); return o; };
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;

let st = { lang: "ja", items: SAMPLE.slice(), look: null, occ: 0, filter: "all", loc: null, wkOcc: [1, 0], week: null, tab: "today" };
// 気温の単位：アメリカなどは°F。中では°Cで計算して、表示だけ切りかえる
const F_REGIONS = /-(US|LR|MM|BS|BZ|KY|PW|FM|MH)$/i;
const useF = () => (st.unit || (F_REGIONS.test(navigator.language || "") ? "F" : "C")) === "F";
const deg = (c, unit = true) => { const v = Math.round(+c); return useF() ? `${Math.round(v * 9 / 5 + 32)}°${unit ? "F" : ""}` : `${v}°${unit ? "C" : ""}`; };
let savedState = null;
try { const s = JSON.parse(localStorage.getItem("closet.v5") || "null"); if (s && Array.isArray(s.items)) { st = Object.assign(st, s); savedState = s; } } catch (e) {}
// 言語：URLの ?lang= が最優先。はじめての人は、スマホの言語に合わせる
{ const q = (location.search.match(/[?&]lang=(ja|en)\b/) || [])[1]; if (q) st.lang = q; else if (!savedState) st.lang = /^ja\b/i.test(navigator.language || "ja") ? "ja" : "en"; }
let sampleTx = {}, lastDel = null, pendingImg = null, clf = null, clfLoading = null, wxToday = null;
const t = k => T[st.lang][k] ?? k;
const ja = () => st.lang === "ja";
const kindOf = i => K(KINDS[i.kind] ? i.kind : DEF[i.cat] || "tshirt");
const nm = i => i.name || i["name_" + st.lang] || i.name_ja || "";
const byId = id => st.items.find(i => i.id === id);
function save() { try { const { tab, ...rest } = st; localStorage.setItem("closet.v5", JSON.stringify({ ...rest, tab })); } catch (e) { status(t("full")); } if ($("starter")) renderStarter(); }
function status(msg, undo) { const p = $("st"); p.textContent = msg || ""; if (undo) { const b = document.createElement("button"); b.type = "button"; b.textContent = t("undo"); b.onclick = undo; p.append(b); } }
function bar(pct) { const b = $("bar"); if (pct == null) { b.hidden = true; return; } b.hidden = false; b.firstElementChild.style.width = Math.max(2, Math.min(100, pct)) + "%"; }

/* ---------- 服の絵 ---------- */
function art(i) {
  if (i.img) return `<img src="${esc(i.img)}" alt="" loading="lazy" data-id="${esc(i.id)}"${i.pos ? ` style="object-position:${esc(i.pos)}"` : ""} onerror="__fb(this)">`;
  return svgArt(i);
}
window.__fb = el => { const it = byId(el.dataset.id) || (window.__tmpItems || []).find(x => x.id === el.dataset.id); const ph = el.parentElement; if (it && ph) { ph.classList.remove("photo"); el.outerHTML = svgArt(it); } };
const phc = i => i.img ? " photo" : "";
function svgArt(i) {
  // 写真がない服は、絵をかかずに「色」と「種類の名前」だけで見せる（作りものの絵に見えないように）
  const c = col(i.color), k = kindOf(i), name = ja() ? k.ja : k.en, len = [...name].length;
  const fs = Math.min(15, ja() ? 74 / len : 74 / (len * 0.6)), ink = hsl(c).l > 0.62 ? "#1a1c24" : "#ffffff";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="rgba(255,255,255,.22)" stroke-width="1.5"/><text x="50" y="${50 + fs * 0.36}" text-anchor="middle" font-size="${fs.toFixed(1)}" font-weight="700" fill="${ink}" font-family="Zen Kaku Gothic New, Hiragino Sans, Noto Sans JP, sans-serif">${esc(name)}</text></svg>`;
}

/* ---------- コーデを組むしくみ ---------- */
const OCC_F = [1.2, 3, 2.3, 1.3, 3.7];
const needWarm = tp => tp < 5 ? 7 : tp < 10 ? 5.5 : tp < 15 ? 4 : tp < 20 ? 2.6 : tp < 25 ? 1.6 : 0.6;
function moodOf(m) { m = (m || "").toLowerCase(); return { bright: /明る|派手|カラフル|元気|bright|colou?r/.test(m), calm: /落ち着|シック|大人|地味|calm|minimal|chic/.test(m), walk: /歩|動|楽|ラク|walk|comfort/.test(m), smart: /きれいめ|上品|ちゃんと|smart|elegant|neat/.test(m), casual: /カジュアル|ラフ|ゆる|casual|relax/.test(m), warm: /寒|暖|あったか|warm|cold/.test(m) }; }
const info = i => ({ i, k: kindOf(i), c: near(col(i.color)), h: hsl(i.color) });
function scoreCombo(c, ctx) {
  const A = c.map(info);
  const body = A.filter(a => a.k.cat !== "shoes" && a.k.cat !== "acc");
  const fs = A.map(a => a.k.f), fav = fs.reduce((x, y) => x + y, 0) / fs.length;
  let s = -Math.abs(fav - ctx.target) * 2.2;
  if (Math.max(...fs) - Math.min(...fs) > 3) s -= 1.5;
  s -= Math.abs(body.reduce((x, a) => x + a.k.w, 0) - ctx.need) * 0.9;
  const outer = A.find(a => a.k.cat === "outer");
  if (outer && ctx.tp >= 24) s -= 3;
  if (!outer && ctx.tp < 12) s -= 3;
  for (const a of A) {
    const k = a.i.kind;
    if (k === "shorts" && ctx.tp < 20) s -= 4; if (k === "sandals" && ctx.tp < 18) s -= 4; if (k === "boots" && ctx.tp > 24) s -= 2;
    if (k === "down" && ctx.tp > 14) s -= 3; if (k === "scarf" && ctx.tp > 15) s -= 3;
    if (ctx.rain && a.k.cat === "shoes") s += k === "boots" ? 1.4 : (k === "sneakers" && a.h.l > 0.75) ? -1.2 : k === "sandals" ? -2 : 0;
    if (ctx.recent && ctx.recent[a.i.id]) s -= ctx.recent[a.i.id] * (a.k.cat === "shoes" || a.k.cat === "acc" ? 0.3 : 1);
  }
  s += profScore(A);
  if (st.pc && SEASONS[st.pc]) for (const a of A) if (["top", "outer", "onepiece"].includes(a.k.cat)) { if (SEASONS[st.pc].good.includes(a.c.ja)) s += 0.5; else if (SEASONS[st.pc].hard.includes(a.c.ja)) s -= 0.6; }
  const accs = A.filter(a => !a.c.n), hues = accs.map(a => a.h.h);
  if (accs.length === 0) s += ctx.m.calm ? 1.4 : 0.6;
  else if (accs.length === 1) s += ctx.m.bright ? 2 : 0.5;
  else { let spread = 0; for (let x = 0; x < hues.length; x++) for (let y = x + 1; y < hues.length; y++) { const d = Math.abs(hues[x] - hues[y]); spread = Math.max(spread, Math.min(d, 360 - d)); } s -= spread > 40 ? 1.6 * (accs.length - 1) : 0; if (ctx.m.bright) s += 0.6; }
  if (ctx.m.calm && accs.length) s -= 1;
  const top = A.find(a => a.k.cat === "top"), bot = A.find(a => a.k.cat === "bottom");
  if (top && bot && Math.abs(top.h.l - bot.h.l) > 0.25) s += 0.8;
  const sh = A.find(a => a.k.cat === "shoes"), bag = A.find(a => a.k.cat === "acc");
  if (bag) s += 0.3;
  if (sh && bag && sh.c.ja === bag.c.ja) s += 0.5;
  if (ctx.m.walk && sh) s += sh.i.kind === "sneakers" ? 1.6 : -0.6;
  return s + Math.random() * ctx.jitter;
}
function combos(items) {
  const by = c => items.filter(i => i.cat === c);
  const tops = by("top"), bots = by("bottom"), ops = by("onepiece"), outs = [null, ...by("outer")], shoes = by("shoes"), accs = [null, ...by("acc")];
  const bases = []; for (const a of tops) for (const b of bots) bases.push([a, b]); for (const o of ops) bases.push([o]);
  const out = [];
  for (const base of bases) for (const o of outs) for (const sh of (shoes.length ? shoes : [null])) for (const ac of accs) out.push([...base, o, sh, ac].filter(Boolean));
  return out;
}
function makeCtx(o) {
  const m = moodOf(o.mood);
  return profCtx({ m, tp: o.tp, rain: !!o.rain, occ: o.occ, target: OCC_F[o.occ] + (m.smart ? 0.8 : 0) - (m.casual ? 0.8 : 0), need: needWarm(o.tp) + (m.warm ? 1.5 : 0), jitter: o.again ? 1.8 : 0.25, recent: o.recent || null });
}
function buildLook(o) {
  const items = st.items.filter(i => !i.busy).concat(o.extra || []), ctx = makeCtx(o);
  const prev = o.again && o.prevIds ? o.prevIds.slice().sort().join() : "";
  const res = [];
  for (const c of combos(items)) { if (prev && c.map(i => i.id).sort().join() === prev) continue; if (o.must && !c.some(i => i.id === o.must)) continue; if (o.musts && o.musts.length && !o.musts.every(id => c.some(i => i.id === id))) continue; if (o.exclude && o.exclude.length && c.some(i => o.exclude.includes(i.id))) continue; let sc = scoreCombo(c, ctx); if (o.bias) for (const i of c) sc += o.bias[i.id] || 0; res.push([sc, c]); }
  res.sort((a, b) => b[0] - a[0]);
  const pick = o.again ? res[Math.floor(Math.random() * Math.min(3, res.length))] : res[0];
  return pick ? { c: pick[1], ctx } : null;
}
function explain(c, ctx) {
  const J = ja(), A = c.slice().sort((x, y) => ORDER[x.cat] - ORDER[y.cat]).map(info);
  const fs = A.map(a => a.k.f), fav = fs.reduce((x, y) => x + y, 0) / fs.length;
  const accs = A.filter(a => !a.c.n), mono = A.every(a => a.c.fam === "m");
  const cn = a => J ? a.c.ja : a.c.en, kn = a => J ? a.k.ja : a.k.en;
  const style = fav >= 3.1 ? (J ? "きれいめ" : "smart") : fav <= 1.4 ? (J ? "リラックス" : "relaxed") : (J ? "大人カジュアル" : "smart-casual");
  const occ = t("occW")[ctx.occ ?? st.occ];
  let title, s1;
  if (mono) { title = J ? `モノトーンの${occ}` : `Monotone ${occ}`; s1 = J ? "白・黒・グレーだけでまとめたので、すっきり大人っぽく見えます。" : "Keeping to white, black and grey makes it clean and grown-up."; }
  else if (accs.length === 1) { const a = accs[0]; title = J ? `${cn(a)}が主役の${occ}` : `${cap(cn(a))}-led ${occ}`; const base = [...new Set(A.filter(x => x !== a).map(cn))].slice(0, 2).join(J ? "と" : " and "); s1 = J ? `${cn(a)}の${kn(a)}を差し色にして、ほかは${base}で落ち着かせました。` : `The ${cn(a)} ${kn(a)} is the one pop of color; ${base} keep the rest calm.`; }
  else if (accs.length === 0) { const cs = [...new Set(A.map(cn))].slice(0, 2); title = J ? `${style}${occ}` : `${cap(style)} ${occ}`; s1 = J ? `${cs.join("と")}の落ち着いた配色で、だれにでも好かれる組み合わせです。` : `${cap(cs.join(" and "))} make a calm palette that suits almost anyone.`; }
  else { title = J ? `カラフルな${occ}` : `Colorful ${occ}`; s1 = J ? "色を重ねて、明るく元気な印象にしました。" : "Layering colors keeps it bright and upbeat."; }
  const outer = A.find(a => a.k.cat === "outer"), top = A.find(a => a.k.cat === "top" || a.k.cat === "onepiece");
  let s2;
  if (outer) s2 = J ? `${deg(ctx.tp)}なので、${nm(outer.i)}を羽織って調節できるようにしました。` : `At ${deg(ctx.tp)}, the ${nm(outer.i).toLowerCase()} lets you layer up or down.`;
  else if (ctx.tp >= 24) s2 = J ? `${deg(ctx.tp)}と暖かいので、軽い${kn(top)}で涼しく過ごせます。` : `At ${deg(ctx.tp)}, a light ${kn(top)} keeps you cool.`;
  else s2 = J ? `${deg(ctx.tp)}なら、羽織りなしでちょうどいい重さです。` : `At ${deg(ctx.tp)}, no extra layer is needed.`;
  const tips = [], has = k => A.some(a => a.i.kind === k);
  const sh = A.find(a => a.k.cat === "shoes"), bg = A.find(a => a.k.cat === "acc");
  if (ctx.rain) tips.push(J ? `雨の予報なので、${sh ? nm(sh.i) + "なら足もとも安心。" : "濡れても平気な靴で。"}折りたたみ傘を忘れずに。` : `Rain is forecast, so ${sh ? "the " + nm(sh.i).toLowerCase() + " keep your feet safe" : "pick shoes that can get wet"}. Bring an umbrella.`);
  else {
    if (outer && (has("shirt") || has("blouse"))) tips.push(J ? "シャツの袖を、上着ごと少しまくると、こなれて見えます。" : "Push the jacket and shirt sleeves up together for an easy look.");
    if (has("jeans") || has("chinos")) tips.push(J ? "すそを1〜2回まくって足首を少し見せると、軽く見えます。" : "Roll the hems once or twice to show a little ankle.");
    if ((has("shirt") || has("tshirt") || has("sweater")) && A.some(a => a.k.cat === "bottom")) tips.push(J ? "前だけ少しパンツに入れると、脚が長く見えます。" : "A loose front tuck makes your legs look longer.");
    if (has("dress")) tips.push(J ? "ウエストの位置を少し高めにすると、バランスがよくなります。" : "Set the waist a little higher for better balance.");
    if (sh && bg && sh.c.ja === bg.c.ja) tips.push(J ? "靴とバッグの色がそろっているので、全体がまとまって見えます。" : "Matching shoes and bag pull the whole look together.");
    if (has("sneakers")) tips.push(J ? "スニーカーをきれいにしておくだけで、清潔感がぐっと上がります。" : "Clean sneakers instantly make the look sharper.");
  }
  const all = st.items, cnt = f => all.filter(f).length, oc = ctx.occ ?? st.occ;
  let buy = "", buyQ = "";
  if (ctx.rain && !cnt(i => i.kind === "boots")) { buy = J ? "雨の日も安心な、レインブーツ" : "Rain boots for wet days"; buyQ = J ? "レインブーツ" : "rain boots"; }
  else if (ctx.tp < 15 && !cnt(i => i.cat === "outer" && kindOf(i).w >= 3)) { buy = J ? "寒い日用の、あたたかいコート" : "A warm coat for cold days"; buyQ = J ? "ウールコート" : "wool coat"; }
  else if ((oc === 1 || oc === 4) && !cnt(i => i.cat === "shoes" && kindOf(i).f >= 3)) { buy = J ? "きちんとした場面用の、黒の革靴" : "Black leather shoes for dressier days"; buyQ = J ? "黒 革靴" : "black leather shoes"; }
  else if (!cnt(i => i.cat === "outer")) { buy = J ? "さっと羽織れるカーディガン" : "A cardigan you can throw on"; buyQ = J ? "カーディガン" : "cardigan"; }
  else if (!cnt(i => i.cat === "acc")) { buy = J ? "どんな服にも合う、黒か茶色のバッグ" : "A black or brown bag that goes with everything"; buyQ = J ? "レザー トートバッグ" : "leather tote bag"; }
  else if (!cnt(i => !near(col(i.color)).n)) { buy = J ? "差し色になる、明るい色のニット" : "A bright knit to add a pop of color"; buyQ = J ? "カラーニット" : "colorful sweater"; }
  if (!J) s1 = cap(s1);
  return { title, why: s1 + " " + s2, tip: tips.length ? tips[Math.floor(Math.random() * tips.length)] : "", buy, buyQ };
}

/* ---------- 天気（MET Norway・商用でも無料・CC BY 4.0）／地名検索（OpenStreetMap Nominatim） ---------- */
function wxType(code) { if (code >= 95) return "storm"; if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow"; if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain"; if (code === 45 || code === 48) return "fog"; if (code <= 1) return "sun"; return "cloud"; }
function wxIcon(type) {
  const s = { sun: `<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>`, cloud: `<path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z"/>`, rain: `<path d="M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>`, snow: `<path d="M7 14h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 14z"/><path d="M8 18h.01M12 20h.01M16 18h.01"/>`, storm: `<path d="M7 14h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 14z"/><path d="M12 14l-2 4h4l-2 4"/>`, fog: `<path d="M4 9h16M6 13h12M4 17h16"/>` }[type];
  return `<svg class="wxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`;
}
const dayTemp = (mx, mn) => Math.round(mx * 0.65 + mn * 0.35);
// MET Norwayの天気記号を、アプリの中で使う天気コード（WMO方式）に直す
function metCode(sym) {
  const s = String(sym || "").replace(/_(day|night|polartwilight)$/, "");
  if (/thunder/.test(s)) return 95; if (/snowshowers/.test(s)) return 85; if (/snow/.test(s)) return /heavy/.test(s) ? 75 : /light/.test(s) ? 71 : 73;
  if (/sleet/.test(s)) return 66; if (/rainshowers/.test(s)) return /heavy/.test(s) ? 82 : 80; if (/rain/.test(s)) return /heavy/.test(s) ? 65 : /light/.test(s) ? 61 : 63;
  if (s === "fog") return 45; if (s === "cloudy") return 3; if (s === "partlycloudy") return 2; if (s === "fair") return 1; return 0;
}
const WX_RANK = c => c >= 95 ? 9 : c >= 85 ? 8 : c >= 71 ? 7 : c === 66 ? 6 : c >= 80 ? 5 : c >= 61 ? 4 : c === 45 ? 3 : c === 3 ? 2 : c === 2 ? 1 : 0;
async function metDays(loc) {
  const key = `wx:${(+loc.lat).toFixed(2)},${(+loc.lon).toFixed(2)}`;
  try { const c = JSON.parse(localStorage.getItem(key) || "null"); if (c && Date.now() - c.at < 3 * 3600e3) return c.days; } catch (e) {}
  const r = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=${(+loc.lat).toFixed(3)}&lon=${(+loc.lon).toFixed(3)}`, { referrerPolicy: "origin" });
  if (!r.ok) throw new Error("wx");
  const ts = (await r.json()).properties.timeseries, off = Math.round(loc.lon / 15) * 3600e3, by = new Map();
  for (const p of ts) {
    const t0 = Date.parse(p.time) + off, dt = new Date(t0), date = dt.toISOString().slice(0, 10), hr = dt.getUTCHours();
    const d = by.get(date) || { date, max: -99, min: 99, code: 0, rank: -1, pop: 0 }, det = p.data.instant.details, n6 = p.data.next_6_hours, n1 = p.data.next_1_hours;
    const tx = n6?.details?.air_temperature_max ?? det.air_temperature, tn = n6?.details?.air_temperature_min ?? det.air_temperature;
    d.max = Math.max(d.max, tx, det.air_temperature); d.min = Math.min(d.min, tn, det.air_temperature);
    if (hr >= 6 && hr <= 18) { const sym = (n6 || n1)?.summary?.symbol_code; if (sym) { const c = metCode(sym), rk = WX_RANK(c); if (rk > d.rank) { d.rank = rk; d.code = c; } } }
    const pp = n6?.details?.probability_of_precipitation ?? n1?.details?.probability_of_precipitation; if (pp != null) { d.pop = Math.max(d.pop, Math.round(pp)); d.hasP = true; }
    if (hr >= 6 && hr <= 21) d.mm = (d.mm || 0) + (n1?.details?.precipitation_amount ?? (n6 && hr % 6 === 0 ? n6.details?.precipitation_amount || 0 : 0));
    by.set(date, d);
  }
  // 降水確率が無い地域は、雨の量から目安を出す
  const days = [...by.values()].filter(d => d.max > -99).map(d => ({ date: d.date, code: d.code, max: Math.round(d.max), min: Math.round(d.min), pop: d.hasP ? d.pop : d.mm >= 3 ? 80 : d.mm >= 1 ? 60 : d.mm >= 0.3 ? 40 : d.mm > 0 ? 20 : 0 }));
  try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), days })); } catch (e) {}
  return days;
}
async function forecast(loc) { const days = await metDays(loc), today = dayStr(); return days.filter(d => d.date >= today).slice(0, 7); }
async function geocode(name) {
  const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=${st.lang}&q=${encodeURIComponent(name)}`, { referrerPolicy: "origin" });
  if (!r.ok) throw new Error("geo"); const g = (await r.json())[0]; if (!g) return null;
  return { lat: +(+g.lat).toFixed(3), lon: +(+g.lon).toFixed(3), name: g.name || String(g.display_name || name).split(",")[0] };
}
function here() {
  return new Promise((res, rej) => { if (!navigator.geolocation) return rej(new Error("geo")); navigator.geolocation.getCurrentPosition(p => res({ lat: +p.coords.latitude.toFixed(3), lon: +p.coords.longitude.toFixed(3), name: ja() ? "現在地" : "Here" }), rej, { timeout: 9000, maximumAge: 600000 }); });
}
const isRain = d => d && (wxType(d.code) === "rain" || wxType(d.code) === "storm" || d.pop >= 60);
async function applyLocation(loc) {
  st.loc = loc; save();
  try {
    const days = await forecast(loc); wxToday = days[0]; st.days = days; save();
    $("temp").value = dayTemp(wxToday.max, wxToday.min); $("tv").textContent = deg(+$("temp").value);
    renderWx(); status("");
    return days;
  } catch (e) { status(t("wxFail")); throw e; }
}
function renderWx() {
  const box = document.querySelectorAll(".wxnow");
  const d = wxToday, loc = st.loc;
  box.forEach(b => { b.innerHTML = d && loc ? `${wxIcon(wxType(d.code))}<b>${esc(loc.name)}</b><span>${t("wx")[wxType(d.code)]} ${deg(d.max, false)} / ${deg(d.min, false)}${d.pop ? ` ・ ${ja() ? "降水" : "rain"} ${d.pop}%` : ""}</span>` : ""; b.hidden = !(d && loc); });
}
async function locHere() { try { status("…"); await applyLocation(await here()); } catch (e) { status(t("geoFail")); } }
async function locCity(name) { if (!name.trim()) return; try { status("…"); const g = await geocode(name.trim()); if (!g) { status(t("noCity")); return; } await applyLocation(g); } catch (e) { status(t("wxFail")); } }

/* ---------- 画面：今日 ---------- */
function lookItems(L) { return L.ids.map(byId).filter(Boolean).sort((a, b) => ORDER[a.cat] - ORDER[b.cat]); }
function renderLook(anim) {
  const L = st.look || { ids: DEF_LOOK, sample: true, occ: 0, tp: 16 };
  const its = lookItems(L);
  $("stage").classList.toggle("drop", !!anim);
  if (!its.length) { $("look").innerHTML = `<div class="meta"><span class="pill">${t("sampleTag")}</span></div><h2 class="ltitle">${t("emptyT")}</h2><p class="why">${t("emptyP")}</p>`; $("share").hidden = true; return; }
  const show = L.sample ? (sampleTx[st.lang] || (sampleTx[st.lang] = explain(its, { tp: 16, occ: 0 }))) : L;
  const rot = [-2.5, 2, -1.5, 2.5, -2, 1.5], z = [40, 10, 55, 20, 35, 15];
  const wx = L.wx ? `<span class="pill wxp">${wxIcon(wxType(L.wx.code))}${t("wx")[wxType(L.wx.code)]}</span>` : "";
  const q = show.buyQ ? encodeURIComponent(show.buyQ) : "";
  const shops = q ? `<div class="shops"><a href="https://www.amazon.${ja() ? "co.jp" : "com"}/s?k=${q}" target="_blank" rel="noopener">Amazon${t("findAt")}</a>${ja() ? `<a href="https://search.rakuten.co.jp/search/mall/${q}/" target="_blank" rel="noopener">楽天${t("findAt")}</a>` : ""}<a href="https://www.pinterest.com/search/pins/?q=${encodeURIComponent((ja() ? "コーデ " : "outfit ") + show.buyQ)}" target="_blank" rel="noopener">${t("inspo")}</a></div>` : "";
  $("look").innerHTML = `<div class="meta"><span class="pill ${L.sample ? "" : "ai"}">${L.sample ? t("sampleTag") : L.day === dayStr() && !L.date ? t("dailyTag") : t("aiTag")}</span>${L.date ? `<span class="pill">${esc(fmtDay(L.date))}</span>` : ""}<span class="pill">${esc(t("occs")[L.occ ?? st.occ])}</span><span class="pill">${deg(L.tp)}</span>${wx}<span class="pill">${its.length} ${t("items")}</span>${L.rate ? `<span class="pill rate">${t("rTotal")} <b>${L.rate.total}</b>${t("rPts")}</span>` : ""}</div>
  <h2 class="ltitle">${esc(show.title)}</h2><p class="why">${esc(show.why)}</p>
  <div class="rig" id="rig">${its.map((i, n) => { const lk = (st.lock || []).includes(i.id); return `<div class="card${lk ? " locked" : ""}" style="--r:${rot[n % 6]}deg;--z:${z[n % 6]}px;--i:${n}"><div class="ph${phc(i)}">${art(i)}</div><p>${esc(nm(i))}</p><small>${t(i.cat)}</small>${L.sample ? "" : `<button type="button" class="lk" data-lock="${esc(i.id)}" aria-pressed="${lk}" aria-label="${lk ? t("lockOffA") : t("lockOnA")}" title="${lk ? t("lockOffA") : t("lockOnA")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="${lk ? "M8 11V7a4 4 0 0 1 8 0v4" : "M8 11V7a4 4 0 0 1 7.5-2"}"/></svg></button>`}</div>`; }).join("")}</div>
  <div class="notes">${!L.sample && repeatNote(L.ids) ? `<div class="note warn"><b>${t("repeatT")}</b>${esc(repeatNote(L.ids))}</div>` : ""}${show.tip ? `<div class="note"><b>${t("tip")}</b>${esc(show.tip)}</div>` : ""}${!L.sample && trendNote(L.ids) ? `<div class="note trend"><b>${t("trendT")}</b>${esc(trendNote(L.ids))}</div>` : ""}${show.buy ? `<div class="note"><b>${t("buy")}</b>${esc(show.buy)}${shops}</div>` : ""}</div>`;
  if (anim && L.rate && !L.sample) countUp($("look").querySelector(".pill.rate b"), L.rate.total, 900);
  $("share").hidden = false;
  const wd = (st.log || []).find(x => x.d === dayStr());
  renderStreak();
  $("worn").hidden = !!L.sample; $("worn").classList.toggle("on", !!(wd && setKey(wd.ids) === setKey(L.ids))); $("worn").textContent = $("worn").classList.contains("on") ? t("wornOn") : t("worn");
}
const fmtDay = iso => { const d = new Date(iso + "T12:00:00"); return ja() ? `${d.getMonth() + 1}/${d.getDate()}（${t("dows")[d.getDay()]}）` : `${t("dows")[d.getDay()]} ${d.getMonth() + 1}/${d.getDate()}`; };
function gen(again, quiet) {
  const has = c => st.items.some(i => i.cat === c && !i.busy);
  if (!(has("onepiece") || (has("top") && has("bottom")))) { status(t("need")); return; }
  $("gen").disabled = $("again").disabled = true; status(t("thinking")); $("stage").classList.add("busy");
  setTimeout(() => {
    const tp = +$("temp").value, wx = wxToday && Math.abs(dayTemp(wxToday.max, wxToday.min) - tp) <= 1 ? wxToday : null;
    const locks = (st.lock || []).filter(id => byId(id) && !byId(id).busy), base = { occ: st.occ, tp, rain: isRain(wx), mood: $("mood").value, again, prevIds: st.look?.ids, recent: recentFromLog() };
    let r = buildLook({ ...base, musts: locks });
    if (!r && locks.length) { r = buildLook(base); if (r) setTimeout(() => status(t("lockFail")), 30); }
    $("stage").classList.remove("busy"); $("gen").disabled = $("again").disabled = false;
    if (!r) { status(t("need")); return; }
    st.look = { ids: r.c.map(i => i.id), occ: st.occ, tp, wx: wx ? { code: wx.code } : null, rain: !!r.ctx.rain, day: dayStr(), rate: rateLook(r.c, r.ctx), ...explain(r.c, r.ctx) };
    save(); renderLook(true); status(quiet ? (prof().name ? (ja() ? t("dailyMsg").replace("おはようございます。", `おはようございます、${prof().name}さん。`) : t("dailyMsg").replace("Good morning.", `Good morning, ${prof().name}.`)) : t("dailyMsg")) : "");
    if (!quiet && innerWidth < 880) $("stage").scrollIntoView({ behavior: "smooth", block: "start" });
  }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 900);
}

/* ---------- 画面：1週間 ---------- */
async function planWeek() {
  if (!st.loc) { $("wkst").textContent = t("wkNeed"); return; }
  $("wkgo").disabled = true; $("wkst").textContent = t("thinking");
  try {
    const days = await applyLocation(st.loc);
    const recent = {}, plan = [];
    days.forEach((d, i) => {
      const dow = new Date(d.date + "T12:00:00").getDay(), occ = dow === 0 || dow === 6 ? st.wkOcc[1] : st.wkOcc[0];
      const tp = dayTemp(d.max, d.min), rain = isRain(d);
      const r = buildLook({ occ, tp, rain, recent: { ...recent }, mood: "" });
      if (!r) return;
      for (const k in recent) recent[k] = Math.max(0, recent[k] - 1.2);
      r.c.forEach(it => { recent[it.id] = (recent[it.id] || 0) + 2.4; });
      plan.push({ date: d.date, code: d.code, max: d.max, min: d.min, pop: d.pop, occ, tp, rain, ids: r.c.map(x => x.id), ...explain(r.c, r.ctx) });
    });
    st.week = plan; save(); renderWeek(true); $("wkst").textContent = t("wkTap");
  } catch (e) { $("wkst").textContent = t("wxFail"); }
  finally { $("wkgo").disabled = false; }
}
function renderWeek(anim) {
  const g = $("weekgrid");
  if (!st.week) { g.innerHTML = ""; return; }
  g.classList.toggle("drop", !!anim);
  g.innerHTML = st.week.map((d, n) => { const its = lookItems(d); return `<button type="button" class="day glass" data-day="${n}" style="--i:${n}"><span class="dh"><b>${esc(fmtDay(d.date))}</b>${wxIcon(wxType(d.code))}</span><span class="dt">${deg(d.max, false)} / ${deg(d.min, false)}${d.pop >= 30 ? ` ・ ${d.pop}%` : ""}</span><span class="dthumbs">${its.slice(0, 4).map(i => `<span class="ph${phc(i)}">${art(i)}</span>`).join("")}</span><span class="dn">${esc(d.title)}</span><span class="pill">${esc(t("occs")[d.occ])}</span></button>`; }).join("");
}

/* ---------- 画面：診断 ---------- */
const TYPES = {
  minimal: ["都会のミニマリスト", "Urban Minimalist", "白・黒・グレーを中心に、少ない色でかっこよくまとめるタイプ。どんな場面でも失敗しにくいのが強みです。", "You build sharp looks from white, black and grey. Hard to get wrong anywhere.", "赤や青を1点だけ足すと、写真映えがぐっと上がります。", "Add one red or blue piece and your photos pop."],
  trad: ["きれいめトラッド", "Smart Trad", "ネイビーやベージュの、きちんとした服が多いタイプ。仕事にも休日にも使える、着回し上手です。", "Navy, beige and tidy pieces. Your clothes work for the office and the weekend.", "白スニーカーを合わせると、休日はほどよく抜けます。", "White sneakers loosen it up for weekends."],
  natural: ["ナチュラル・アース派", "Natural Earth", "ベージュ・茶色・カーキなど、自然の色が好きなタイプ。やわらかく、話しかけやすい印象です。", "Beige, brown and khaki. You come across soft and easy to talk to.", "白か深い緑を足すと、季節感が出ます。", "White or deep green adds a seasonal touch."],
  color: ["カラフル・ムードメーカー", "Color Maker", "色のある服を楽しめるタイプ。その場を明るくする力があります。", "You enjoy color, and you brighten a room.", "黒や白の無地を1つ挟むと、色がもっと引き立ちます。", "A plain black or white piece makes your colors stand out more."],
  relax: ["ゆるっとリラックス派", "Easygoing Casual", "動きやすく、楽な服が多いタイプ。自然体で親しみやすい印象です。", "Comfy, easy pieces. You look relaxed and approachable.", "シャツかジャケットを1枚持つと、行ける場所が増えます。", "One shirt or jacket opens up dressier plans."],
  classic: ["きちんと上品派", "Polished Classic", "ジャケットや革靴など、きちんとした服が多いタイプ。大事な日に頼りにされます。", "Blazers, leather shoes and polish. People trust you on big days.", "スニーカーやニットを合わせると、休日用の顔ができます。", "Sneakers or a knit give you a weekend version."]
};
const FAM_COL = { m: "#d9dbe3", n: "#4b62b8", e: "#c49a63", c: "#ff7ad9" };
function diagnose() {
  const items = st.items.filter(i => !i.busy && i.cat !== "acc" && i.cat !== "shoes");
  const allI = st.items.filter(i => !i.busy);
  if (!items.length) return null;
  const fam = { m: 0, n: 0, e: 0, c: 0 };
  items.forEach(i => fam[near(col(i.color)).fam]++);
  const n = items.length, sh = k => fam[k] / n;
  const fav = allI.reduce((x, i) => x + kindOf(i).f, 0) / allI.length;
  const sc = { minimal: sh("m") * 1.1, trad: sh("n") + sh("e") * 0.4 + (fav >= 2.2 ? 0.15 : 0), natural: sh("e") * 1.05, color: sh("c") * 1.6, relax: fav < 1.6 ? 0.5 + (1.6 - fav) : 0, classic: fav > 2.6 ? 0.45 + (fav - 2.6) : 0 };
  const type = Object.keys(sc).sort((a, b) => sc[b] - sc[a])[0];
  const good = goodOf;
  const base = good(allI);
  const star = Object.keys(base.use).sort((a, b) => base.use[b] - base.use[a])[0];
  const CAND = [["tshirt", "#f2f2f0", "白のTシャツ", "White T-shirt", "白 Tシャツ"], ["trousers", "#18181a", "黒のスラックス", "Black trousers", "黒 スラックス"], ["cardigan", "#1f2a4a", "ネイビーのカーディガン", "Navy cardigan", "ネイビー カーディガン"], ["sneakers", "#f2f2f0", "白のスニーカー", "White sneakers", "白 スニーカー"], ["jeans", "#34477c", "デニム", "Jeans", "デニム"], ["sweater", "#8c8c8e", "グレーのニット", "Grey sweater", "グレー ニット"], ["skirt", "#d2bc94", "ベージュのスカート", "Beige skirt", "ベージュ スカート"]];
  let add = null;
  for (const [kind, color, nj, ne, q] of CAND) {
    if (prof().wear === "m" && (["skirt", "blouse", "dress"].includes(kind) || KINDS[kind][0] === "onepiece")) continue;
    if (prof().avoid && prof().avoid.includes(near(color).ja)) continue;
    if (allI.some(i => i.kind === kind && near(col(i.color)).ja === near(color).ja)) continue;
    const extra = { id: "tmp_" + kind, kind, cat: KINDS[kind][0], color };
    const r = good([...allI, extra]).ok - base.ok;
    if (!add || r > add.more) add = { more: r, name: ja() ? nj : ne, q: ja() ? q : ne.toLowerCase(), item: extra };
  }
  return { type, fam, n, combos: base.ok, star: star ? byId(star) : null, add };
}
function renderDx(anim) {
  const r = diagnose(), box = $("dxout");
  if (!r) { box.innerHTML = `<p class="why">${t("need")}</p>`; return; }
  const ty = TYPES[r.type], J = ja();
  const famBar = ["m", "n", "e", "c"].filter(k => r.fam[k]).map(k => `<i style="flex:${r.fam[k]};background:${FAM_COL[k]}"></i>`).join("");
  const famLab = { m: J ? "モノトーン" : "Mono", n: J ? "ネイビー系" : "Navy", e: J ? "アース系" : "Earth", c: J ? "カラー" : "Color" };
  box.className = "dxcard glass" + (anim ? " pop" : "");
  box.innerHTML = `<span class="pill ai">${J ? "あなたのタイプ" : "Your type"}</span><h2 class="dxname">${esc(J ? ty[0] : ty[1])}</h2><p class="why">${esc(J ? ty[2] : ty[3])}</p>
  <div class="dxstats"><div><small>${t("dxCombos")}</small><b class="big">${r.combos.toLocaleString()}<em>${t("dxWays")}</em></b></div>
  <div><small>${t("dxStar")}</small>${r.star ? `<span class="mini"><span class="ph${phc(r.star)}">${art(r.star)}</span>${esc(nm(r.star))}</span>` : "—"}</div>
  <div><small>${t("dxAdd")}</small>${r.add ? `<span class="mini"><span class="ph">${svgArt(r.add.item)}</span><span>${esc(r.add.name)}<br><b class="plus">+${r.add.more}${t("dxWays")}</b></span></span><div class="shops"><a href="https://www.amazon.${J ? "co.jp" : "com"}/s?k=${encodeURIComponent(r.add.q)}" target="_blank" rel="noopener">Amazon${t("findAt")}</a>${J ? `<a href="https://search.rakuten.co.jp/search/mall/${encodeURIComponent(r.add.q)}/" target="_blank" rel="noopener">楽天${t("findAt")}</a>` : ""}</div>` : "—"}</div></div>
  <div><small class="lbl">${t("dxColors")}</small><div class="fambar">${famBar}</div><div class="famlab">${["m", "n", "e", "c"].filter(k => r.fam[k]).map(k => `<span><i style="background:${FAM_COL[k]}"></i>${famLab[k]} ${Math.round(r.fam[k] / r.n * 100)}%</span>`).join("")}</div></div>
  <p class="note"><b>${J ? "アドバイス" : "Tip"}</b>${esc(J ? ty[4] : ty[5])}</p>
  <div class="row sharerow"><button class="btn go" type="button" data-share="dx" data-k="img">${t("saveImg")}</button><button class="btn" type="button" data-share="dx" data-k="x">${t("shareX")}</button><button class="btn" type="button" data-share="dx" data-k="th">${t("shareTh")}</button><button class="btn" type="button" data-share="dx" data-k="line">${t("shareLine")}</button></div>`;
  st.dx = { type: r.type, combos: r.combos };
}

/* ---------- パーソナルカラー診断（ドレープ式：顔の下に色の布を当てて見比べる） ---------- */
const SEASONS = {
  spring: { ja: "イエベ春", en: "Warm Spring", subJ: "明るく、あたたかい色が得意", subE: "Light, warm colors light you up",
    dJ: "ピーチやコーラル、明るいベージュのような、黄みのある明るい色で顔がぱっと明るく見えます。アイボリーやキャメルも得意です。", dE: "Peach, coral and light beige, warm and bright, make your face glow. Ivory and camel suit you too.",
    pal: ["#FF8C69", "#FFB38A", "#F6D6A8", "#F3E6CC", "#F5C04A", "#8CCB5E", "#4FC3C8", "#C69A6B"],
    good: ["ベージュ", "キャメル", "オレンジ", "黄色", "ミント", "水色", "緑"], hard: ["黒", "チャコール", "えんじ"],
    hardJ: "真っ黒や暗くくすんだ色は、顔が暗く見えやすいです。黒を着るなら、顔から遠いボトムスや靴に。", hardE: "Pure black and dark muted shades can dull your face. Keep black to bottoms and shoes.",
    tipJ: "白を着るなら、真っ白よりアイボリー。アクセはゴールドが合います。", tipE: "Choose ivory over stark white, and gold over silver." },
  autumn: { ja: "イエベ秋", en: "Warm Autumn", subJ: "深く、落ち着いたあたたかい色が得意", subE: "Deep, earthy warm colors are yours",
    dJ: "キャメル、テラコッタ、カーキ、深いグリーンのようなアースカラーで、大人っぽく落ち着いた印象になります。", dE: "Camel, terracotta, khaki and deep green give you a rich, grown-up look.",
    pal: ["#B5553A", "#C08A4E", "#7A6E3A", "#5B3A29", "#D9A441", "#2F5D50", "#8C3B2E", "#E8D3B0"],
    good: ["キャメル", "茶色", "カーキ", "ベージュ", "オレンジ", "緑", "えんじ"], hard: ["水色", "ピンク", "ライトグレー"],
    hardJ: "青みの強いパステルや、ひんやりしたグレーは顔色が悪く見えやすいです。", hardE: "Icy pastels and cool greys can wash you out.",
    tipJ: "アースカラーの重ね着がいちばん似合います。アクセはゴールドかブロンズ。", tipE: "Layered earth tones are your best look. Gold or bronze accessories." },
  summer: { ja: "ブルベ夏", en: "Cool Summer", subJ: "やわらかく、青みのある色が得意", subE: "Soft, cool colors suit you best",
    dJ: "ラベンダー、水色、ローズピンク、やさしいグレーのような、青みがあってやわらかい色で、肌がすっきり明るく見えます。", dE: "Lavender, powder blue, rose pink and soft grey make your skin look clear and fresh.",
    pal: ["#A9C4E2", "#B7A6D9", "#E8A6C0", "#D9667F", "#8C9FB8", "#5C6F9E", "#C9C9CB", "#F7F7F5"],
    good: ["水色", "ピンク", "ライトグレー", "グレー", "ネイビー", "紫", "白"], hard: ["オレンジ", "キャメル", "カーキ", "黄色"],
    hardJ: "オレンジや黄みの強いベージュは、顔がくすんで見えやすいです。", hardE: "Orange and yellowish beige can make you look tired.",
    tipJ: "白・グレー・水色の組み合わせが得意。アクセはシルバーが合います。", tipE: "White, grey and light blue together are your sweet spot. Silver accessories." },
  winter: { ja: "ブルベ冬", en: "Cool Winter", subJ: "はっきりした、あざやかな色が得意", subE: "Clear, vivid contrast is your power",
    dJ: "黒と白のはっきりした組み合わせや、ロイヤルブルー、真っ赤のようなあざやかな色で、顔立ちがくっきり見えます。", dE: "Crisp black and white, royal blue and true red make your features stand out.",
    pal: ["#111111", "#F7F7F7", "#1F2F8C", "#C8102E", "#7D2E8C", "#008C7A", "#E6007E", "#4A4A52"],
    good: ["黒", "白", "ネイビー", "青", "赤", "紫", "チャコール"], hard: ["ベージュ", "キャメル", "カーキ", "オレンジ"],
    hardJ: "ベージュやくすんだアースカラーは、顔がぼやけて見えやすいです。", hardE: "Beige and muted earth tones can blur your features.",
    tipJ: "白と黒のような、はっきりした組み合わせが似合います。アクセはシルバー。", tipE: "High contrast like black and white suits you. Silver accessories." }
};
const DRAPES = [
  { ax: "t", a: ["#D4A94A", "ゴールド", "Gold"], b: ["#B9C1CD", "シルバー", "Silver"] },
  { ax: "t", a: ["#F2836B", "コーラル", "Coral"], b: ["#D9668F", "ローズ", "Rose"] },
  { ax: "t", a: ["#F1E3C6", "アイボリー", "Ivory"], b: ["#FFFFFF", "真っ白", "Pure white"] },
  { ax: "d", w: { a: ["#FFB38A", "ピーチ", "Peach"], b: ["#B5553A", "テラコッタ", "Terracotta"] }, c: { a: ["#B7A6D9", "ラベンダー", "Lavender"], b: ["#1F2F8C", "ロイヤルブルー", "Royal blue"] } },
  { ax: "d", w: { a: ["#9BD06A", "若草色", "Leaf green"], b: ["#6B6A33", "オリーブ", "Olive"] }, c: { a: ["#A9C4E2", "水色", "Powder blue"], b: ["#111111", "黒", "Black"] } }
];
const PCQ = [
  { ax: "t", qJ: "手首の内側の血管は、何色っぽく見えますか？", qE: "What color do the veins on your inner wrist look?", o: [["緑っぽい", "Greenish", 0.7], ["青や紫っぽい", "Blue or purple", -0.7], ["わからない", "Not sure", 0]] },
  { ax: "t", qJ: "日焼けすると、どうなりやすいですか？", qE: "When you're in the sun, you usually…", o: [["すぐ黒くなる", "Tan quickly", 0.5], ["赤くなって、もどる", "Go red, then fade", -0.5], ["わからない", "Not sure", 0]] },
  { ax: "d", qJ: "よく似合うと言われるのは？", qE: "People say you look best in…", o: [["明るく、やわらかい色", "Light, soft colors", 0.7], ["濃く、はっきりした色", "Deep, strong colors", -0.7], ["わからない", "Not sure", 0]] }
];
let pc = null; // { img, step, t, d }
const pcSeason = r => r.t >= 0 ? (r.d >= 0 ? "spring" : "autumn") : (r.d >= 0 ? "summer" : "winter");
function pcStart(img) { pc = { img: img || null, step: img ? 0 : DRAPES.length, t: 0, d: 0 }; renderPC(true); $("pcout").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }); }
async function pcUpload(file) { if (!file) return; try { const img = await shrink(file); pcStart(img.data); } catch (e) { status(t("err")); } }
function pcChoose(v) {
  const n = DRAPES.length;
  if (pc.step < n) { if (DRAPES[pc.step].ax === "t") pc.t += v; else pc.d += v; }
  else { const q = PCQ[pc.step - n]; if (q.ax === "t") pc.t += v; else pc.d += v; }
  pc.step++;
  if (pc.step >= n + PCQ.length) { const s = pcSeason(pc); st.pc = s; st.pcConf = Math.min(1, (Math.abs(pc.t) + Math.abs(pc.d)) / (pc.img ? 5 : 2)); save(); pc = null; }
  renderPC(true); renderPlus();
}
function pcClothes(s) {
  const S = SEASONS[s], its = st.items.filter(i => !i.busy);
  const face = its.filter(i => ["top", "outer", "onepiece", "acc"].includes(i.cat));
  return { good: face.filter(i => S.good.includes(near(col(i.color)).ja)).slice(0, 6), hard: face.filter(i => S.hard.includes(near(col(i.color)).ja) && i.cat !== "acc").slice(0, 4) };
}
function renderPC(anim) {
  const box = $("pcout"); if (!box) return;
  const J = ja(), n = DRAPES.length;
  box.className = "pccard glass" + (anim ? " pop" : "");
  if (pc) {
    const off = pc.img ? 0 : n, idx = pc.step - off;
    const dots = `<div class="pcdots">${Array.from({ length: n - off + PCQ.length }, (_, k) => `<i class="${k < idx ? "on" : k === idx ? "now" : ""}"></i>`).join("")}</div>`;
    if (pc.step < n) {
      const D = DRAPES[pc.step], pair = D.ax === "t" ? D : (pc.t >= 0 ? D.w : D.c);
      const side = (c, v, tag) => `<button type="button" class="drape" data-pc="${v}" style="--dc:${c[0]}"><span class="face"><img src="${pc.img}" alt=""></span><span class="cape"></span><b>${tag}　${J ? c[1] : c[2]}</b></button>`;
      box.innerHTML = `${dots}<span class="pill ai">${J ? `布 ${pc.step + 1} / ${n}` : `Drape ${pc.step + 1} / ${n}`}</span><h3>${J ? "顔が明るく、肌がなめらかに見えるのはどっち？" : "Which makes your face look brighter and smoother?"}</h3>
      <div class="drapes">${side(pair.a, 1, "A")}${side(pair.b, -1, "B")}</div><div class="row"><button class="btn sm" type="button" data-pc="0">${J ? "わからない" : "Can't tell"}</button><button class="btn sm" type="button" data-pcx="quit">${J ? "やめる" : "Quit"}</button></div><p class="pcnote">${J ? "明るい部屋で、正面から撮った写真がいちばん正確です。写真はこのスマホの中だけで使い、どこにも送りません。" : "A front-facing photo in good light works best. Your photo stays on this device and is never uploaded."}</p>`;
    } else {
      const q = PCQ[pc.step - n];
      box.innerHTML = `${dots}<span class="pill ai">${J ? `質問 ${pc.step - n + 1} / ${PCQ.length}` : `Question ${pc.step - n + 1} / ${PCQ.length}`}</span><h3>${J ? q.qJ : q.qE}</h3><div class="pcopts">${q.o.map(o => `<button type="button" class="btn" data-pc="${o[2]}">${J ? o[0] : o[1]}</button>`).join("")}</div><div class="row"><button class="btn sm" type="button" data-pcx="quit">${J ? "やめる" : "Quit"}</button></div>`;
    }
    return;
  }
  if (!st.pc) {
    box.innerHTML = `<span class="pill ai">NEW</span><h3>${J ? "パーソナルカラー診断" : "Personal color analysis"}</h3><p class="why">${J ? "顔の下に色の布を当てて、どちらで顔色がよく見えるかを比べる「ドレープ診断」です。自撮りを1枚使って、5回見比べるだけ。結果は、あなたのコーデ選びにも使われます。" : "The drape method: hold colors under your face and compare which one flatters you. One selfie, five comparisons. The result also shapes your outfit picks."}</p>
    <div class="pcswatch">${Object.values(SEASONS).map(S => `<span><i style="background:linear-gradient(135deg,${S.pal.slice(0, 4).join(",")})"></i>${J ? S.ja : S.en}</span>`).join("")}</div>
    <div class="row"><button class="btn go" type="button" data-pcx="selfie">${J ? "自撮りで始める" : "Start with a selfie"}</button><button class="btn" type="button" data-pcx="photo">${J ? "写真を選ぶ" : "Choose a photo"}</button><button class="btn" type="button" data-pcx="quiz">${J ? "質問だけでやる" : "Questions only"}</button></div>
    <p class="pcnote">${J ? "写真はこのスマホの中だけで使い、どこにも送りません。保存もしません。" : "Your photo stays on this device. It isn't uploaded or saved."}</p>`;
    return;
  }
  const S = SEASONS[st.pc], cl = pcClothes(st.pc), low = (st.pcConf ?? 1) < 0.35;
  const cards = l => `<div class="chlook">${l.map(i => `<div class="it"><div class="ph${phc(i)}">${art(i)}</div><span>${esc(nm(i))}</span></div>`).join("")}</div>`;
  box.innerHTML = `<span class="pill ai">${J ? "あなたのパーソナルカラー" : "Your personal color"}</span><h2 class="pcname">${J ? S.ja : S.en}</h2><p class="pcsub">${J ? S.subJ : S.subE}</p>
  <div class="pcpal">${S.pal.map(c => `<i style="background:${c}"></i>`).join("")}</div>
  <p class="why">${J ? S.dJ : S.dE}</p>
  ${cl.good.length ? `<small class="lbl">${J ? "あなたの服で、似合う色のもの" : "Pieces in your colors"}</small>${cards(cl.good)}` : ""}
  ${cl.hard.length ? `<small class="lbl">${J ? "顔から少し離して着たいもの" : "Wear these away from your face"}</small>${cards(cl.hard)}` : ""}
  <p class="note"><b>${J ? "苦手な色" : "Go easy on"}</b>${J ? S.hardJ : S.hardE}</p><p class="note"><b>${J ? "コツ" : "Tip"}</b>${J ? S.tipJ : S.tipE}</p>
  ${low ? `<p class="pcnote">${J ? "結果がはっきりしませんでした。明るい場所で、自撮りでもう一度試すと正確になります。" : "The result was borderline. Try again with a selfie in daylight for a clearer answer."}</p>` : ""}
  <p class="pcnote">${J ? "これからのコーデ選びでは、顔に近い服に似合う色を少し優先します。" : "From now on, outfit picks slightly favor your colors near your face."}</p>
  <div class="row sharerow"><button class="btn go" type="button" data-share="pc" data-k="img">${t("saveImg")}</button><button class="btn" type="button" data-share="pc" data-k="x">${t("shareX")}</button><button class="btn" type="button" data-share="pc" data-k="line">LINE</button><button class="btn" type="button" data-pcx="friend">${t("frBtn")}</button><button class="btn" type="button" data-pcx="redo">${J ? "もう一度" : "Retake"}</button></div>`;
}

/* ---------- 有料：くわしい診断パック（16タイプ） ---------- */
// 売り場のURL：保護者の方が売り場を作ったら、ここに入れる（空のあいだは「準備中」）
const BUY_URL = "";
const PLUS_PRICE = "¥480";
// 解除コードは、元の文字をここには書かず、確かめるための値（ハッシュ）だけを置く
const PLUS_HASHES = new Set(["e74dfe216032c72ab4148d6bdede8eaf", "c2aaabd040344c226948c4deaf9b66bd", "d8f1ca8d33e85d4f5ff88bc9c112b51c", "1f00e140b9b853108884a844c28d7f3f", "f7223a5200cf0cc8c5e21b7e5832381c", "ac43a86ad88f972eb80785d7bdbe6835", "0d0d622c34925ec4b2035634d42c7ea0", "4f51ad994781aac70054aa044f5b2515", "64391f2069f68ec996ca566561d3fbc4", "43a96077f6465978ed124e67bf0dfb63", "8f7db46f6f275cb8441ecb5b0b4d2c41", "3f894483f958322cce12fcf890955140", "f6b26e4f9d3b529ccd1ee35d1af0e389", "164cbd8274327e7d69fe57522ca6e9e1", "40673950f033fea5115040afa3607063", "bd6cea20ffaa41e4c213fa05914f3242", "cfab587720865390f67b1642bce3f650", "e32a8b4e01b969128466c19515c19911", "95eb8693ff9828ba6f6aec596f4bab53", "033f2e4c2413c4313ee3062ed8a98a84", "7b278ad5fd5c7002a729f67d65075fa6", "619d59a8520ba9be10d47db98453d1f5", "9ce8750131752d713e202aae671c644c", "1a4b46fea32f5e114d8c504f397ad80d", "28cb49dba913dd8aacf5cf0aedda1530", "341f9f1620e774a4721ea208e278982b", "60d1d7653fb038f1bc69c87dd1de47ee", "b59ab7e272691ca3f1830cd32fc50e28", "70db1a5bf22f549213af702479c49e19", "e1d21cb32d256679eac57982ac4a73c0", "2db877cac9385cd4db61da4d8ac5e0d2", "eb437e4507cb7e2fbb6c42a72b31d2d5", "7c833d085a627bf26a6b302ca5044cc7", "18f11a0073db028ac31b9e8b05c55036", "79b7e1f3d13f018c02670e6e024a7ac3", "b7df0742c4fd26aaa95687c89d5f6575", "1ba0e1c98d2040524b99a368e57bf74c", "2755bba0f64d5204410a62364831ca77", "e1dee6ca8a069e161d903b288c5ea755", "b5efc4a431ee3bd1b04429f1675f8a91", "5242d601903dbb502681bf4f4538cabb", "d7a06ebe01a66ebdf478cb9874cc3562", "e597551844354cab453a1274be97fb26", "4d803cc86ea51ca0d13ea5da200a43b9", "335226656a58a15ead8cf4792afe4df7", "72ad96f20c7cd6f78eb47ad2313bb68e", "9e12b133c247d3849897d0d1531c67d2", "73c52ea9e589ee57d81aabb71fbeb0cf", "86164c48d7cfa88069c60ae47c5e5bfe", "d644a364e6d97afa56af25f5252a3861", "4d23dbdec669ed5289caf04a096ddf9d", "874e7bfebdfbb1769ccaba9aa2534f9d", "1cd40b0af3ed371adba97bd77fe8e28e", "4fe89fbf6410c73d2dee999790fbe012", "dfa22fd31c3cd121ca19c2340d976809", "665d1d5da3e2a362ab5a666061c8fa06", "9aaf15f1a20b0e77a538b7e24677a80e", "f5130cb3bdc379e8adb9f7f90565bd20", "a9f32cfa7de2c1fb57582a44370b7a4c", "c55226cc4651455be4ab21f8ed4bb95f"]);
// 先行公開：今はだれでも無料。この期間に使った人は、有料になったあともずっと無料（st.early）
const FREE_PERIOD = true;
const isPlus = () => !!st.plus || !!st.early || FREE_PERIOD;
function markEarly() { if (FREE_PERIOD && !st.early) { st.early = { at: dayStr() }; save(); } }
async function sha(s) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("").slice(0, 32); }
async function redeem(raw) {
  const code = String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^CA/, "");
  if (code.length !== 10) return false;
  const full = `CA-${code.slice(0, 5)}-${code.slice(5)}`;
  if (!PLUS_HASHES.has(await sha(full))) return false;
  st.plus = { at: dayStr(), h: (await sha(full)).slice(0, 8) }; save(); return true;
}
const SUBS = {
  light: { ja: "ライト", en: "Light", dJ: "明るくやわらかい色で、肌がいちばんきれいに見えます。濃すぎる色は少しだけにしましょう。", dE: "Light, airy shades flatter you most. Keep very dark colors small." },
  bright: { ja: "ブライト", en: "Bright", dJ: "あざやかで、はっきりした色が得意です。にごった色より、すんだ色を選びましょう。", dE: "Clear, vivid colors are your strength. Choose clean shades over dusty ones." },
  soft: { ja: "ソフト", en: "Soft", dJ: "少しくすんだ、おだやかな色で上品に見えます。あざやかすぎる色は小物に。", dE: "Gentle, slightly muted colors look elegant on you. Save neon-bright shades for accents." },
  deep: { ja: "ディープ", en: "Deep", dJ: "深く濃い色で、顔立ちがくっきりします。白より生成りやグレーが合わせやすいです。", dE: "Deep, rich colors sharpen your features. Off-white and grey pair more easily than stark white." }
};
const SUB_DEF = { spring: "bright", summer: "soft", autumn: "deep", winter: "bright" };
const SUB_DRAPES = {
  spring: [["l", ["#FFD9B8", "ライトピーチ", "Light peach"], ["#C8642C", "テラコッタオレンジ", "Burnt orange"]], ["l", ["#FFF1A8", "クリームイエロー", "Cream yellow"], ["#B8862B", "マスタード", "Mustard"]], ["v", ["#FF6F3C", "あざやかなオレンジ", "Vivid orange"], ["#D9A88C", "くすみピーチ", "Dusty peach"]], ["v", ["#22C2A8", "ターコイズ", "Turquoise"], ["#8FB3A0", "セージ", "Sage"]]],
  summer: [["l", ["#E8EEF8", "アイスブルー", "Ice blue"], ["#4A5F8C", "スレートブルー", "Slate blue"]], ["l", ["#F4D6E2", "ベビーピンク", "Baby pink"], ["#8C4A66", "プラム", "Plum"]], ["v", ["#4A90E2", "コバルトブルー", "Cobalt"], ["#9AA8BC", "ブルーグレー", "Blue grey"]], ["v", ["#E0607E", "ローズ", "Rose"], ["#C79AA8", "モーブ", "Mauve"]]],
  autumn: [["l", ["#EBD3B0", "ベージュ", "Beige"], ["#5B3A29", "チョコレート", "Chocolate"]], ["l", ["#D9C27A", "ゴールドベージュ", "Golden beige"], ["#6B5A23", "オリーブ", "Olive"]], ["v", ["#E2681E", "パンプキン", "Pumpkin"], ["#A98C6E", "モカ", "Mocha"]], ["v", ["#1E8A6E", "ピーコックグリーン", "Peacock green"], ["#7A8A6A", "カーキグリーン", "Khaki green"]]],
  winter: [["l", ["#E6E8F5", "アイシーグレー", "Icy grey"], ["#1A1A3A", "ミッドナイト", "Midnight"]], ["l", ["#F4E1F0", "アイシーピンク", "Icy pink"], ["#4B1F4F", "ダークパープル", "Dark purple"]], ["v", ["#0047FF", "ロイヤルブルー", "Royal blue"], ["#5C6A8A", "スモーキーブルー", "Smoky blue"]], ["v", ["#E6005C", "フューシャ", "Fuchsia"], ["#9A5A72", "くすみベリー", "Dusty berry"]]]
};
const SUB_Q = [
  { ax: "l", qJ: "髪と目の色は、肌と比べてどうですか？", qE: "Compared with your skin, your hair and eyes are…", o: [["やわらかく、差が小さい", "Soft, low contrast", 0.8], ["濃くて、差がはっきり", "Dark, high contrast", -0.8], ["わからない", "Not sure", 0]] },
  { ax: "v", qJ: "ほめられるのは、どちらの服の時？", qE: "You get more compliments in…", o: [["あざやかで、はっきりした色", "Vivid, clear colors", 0.8], ["おだやかで、落ち着いた色", "Calm, muted colors", -0.8], ["わからない", "Not sure", 0]] }
];
const MAKE = {
  spring: { lip: [["コーラルピンク", "Coral pink", "#F27A6B"], ["オレンジベージュ", "Orange beige", "#E39A6E"], ["ピーチ", "Peach", "#F6A58A"], ["ウォームレッド", "Warm red", "#E0483A"]], hair: [["明るいブラウン", "Light brown"], ["ハニーベージュ", "Honey beige"]], acc: ["ゴールド・ピンクゴールド", "Gold, rose gold"] },
  summer: { lip: [["ローズピンク", "Rose pink", "#D9668F"], ["ラベンダーピンク", "Lavender pink", "#C98BB9"], ["ベビーピンク", "Baby pink", "#EFA7C0"], ["ラズベリー", "Raspberry", "#B83C6A"]], hair: [["アッシュブラウン", "Ash brown"], ["ソフトブラック", "Soft black"]], acc: ["シルバー・プラチナ", "Silver, platinum"] },
  autumn: { lip: [["テラコッタ", "Terracotta", "#B5553A"], ["ブリックレッド", "Brick red", "#9C3B2E"], ["モカ", "Mocha", "#9A6A55"], ["キャメル", "Camel", "#C08A4E"]], hair: [["ダークブラウン", "Dark brown"], ["カッパーブラウン", "Copper brown"]], acc: ["ゴールド・ブロンズ", "Gold, bronze"] },
  winter: { lip: [["ボルドー", "Bordeaux", "#7A1F3D"], ["真っ赤", "True red", "#C8102E"], ["フューシャピンク", "Fuchsia pink", "#E6007E"], ["ベリー", "Berry", "#9A2A5A"]], hair: [["黒", "Black"], ["ダークアッシュ", "Dark ash"]], acc: ["シルバー・プラチナ", "Silver, platinum"] }
};
function subPalette(season, sub) {
  return SEASONS[season].pal.concat(SUB_DRAPES[season].map(d => d[1][0]), SUB_DRAPES[season].map(d => d[2][0])).map(h => {
    const c = hsl(h); let l = c.l, s = c.s;
    if (sub === "light") l = Math.min(0.9, l + 0.12); if (sub === "deep") l = Math.max(0.12, l - 0.16);
    if (sub === "bright") s = Math.min(1, s + 0.18); if (sub === "soft") { s = Math.max(0, s - 0.22); l = l * 0.92 + 0.04; }
    return hslHex(c.h, s, l);
  }).filter((h, k, arr) => arr.indexOf(h) === k).slice(0, 12);
}
function hslHex(h, s, l) { const f = n => { const k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0"); }; return `#${f(0)}${f(8)}${f(4)}`; }
const subName = (season, sub, J = ja()) => J ? `${SEASONS[season].ja}・${SUBS[sub].ja}` : `${SUBS[sub].en} ${SEASONS[season].en.split(" ")[1]}`;
// 16タイプの追加テスト（布4回 または 質問2つ）
let px = null;
function plusStart() { if (!st.pc) return; px = { step: 0, l: 0, v: 0, img: null }; renderPlus(true); }
function plusChoose(v) {
  const D = SUB_DRAPES[st.pc], useD = !!px.img, list = useD ? D : SUB_Q, it = list[px.step];
  const ax = useD ? it[0] : it.ax; if (ax === "l") px.l += v; else px.v += v; px.step++;
  if (px.step >= list.length) {
    const sub = Math.abs(px.l) < 0.5 && Math.abs(px.v) < 0.5 ? SUB_DEF[st.pc] : Math.abs(px.l) >= Math.abs(px.v) ? (px.l > 0 ? "light" : "deep") : (px.v > 0 ? "bright" : "soft");
    st.pc16 = { season: st.pc, sub, at: dayStr() }; save(); px = null;
  }
  renderPlus(true);
}
async function plusPhoto(file) { if (!file) return; try { const im = await shrink(file); px = { step: 0, l: 0, v: 0, img: im.data }; renderPlus(true); } catch (e) { status(t("err")); } }
function plusClothes(season) {
  const S = SEASONS[season], its = st.items.filter(i => !i.busy), out = { good: [], mid: [], away: [] };
  for (const i of its) { const c = near(col(i.color)).ja, face = ["top", "outer", "onepiece", "acc"].includes(i.cat);
    if (S.good.includes(c)) out.good.push(i); else if (S.hard.includes(c) && face) out.away.push(i); else out.mid.push(i); }
  return out;
}
function plusShopping(season) {
  const S = SEASONS[season], J = ja(), have = new Set(st.items.filter(i => !i.busy && S.good.includes(near(col(i.color)).ja)).map(i => i.kind));
  const kinds = ["shirt", "sweater", "tshirt", "cardigan", "scarf", "jacket", "dress", "bag"].filter(k => KINDS[k] && !have.has(k) && !(prof().wear === "m" && k === "dress"));
  return kinds.slice(0, 5).map((k, n) => { const cn = S.good[n % S.good.length], p = PAL.find(x => x[0] === cn); return { name: J ? `${cn}の${KINDS[k][1]}` : `${p ? p[1] : cn} ${KINDS[k][2].toLowerCase()}`, q: J ? `${cn} ${KINDS[k][1]}` : `${p ? p[1] : cn} ${KINDS[k][2]}`, color: p ? p[2] : "#999" }; });
}
function renderPlus(anim) {
  const box = $("plusout"); if (!box) return;
  const J = ja(); box.hidden = !st.pc; if (!st.pc) return;
  box.className = "pccard plcard glass" + (anim ? " pop" : "");
  if (FREE_PERIOD || st.early) markEarly();
  const freeTag = st.plus ? "" : `<div class="freetag"><b>${t("frFree")}</b><span>${t("frFreeP").replace("{p}", PLUS_PRICE)}</span></div>`;
  // 1. まだ買っていない：中身の紹介と、見本
  if (!isPlus()) {
    const S = SEASONS[st.pc];
    box.innerHTML = `<div class="plushead"><span class="pill ai">${t("plTag")}</span><b class="price">${PLUS_PRICE}<small>${t("plOnce")}</small></b></div>
    <h3>${t("plT")}</h3><p class="why">${t("plP").replace("{s}", J ? S.ja : S.en)}</p>
    <div class="plteaser"><div class="blur"><b>${J ? S.ja + "・？？？" : "??? " + S.en.split(" ")[1]}</b><span class="pcpal">${subPalette(st.pc, SUB_DEF[st.pc]).slice(0, 8).map(c => `<i style="background:${c}"></i>`).join("")}</span></div><span class="lock">${t("plLock")}</span></div>
    <ul class="plist">${["pl1", "pl2", "pl3", "pl4", "pl5"].map(k => `<li>${t(k)}</li>`).join("")}</ul>
    <p class="pcnote">${t("plCompare")}</p>
    <div class="row"><button class="btn go" type="button" data-pl="buy">${BUY_URL ? t("plBuy").replace("{p}", PLUS_PRICE) : t("plSoon")}</button><button class="btn" type="button" data-pl="code">${t("plHave")}</button></div>
    <div class="plcode" id="plcode" hidden><input type="text" id="plin" placeholder="CA-XXXXX-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="${t("plCodeA")}"><button class="btn go" type="button" data-pl="redeem">${t("plOpen")}</button></div>
    <p class="pcnote">${t("plNote")} <a href="privacy.html">${t("privacy")}</a></p>`;
    return;
  }
  // 2. 買った：16タイプのテスト中
  if (px) {
    const useD = !!px.img, list = useD ? SUB_DRAPES[st.pc] : SUB_Q, it = list[px.step];
    const dots = `<div class="pcdots">${list.map((_, k) => `<i class="${k < px.step ? "on" : k === px.step ? "now" : ""}"></i>`).join("")}</div>`;
    if (useD) {
      const side = (c, v, tag) => `<button type="button" class="drape" data-plv="${v}" style="--dc:${c[0]}"><span class="face"><img src="${px.img}" alt=""></span><span class="cape"></span><b>${tag}　${J ? c[1] : c[2]}</b></button>`;
      box.innerHTML = `${dots}<span class="pill ai">${t("plStep")} ${px.step + 1} / ${list.length}</span><h3>${t("plQ")}</h3><div class="drapes">${side(it[1], 1, "A")}${side(it[2], -1, "B")}</div><div class="row"><button class="btn sm" type="button" data-plv="0">${J ? "わからない" : "Can't tell"}</button><button class="btn sm" type="button" data-pl="quit">${J ? "やめる" : "Quit"}</button></div>`;
    } else {
      box.innerHTML = `${dots}<span class="pill ai">${t("plStep")} ${px.step + 1} / ${list.length}</span><h3>${J ? it.qJ : it.qE}</h3><div class="pcopts">${it.o.map(o => `<button type="button" class="btn" data-plv="${o[2]}">${J ? o[0] : o[1]}</button>`).join("")}</div><div class="row"><button class="btn sm" type="button" data-pl="quit">${J ? "やめる" : "Quit"}</button></div>`;
    }
    return;
  }
  // 3. 買った・まだ16タイプを出していない
  if (!st.pc16 || st.pc16.season !== st.pc) {
    box.innerHTML = `<span class="pill ai">${t("plMine")}</span>${freeTag}<h3>${t("plStartT")}</h3><p class="why">${t("plStartP")}</p>
    <ul class="plist">${["pl1", "pl2", "pl3", "pl4", "pl5"].map(k => `<li>${t(k)}</li>`).join("")}</ul>
    <div class="row"><button class="btn go" type="button" data-pl="selfie">${t("plSelfie")}</button><button class="btn" type="button" data-pl="photo">${J ? "写真を選ぶ" : "Choose a photo"}</button><button class="btn" type="button" data-pl="quiz">${J ? "質問だけでやる" : "Questions only"}</button></div>`;
    return;
  }
  // 4. 結果：16タイプ・メイク・髪・アクセ・手持ち服の仕分け・次に買う服
  const s = st.pc16.season, sub = st.pc16.sub, S = SEASONS[s], M = MAKE[s], pal = subPalette(s, sub), cl = plusClothes(s), shop = plusShopping(s), all2 = cl.good.length + cl.mid.length + cl.away.length;
  const cards = l => l.length ? `<div class="chlook">${l.slice(0, 8).map(i => `<div class="it"><div class="ph${phc(i)}">${art(i)}</div><span>${esc(nm(i))}</span></div>`).join("")}</div>` : `<p class="pcnote">${t("plNone")}</p>`;
  const lips = sub === "light" ? M.lip.slice(1, 4) : sub === "deep" ? [M.lip[3], M.lip[0], M.lip[1]] : M.lip.slice(0, 3);
  const q = x => encodeURIComponent(x);
  box.innerHTML = `<span class="pill ai">${t("plResult")}</span>${freeTag}<h2 class="pcname">${subName(s, sub)}</h2><p class="pcsub">${J ? S.subJ : S.subE} · ${J ? SUBS[sub].ja : SUBS[sub].en}</p>
  <div class="pcpal p12">${pal.map(c => `<i style="background:${c}" title="${c}"></i>`).join("")}</div>
  <p class="why">${J ? SUBS[sub].dJ : SUBS[sub].dE}</p>
  <div class="plgrid"><div><small class="lbl">${t("plLip")}</small>${lips.map(l => `<span class="sw2"><i style="background:${l[2]}"></i>${J ? l[0] : l[1]}</span>`).join("")}</div><div><small class="lbl">${t("plHair")}</small>${M.hair.map(h => `<span class="sw2">${J ? h[0] : h[1]}</span>`).join("")}<small class="lbl">${t("plAcc")}</small><span class="sw2">${J ? M.acc[0] : M.acc[1]}</span></div></div>
  <div class="plsort"><b>${t("plSortT")}</b><div class="plbar"><i class="g" style="flex:${cl.good.length || 0.0001}"></i><i class="m" style="flex:${cl.mid.length || 0.0001}"></i><i class="a" style="flex:${cl.away.length || 0.0001}"></i></div>
  <p class="pcnote">${t("plSortP").replace("{g}", cl.good.length).replace("{m}", cl.mid.length).replace("{a}", cl.away.length).replace("{p}", all2 ? Math.round(cl.good.length / all2 * 100) : 0)}</p>
  <small class="lbl">${t("plGood")}</small>${cards(cl.good)}${cl.away.length ? `<small class="lbl">${t("plAway")}</small>${cards(cl.away)}` : ""}</div>
  <div class="plshop"><b>${t("plShopT")}</b><p class="pcnote">${t("plShopP")}</p>${shop.map(x => `<div class="shopit"><i style="background:${x.color}"></i><span>${esc(x.name)}</span><a href="https://www.amazon.${J ? "co.jp" : "com"}/s?k=${q(x.q)}" target="_blank" rel="noopener">Amazon</a>${J ? `<a href="https://search.rakuten.co.jp/search/mall/${q(x.q)}/" target="_blank" rel="noopener">${J ? "楽天" : "Rakuten"}</a>` : ""}</div>`).join("")}</div>
  <p class="pcnote">${t("plSelf")}</p>
  <div class="row sharerow"><button class="btn go" type="button" data-share="pc16">${t("saveImg")}</button><button class="btn" type="button" data-pl="redo">${J ? "もう一度" : "Retake"}</button></div>`;
}

/* ---------- シェア画像（1080×1920） ---------- */
const loadImg = src => new Promise((res, rej) => { const im = new Image(); if (/^https?:/.test(src)) im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = rej; im.src = src; });
const svgSrc = i => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgArt(i));
const srcOf = i => i.img || svgSrc(i);
const loadItem = async i => { try { return await loadImg(srcOf(i)); } catch (e) { return loadImg(svgSrc(i)); } };
function rr(x, X, Y, W, H, R) { x.beginPath(); x.moveTo(X + R, Y); x.arcTo(X + W, Y, X + W, Y + H, R); x.arcTo(X + W, Y + H, X, Y + H, R); x.arcTo(X, Y + H, X, Y, R); x.arcTo(X, Y, X + W, Y, R); x.closePath(); }
function wrap(x, text, X, Y, maxW, lh) { const chars = [...text]; let line = "", y = Y; for (const ch of chars) { const test = line + ch; if (x.measureText(test).width > maxW && line && !"。、，．）」』!?！？ー".includes(ch)) { x.fillText(line, X, y); line = ch.trim() ? ch : ""; y += lh; } else line = test; } if (line) x.fillText(line, X, y); return y + lh; }
async function makeCard(kind) {
  await document.fonts?.ready;
  const W = 1080, H = 1920, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
  x.fillStyle = "#06070b"; x.fillRect(0, 0, W, H);
  [["#1e5cff", 160, 300, 700], ["#ff3fb4", 980, 260, 600], ["#27e8d0", 600, 1500, 650]].forEach(([cc, cx, cy, r]) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, cc + "66"); g.addColorStop(1, cc + "00"); x.fillStyle = g; x.fillRect(0, 0, W, H); });
  const holo = x.createLinearGradient(0, 0, W, 0); ["#7cf7ff", "#a99bff", "#ff7ad9", "#e4ff6b"].forEach((s, i) => holo.addColorStop(i / 3, s));
  x.fillStyle = holo; rr(x, 80, 96, 56, 56, 14); x.fill();
  x.fillStyle = "#fff"; x.font = "700 44px Unbounded, sans-serif"; x.textBaseline = "middle"; x.fillText("CLOSET.AI", 156, 126);
  x.textBaseline = "alphabetic";
  const F = (w, s) => `${w} ${s}px Unbounded, "Zen Kaku Gothic New", sans-serif`, B = s => `${s}px Inter, "Zen Kaku Gothic New", sans-serif`;
  if (kind === "look") {
    const L = st.look || { ids: DEF_LOOK, sample: true, occ: 0, tp: 16 }, its = lookItems(L);
    const show = L.sample ? sampleTx[st.lang] : L;
    x.fillStyle = "#9aa1bb"; x.font = B(36); x.fillText(`${t("occs")[L.occ ?? 0]} ・ ${deg(L.tp)}${L.wx ? " ・ " + t("wx")[wxType(L.wx.code)] : ""}`, 80, 270);
    if (L.rate) { x.save(); x.textAlign = "right"; let rx0 = W - 80; x.font = B(32); x.fillStyle = "#9aa1bb"; const u = t("rPts"); x.fillText(u, rx0, 285); rx0 -= x.measureText(u).width + 8; x.font = F(700, 64); x.fillStyle = holo; x.fillText(String(L.rate.total), rx0, 285); rx0 -= x.measureText(String(L.rate.total)).width + 14; x.font = B(32); x.fillStyle = "#9aa1bb"; x.fillText(t("rTotal"), rx0, 285); x.restore(); }
    x.fillStyle = "#fff"; x.font = F(700, 76); let y = wrap(x, show.title, 80, 370, W - 160, 92);
    const n = Math.min(its.length, 6), cols = n <= 4 ? 2 : 3, gap = 30, cw = (W - 160 - gap * (cols - 1)) / cols;
    y += 20;
    for (let k = 0; k < n; k++) {
      const cx = 80 + (k % cols) * (cw + gap), cy = y + Math.floor(k / cols) * (cw + 90);
      x.save(); x.translate(cx + cw / 2, cy + cw / 2); x.rotate(((k % 2 ? 1 : -1) * 2) * Math.PI / 180); x.translate(-cw / 2, -cw / 2);
      x.fillStyle = "#20243a"; rr(x, 0, 0, cw, cw + 64, 26); x.fill(); x.strokeStyle = "#ffffff30"; x.lineWidth = 2; x.stroke();
      x.save(); rr(x, 12, 12, cw - 24, cw - 24, 18); x.clip(); x.fillStyle = "#12141f"; x.fillRect(12, 12, cw - 24, cw - 24);
      try { const im = await loadItem(its[k]); const s = its[k].img && !/^data:image\/svg/.test(im.src) ? Math.max((cw - 24) / im.width, (cw - 24) / im.height) : (cw - 24) * 0.82 / Math.max(im.width || 100, im.height || 100); const iw = (im.width || 100) * s, ih = (im.height || 100) * s; x.drawImage(im, 12 + (cw - 24 - iw) / 2, 12 + (cw - 24 - ih) / 2, iw, ih); } catch (e) {}
      x.restore(); x.fillStyle = "#e8ebff"; x.font = B(30); let lab = nm(its[k]); while (lab.length > 1 && x.measureText(lab).width > cw - 36) lab = lab.slice(0, -2) + "…"; x.fillText(lab, 18, cw + 38); x.restore();
    }
    y += Math.ceil(n / cols) * (cw + 90) + 10;
    x.fillStyle = "#d5d9ee"; x.font = B(34); y = wrap(x, show.why, 80, y + 20, W - 160, 50);
  } else if (kind === "pc") {
    const S = SEASONS[st.pc]; if (!S) throw new Error("none");
    x.fillStyle = "#9aa1bb"; x.font = B(40); x.fillText(ja() ? "わたしのパーソナルカラー" : "My personal color", 80, 300);
    const g = x.createLinearGradient(80, 0, W - 80, 0); S.pal.slice(0, 4).forEach((cc, k) => g.addColorStop(k / 3, cc));
    x.fillStyle = S.pal[0] === "#111111" ? holo : g; x.font = F(700, 132); let y = wrap(x, ja() ? S.ja : S.en, 80, 470, W - 160, 150);
    x.fillStyle = "#fff"; x.font = B(44); y = wrap(x, ja() ? S.subJ : S.subE, 80, y + 30, W - 160, 60);
    const cs = (W - 160 - 3 * 36) / 4; y += 70;
    S.pal.forEach((cc, k) => { const cx0 = 80 + (k % 4) * (cs + 36), cy0 = y + Math.floor(k / 4) * (cs + 36); x.fillStyle = cc; x.beginPath(); x.arc(cx0 + cs / 2, cy0 + cs / 2, cs / 2, 0, Math.PI * 2); x.fill(); x.strokeStyle = "#ffffff40"; x.lineWidth = 3; x.stroke(); });
    y += cs * 2 + 36 + 60;
    x.fillStyle = "#d5d9ee"; x.font = B(36); y = wrap(x, ja() ? S.dJ : S.dE, 80, y + 20, W - 160, 54);
    x.fillStyle = "#9aa1bb"; x.font = B(32); y = wrap(x, ja() ? S.tipJ : S.tipE, 80, y + 40, W - 160, 48);
  } else if (kind === "remix") {
    const r = rx && rx.result; if (!r) throw new Error("none");
    x.fillStyle = "#9aa1bb"; x.font = B(38); x.fillText(ja() ? "憧れコーデを、手持ちの服で再現" : "Rebuilt from my own closet", 80, 270);
    const PW = 440, PHh = 660, px = 80, py = 320;
    try { const im = await loadImg(rx.src); x.save(); rr(x, px, py, PW, PHh, 28); x.clip(); const sc = Math.max(PW / im.width, PHh / im.height); x.drawImage(im, px + (PW - im.width * sc) / 2, py + (PHh - im.height * sc) / 2, im.width * sc, im.height * sc); x.restore(); } catch (e) { x.fillStyle = "#20243a"; rr(x, px, py, PW, PHh, 28); x.fill(); }
    let yy = py; const S = 150;
    for (const o of r.out.slice(0, 4)) {
      if (!o.best) continue;
      x.save(); rr(x, 560, yy, S, S, 20); x.clip(); x.fillStyle = "#eceae6"; x.fillRect(560, yy, S, S);
      try { const im = await loadItem(o.best.i); if (/^data:image\/svg/.test(im.src)) x.drawImage(im, 560 + S * 0.09, yy + S * 0.09, S * 0.82, S * 0.82); else { const sc = Math.max(S / im.width, S / im.height); x.drawImage(im, 560 + (S - im.width * sc) / 2, yy + (S - im.height * sc) / 2, im.width * sc, im.height * sc); } } catch (e) {}
      x.restore();
      x.fillStyle = "#fff"; x.font = B(30); let lab = nm(o.best.i); while (lab.length > 1 && x.measureText(lab).width > 280) lab = lab.slice(0, -2) + "…"; x.fillText(lab, 730, yy + 64);
      x.fillStyle = holo; x.font = F(700, 42); x.fillText(Math.round(o.best.s * 100) + "%", 730, yy + 120); yy += 168;
    }
    x.fillStyle = "#9aa1bb"; x.font = B(36); x.fillText(t("rxScore"), 80, py + PHh + 90);
    x.fillStyle = holo; x.font = F(700, 190); x.fillText(r.score + "%", 72, py + PHh + 290);
    x.fillStyle = "#fff"; x.font = F(700, 50); wrap(x, rx.title, 80, py + PHh + 390, W - 160, 62);
  } else if (kind === "buy") {
    if (!buyC || !buyR) throw new Error("none"); const r = buyR, v = VERD[r.verdict];
    x.fillStyle = "#9aa1bb"; x.font = B(40); x.fillText(ja() ? "買う前に、AIに聞いてみた" : "Asked AI before buying", 80, 270);
    const S = 420; x.save(); rr(x, 80, 320, S, S, 32); x.clip(); x.fillStyle = "#eceae6"; x.fillRect(80, 320, S, S);
    try { const im = await loadImg(buyC.img || svgSrc(buyC)); if (buyC.img) { const sc = Math.max(S / im.width, S / im.height); x.drawImage(im, 80 + (S - im.width * sc) / 2, 320 + (S - im.height * sc) / 2, im.width * sc, im.height * sc); } else x.drawImage(im, 80 + S * 0.1, 320 + S * 0.1, S * 0.8, S * 0.8); } catch (e) {}
    x.restore();
    x.fillStyle = "#9aa1bb"; x.font = B(36); x.fillText(t("byScore"), 560, 380);
    x.fillStyle = holo; x.font = F(700, 200); x.fillText(String(r.score), 552, 580);
    x.fillStyle = v[0]; rr(x, 560, 630, 400, 92, 46); x.fill(); x.fillStyle = "#06070b"; x.font = F(700, 46); x.textAlign = "center"; x.fillText(t(v[1]), 760, 692); x.textAlign = "left";
    x.fillStyle = "#fff"; x.font = F(700, 64); let y = wrap(x, r.name, 80, 850, W - 160, 76);
    const stat = (lab, val, X) => { x.fillStyle = "#9aa1bb"; x.font = B(32); x.fillText(lab, X, y + 70); x.fillStyle = "#fff"; x.font = F(700, 84); x.fillText(val, X, y + 170); };
    stat(t("byMore"), "+" + r.more, 80); stat(t("byPartners"), String(r.partners.length), 420); stat(t("bySimilar"), String(r.similar.length), 760);
    y += 240; x.fillStyle = "#d5d9ee"; x.font = B(36); y = wrap(x, r.why, 80, y + 20, W - 160, 54);
    const L = r.looks[0]; if (L) { const its = L.c.slice().sort((p, q) => ORDER[p.cat] - ORDER[q.cat]).slice(0, 5), s2 = 168; let xx = 80; y += 50;
      for (const i of its) { x.save(); rr(x, xx, y, s2, s2, 22); x.clip(); x.fillStyle = i === buyC ? "#2a2440" : "#eceae6"; x.fillRect(xx, y, s2, s2); try { const im = i === buyC ? await loadImg(buyC.img || svgSrc(buyC)) : await loadItem(i); if (/^data:image\/svg/.test(im.src)) x.drawImage(im, xx + s2 * 0.1, y + s2 * 0.1, s2 * 0.8, s2 * 0.8); else { const sc = Math.max(s2 / im.width, s2 / im.height); x.drawImage(im, xx + (s2 - im.width * sc) / 2, y + (s2 - im.height * sc) / 2, im.width * sc, im.height * sc); } } catch (e) {} x.restore(); if (i === buyC) { x.strokeStyle = holo; x.lineWidth = 6; rr(x, xx, y, s2, s2, 22); x.stroke(); } xx += s2 + 14; } }
  } else {
    const r = diagnose(); if (!r) throw new Error("none"); const ty = TYPES[r.type];
    x.fillStyle = "#9aa1bb"; x.font = B(40); x.fillText(ja() ? "わたしのクローゼット診断" : "My closet type", 80, 300);
    x.fillStyle = holo; x.font = F(700, 96); let y = wrap(x, ja() ? ty[0] : ty[1], 80, 430, W - 160, 112);
    x.fillStyle = "#d5d9ee"; x.font = B(38); y = wrap(x, ja() ? ty[2] : ty[3], 80, y + 20, W - 160, 56);
    x.fillStyle = "#9aa1bb"; x.font = B(34); x.fillText(t("dxCombos"), 80, y + 70);
    x.fillStyle = "#fff"; x.font = F(700, 160); x.fillText(r.combos.toLocaleString(), 80, y + 240);
    const w = x.measureText(r.combos.toLocaleString()).width; x.font = F(700, 54); x.fillText(t("dxWays"), 100 + w, y + 240);
    y += 320; let bx = 80; const tot = r.n;
    ["m", "n", "e", "c"].forEach(k => { if (!r.fam[k]) return; const ww = (W - 160) * r.fam[k] / tot; x.fillStyle = FAM_COL[k]; rr(x, bx, y, Math.max(ww - 6, 8), 34, 17); x.fill(); bx += ww; });
    y += 110;
    if (r.star) { x.fillStyle = "#9aa1bb"; x.font = B(34); x.fillText(t("dxStar"), 80, y); try { const im = await loadItem(r.star); x.save(); rr(x, 80, y + 30, 240, 240, 26); x.clip(); x.fillStyle = "#20243a"; x.fillRect(80, y + 30, 240, 240); const s = r.star.img && !/^data:image\/svg/.test(im.src) ? Math.max(240 / im.width, 240 / im.height) : 200 / 100; x.drawImage(im, 80 + (240 - im.width * s) / 2, y + 30 + (240 - im.height * s) / 2, im.width * s, im.height * s); x.restore(); } catch (e) {} x.fillStyle = "#fff"; x.font = B(44); wrap(x, nm(r.star), 360, y + 160, W - 440, 58); }
  }
  x.fillStyle = "#9aa1bb"; x.font = B(32); x.fillText(location.host || "closet.ai", 80, H - 90);
  x.fillStyle = holo; x.fillRect(80, H - 150, W - 160, 4);
  return new Promise(res => c.toBlob(res, "image/png"));
}
function shareText(what) {
  const J = ja();
  let text;
  if (what === "look") { const L = st.look, show = L && !L.sample ? L : sampleTx[st.lang]; text = J ? `今日のコーデは「${show?.title}」。手持ちの服からAIが組んでくれた #CLOSETAI` : `Today's look: "${show?.title}", built by AI from my own closet #CLOSETAI`; }
  else if (what === "pc") { const S = SEASONS[st.pc]; text = J ? `わたしのパーソナルカラーは「${S?.ja}」でした。手持ちの服で似合うものもわかる #CLOSETAI #パーソナルカラー診断` : `My personal color is ${S?.en}. It even shows which of my clothes suit me #CLOSETAI`; }
  else if (what === "remix") { const r = rx?.result; text = J ? `憧れコーデ「${rx?.title}」を手持ちの服で再現したら、再現度${r?.score}%でした #CLOSETAI` : `Rebuilt "${rx?.title}" from my own closet: ${r?.score}% match #CLOSETAI`; }
  else if (what === "buy") { text = J ? `買う前にAIに聞いてみたら「${buyR ? t(VERD[buyR.verdict][1]) : ""}」（買い度${buyR?.score}）。手持ちの服とのコーデが${buyR?.more}通り増えるらしい #CLOSETAI` : `Asked AI before buying: "${buyR ? t(VERD[buyR.verdict][1]) : ""}" (buy score ${buyR?.score}), +${buyR?.more} outfits with my closet #CLOSETAI`; }
  else if (what === "pc16") { const P = st.pc16; text = J ? `16タイプのパーソナルカラーは「${P ? subName(P.season, P.sub, true) : ""}」でした。手持ちの服の仕分けや、似合うリップまでわかる。今だけ無料 #CLOSETAI #パーソナルカラー診断` : `My 16-type personal color: ${P ? subName(P.season, P.sub, false) : ""}. It even sorted my closet #CLOSETAI`; }
  else if (what === "wrap") { const r = diagnose(); text = J ? `わたしのクローゼットをまとめてみた。${st.items.filter(i => !i.busy).length}着で${r?.combos}通りのコーデが組めるらしい #CLOSETAI` : `My closet, wrapped: ${st.items.filter(i => !i.busy).length} pieces, ${r?.combos} outfits #CLOSETAI`; }
  else { const r = diagnose(), ty = r && TYPES[r.type]; text = J ? `わたしのクローゼットは「${ty?.[0]}」タイプ。手持ちの服で${r?.combos}通りのコーデが組めるらしい #CLOSETAI` : `My closet type is "${ty?.[1]}" — ${r?.combos} outfits from what I already own #CLOSETAI`; }
  return text;
}

/* ---------- シェア画像 2：SNSで映える新デザイン（ストーリー9:16／投稿4:5 × 3テーマ） ---------- */
// ストーリーは上250px・下340pxにSNSのボタンが重なるので、大事な文字はその内側に置く
const THEMES = {
  night: { bg: "#07080d", ink: "#ffffff", sub: "#a3a9c2", line: "#ffffff26", frame: "#ffffff", fink: "#14161f", stamp: null },
  paper: { bg: "#f3efe7", ink: "#141414", sub: "#6e685f", line: "#14141422", frame: "#ffffff", fink: "#141414", stamp: "#e8432e" },
  color: { bg: null, ink: null, sub: null, line: null, frame: "#ffffff", fink: "#141414", stamp: null }
};
const lum = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const FD = (w, s) => `${w} ${s}px Unbounded, "Zen Kaku Gothic New", sans-serif`, FB = (w, s) => `${w} ${s}px Inter, "Zen Kaku Gothic New", sans-serif`;
function seedRand(s) { let x = s || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; }
function cardColors(kind) {
  if (kind === "pc" && st.pc && SEASONS[st.pc]) return SEASONS[st.pc].pal.slice(0, 4);
  if (kind === "pc16" && st.pc16) return subPalette(st.pc16.season, st.pc16.sub).slice(0, 4);
  const L = st.look || { ids: DEF_LOOK }, its = (kind === "look" ? lookItems(L) : st.items.filter(i => !i.busy)).map(i => col(i.color));
  const vivid = its.filter(h => hsl(h).s > 0.25 && hsl(h).l > 0.2 && hsl(h).l < 0.8);
  return (vivid.length ? vivid : its.length ? its : ["#a99bff", "#7cf7ff"]).slice(0, 3);
}
function paintBg(x, W, H, th, kind) {
  const T = { ...THEMES[th] };
  if (th === "color") {
    const cs = cardColors(kind), g = x.createLinearGradient(0, 0, W * 0.4, H);
    cs.forEach((c, k) => g.addColorStop(cs.length === 1 ? 0 : k / (cs.length - 1), c)); if (cs.length === 1) g.addColorStop(1, cs[0]);
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const avg = cs.reduce((s, c) => s + lum(c), 0) / cs.length, dark = avg < 0.32;
    x.fillStyle = dark ? "#00000033" : "#ffffff40"; x.fillRect(0, 0, W, H);
    Object.assign(T, { ink: dark ? "#ffffff" : "#141414", sub: dark ? "#ffffffcc" : "#141414b3", line: dark ? "#ffffff33" : "#14141426" });
  } else {
    x.fillStyle = T.bg; x.fillRect(0, 0, W, H);
    if (th === "night") [["#1e5cff", 0.15, 0.16, 0.65], ["#ff3fb4", 0.92, 0.12, 0.55], ["#27e8d0", 0.55, 0.82, 0.6]].forEach(([cc, cx, cy, r]) => { const g = x.createRadialGradient(cx * W, cy * H, 0, cx * W, cy * H, r * W); g.addColorStop(0, cc + "55"); g.addColorStop(1, cc + "00"); x.fillStyle = g; x.fillRect(0, 0, W, H); });
  }
  // 紙のような細かいざらつき
  const R = seedRand(7); x.save(); x.globalAlpha = th === "night" ? 0.05 : 0.07;
  for (let k = 0; k < 2600; k++) { x.fillStyle = R() > 0.5 ? "#000" : "#fff"; x.fillRect(R() * W, R() * H, 2, 2); }
  x.restore();
  return T;
}
function holoGrad(x, x0, x1) { const g = x.createLinearGradient(x0, 0, x1, 0); ["#7cf7ff", "#a99bff", "#ff7ad9", "#e4ff6b"].forEach((s, i) => g.addColorStop(i / 3, s)); return g; }
function chrome(x, W, H, T, th, story, tagline) {
  const top = story ? 150 : 70;
  x.fillStyle = holoGrad(x, 80, 132); rr(x, 80, top - 26, 52, 52, 13); x.fill();
  x.fillStyle = T.ink; x.font = FD(700, 34); x.textBaseline = "middle"; x.fillText("CLOSET.AI", 148, top); x.textBaseline = "alphabetic";
  const d = new Date(), J = ja();
  x.textAlign = "right"; x.fillStyle = T.sub; x.font = FB(600, 28); x.fillText(`${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`, W - 80, top + 10); x.textAlign = "left";
  if (story) { x.save(); x.globalAlpha = th === "paper" ? 0.08 : 0.12; x.fillStyle = T.ink; x.font = FD(800, 200); const ww = x.measureText("CLOSET.AI").width, fs = Math.floor(200 * (W - 60) / ww); x.font = FD(800, fs); x.textAlign = "center"; x.fillText("CLOSET.AI", W / 2, H - 90); x.restore(); x.textAlign = "left"; }
  const by = story ? H - 340 - 10 : H - 70;
  x.strokeStyle = T.line; x.lineWidth = 2; x.beginPath(); x.moveTo(80, by - 64); x.lineTo(W - 80, by - 64); x.stroke();
  x.fillStyle = T.ink; x.font = FB(700, 30); x.fillText(tagline, 80, by - 18);
  x.fillStyle = T.sub; x.font = FB(400, 26); x.fillText(location.host + location.pathname.replace(/index\.html$/, ""), 80, by + 20);
  x.textAlign = "right"; x.fillStyle = T.ink; x.font = FD(700, 30); x.fillText("#CLOSETAI", W - 80, by - 18); x.textAlign = "left";
  return { top: top + 80, bottom: by - 100 };
}
// ポラロイド風の写真フレーム（テープつき）
async function polaroid(x, item, cx, cy, w, rot, T, label) {
  const h = w + 74;
  x.save(); x.translate(cx, cy); x.rotate(rot * Math.PI / 180);
  x.shadowColor = "#0000004d"; x.shadowBlur = 30; x.shadowOffsetY = 14;
  x.fillStyle = T.frame; x.fillRect(-w / 2, -h / 2, w, h); x.shadowColor = "transparent";
  const p = 16, iw = w - p * 2;
  x.save(); x.beginPath(); x.rect(-w / 2 + p, -h / 2 + p, iw, iw); x.clip(); x.fillStyle = "#e9e6df"; x.fillRect(-w / 2 + p, -h / 2 + p, iw, iw);
  try { const im = await loadItem(item); const svg = /^data:image\/svg/.test(im.src) || !srcOf(item) || /svg/.test(srcOf(item));
    if (svg) { x.fillStyle = "#1b1e2c"; x.fillRect(-w / 2 + p, -h / 2 + p, iw, iw); const s = iw * 0.8 / Math.max(im.width || 100, im.height || 100); x.drawImage(im, -((im.width || 100) * s) / 2, -h / 2 + p + (iw - (im.height || 100) * s) / 2, (im.width || 100) * s, (im.height || 100) * s); }
    else { const s = Math.max(iw / im.width, iw / im.height); x.drawImage(im, -im.width * s / 2, -h / 2 + p + (iw - im.height * s) / 2, im.width * s, im.height * s); } } catch (e) {}
  x.restore();
  x.fillStyle = T.fink; x.font = FB(700, Math.round(w * 0.075)); let lab = label; while (lab.length > 1 && x.measureText(lab).width > iw) lab = lab.slice(0, -2) + "…";
  x.textAlign = "center"; x.fillText(lab, 0, h / 2 - 24); x.textAlign = "left";
  x.fillStyle = "#ffffffb3"; x.save(); x.translate(0, -h / 2); x.rotate(-3 * Math.PI / 180); x.fillRect(-w * 0.16, -16, w * 0.32, 34); x.restore();
  x.restore();
}
function stamp(x, cx, cy, big, small1, small2, T, th) {
  x.save(); x.translate(cx, cy); x.rotate(-12 * Math.PI / 180);
  const r = 108, col0 = th === "paper" ? T.stamp : th === "night" ? null : T.ink;
  x.lineWidth = 6; x.strokeStyle = col0 || holoGrad(x, -r, r); x.fillStyle = th === "night" ? "#07080dcc" : th === "paper" ? "#f3efe7e6" : "#ffffff26";
  x.beginPath(); x.arc(0, 0, r, 0, Math.PI * 2); x.fill(); x.stroke();
  x.setLineDash([6, 8]); x.lineWidth = 3; x.beginPath(); x.arc(0, 0, r - 16, 0, Math.PI * 2); x.stroke(); x.setLineDash([]);
  x.textAlign = "center"; x.fillStyle = col0 || holoGrad(x, -r, r);
  x.font = FB(700, 24); x.fillText(small1, 0, -42); x.font = FD(700, 82); x.fillText(big, 0, 34); x.font = FB(700, 24); x.fillText(small2, 0, 70);
  x.restore(); x.textAlign = "left";
}
function fitTitle(x, text, maxW, maxSize, minSize, lines) {
  if (lines > 1) { x.font = FD(700, maxSize); const w1 = x.measureText(text).width, s1 = Math.floor(maxSize * maxW / w1); if (s1 >= maxSize * 0.68) return Math.min(maxSize, s1); }
  let s = maxSize; for (; s > minSize; s -= 4) { x.font = FD(700, s); let n = 1, line = ""; for (const ch of [...text]) { const tst = line + ch; if (x.measureText(tst).width > maxW && line) { n++; line = ch; } else line = tst; } if (n <= lines) break; }
  return s;
}
async function drawLook(x, W, H, T, th, story) {
  const L = st.look || { ids: DEF_LOOK, sample: true, occ: 0, tp: 16 }, its = lookItems(L).slice(0, 6), show = L.sample ? sampleTx[st.lang] : L, J = ja();
  const box = chrome(x, W, H, T, th, story, J ? "手持ちの服から、AIが選んだ今日のコーデ" : "Today's look, picked by AI from my closet");
  let y = box.top + (story ? 40 : 10);
  const d = L.date ? new Date(L.date + "T12:00:00") : new Date(), dw = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"][d.getDay()];
  x.fillStyle = T.ink; x.font = FD(700, story ? 120 : 96); x.fillText(`${d.getMonth() + 1}.${d.getDate()}`, 76, y + (story ? 100 : 80));
  const dx0 = 76 + x.measureText(`${d.getMonth() + 1}.${d.getDate()}`).width + 20;
  x.font = FD(700, story ? 40 : 34); x.fillStyle = T.sub; x.fillText(dw, dx0, y + (story ? 96 : 76));
  y += story ? 150 : 118;
  const info = [st.loc && L.wx ? st.loc.name : null, L.wx ? t("wx")[wxType(L.wx.code)] : null, `${deg(L.tp)}`, t("occs")[L.occ ?? 0]].filter(Boolean).join("  ·  ");
  x.font = FB(600, 30); x.fillStyle = T.sub; x.fillText(info, 80, y);
  y += story ? 40 : 30;
  const ts = fitTitle(x, show.title, W - 160, story ? 92 : 76, 52, 2); x.font = FD(700, ts); x.fillStyle = T.ink; y = wrap(x, show.title, 80, y + ts, W - 160, ts * 1.12);
  // 服の写真を、体の順（上→下）に、左右交互に少しずらして並べる
  const whyH = story ? 110 : 0, area = { x: 80, y: y + 36, w: W - 160, h: box.bottom - y - 36 - whyH };
  const n = its.length, ord = its.slice().sort((a, b) => ORDER[a.cat] - ORDER[b.cat]), rows = n <= 1 ? 1 : Math.ceil(n / 2);
  const pw = Math.max(180, Math.min(area.w * (n <= 2 ? 0.5 : 0.47), (area.h - (rows - 1) * 20) / rows - 74));
  const ph = pw + 74, step = rows > 1 ? (area.h - ph) / (rows - 1) : 0, off = Math.max(0, Math.min(56, area.h - rows * ph - (rows - 1) * 20));
  const R = seedRand(n * 31 + (L.ids || []).join("").length);
  for (let k = 0; k < n; k++) {
    const row = Math.floor(k / 2), left = k % 2 === 0, last = k === n - 1 && n % 2 === 1;
    const cx = last ? area.x + area.w / 2 : area.x + (left ? pw / 2 + 10 : area.w - pw / 2 - 10) + (R() - 0.5) * 24;
    const cy = area.y + ph / 2 + row * step + (left || last ? 0 : off) + (R() - 0.5) * 6;
    await polaroid(x, ord[k], cx, cy, pw, (R() - 0.5) * 10, T, nm(ord[k]));
  }
  if (L.rate) stamp(x, W - 80 - 108, box.top + (story ? 40 : 10) + (story ? 70 : 52), String(L.rate.total), J ? "相性" : "MATCH", J ? "点" : "/100", T, th);
  if (story) { x.fillStyle = T.ink; x.font = FB(600, 30); const why = show.why || ""; wrap(x, why.length > 58 ? why.slice(0, 56) + "…" : why, 80, box.bottom - 50, W - 160, 44); }
}
async function drawPC(x, W, H, T, th, story) {
  const S = SEASONS[st.pc], J = ja(); if (!S) throw new Error("none");
  const box = chrome(x, W, H, T, th, story, J ? "自撮りで、似合う色を見つけた" : "Found my colors with one selfie");
  let y = box.top + (story ? 60 : 20);
  x.fillStyle = T.sub; x.font = FB(700, 34); x.fillText(J ? "わたしのパーソナルカラーは" : "My personal color is", 80, y + 30);
  const ts = fitTitle(x, J ? S.ja : S.en, W - 160, story ? 210 : 170, 90, 1); x.font = FD(700, ts);
  x.fillStyle = th === "color" ? T.ink : (th === "paper" ? S.pal[0] === "#111111" ? "#141414" : (() => { const g = x.createLinearGradient(80, 0, W - 80, 0); S.pal.slice(0, 4).forEach((c, k) => g.addColorStop(k / 3, c)); return g; })() : holoGrad(x, 80, W - 80));
  y += 40 + ts; x.fillText(J ? S.ja : S.en, 72, y);
  x.fillStyle = T.ink; x.font = FB(700, 40); y = wrap(x, J ? S.subJ : S.subE, 80, y + 70, W - 160, 54);
  // 色見本（ペンキの色見本カード風）
  const n = 8, gap = 14, cw = (W - 160 - gap * 3) / 4, ch = cw * 0.8; y += 40;
  for (let k = 0; k < n; k++) {
    const X = 80 + (k % 4) * (cw + gap), Y = y + Math.floor(k / 4) * (ch + gap);
    x.save(); x.shadowColor = "#00000033"; x.shadowBlur = 16; x.shadowOffsetY = 6; x.fillStyle = "#fff"; rr(x, X, Y, cw, ch, 14); x.fill(); x.restore();
    x.fillStyle = S.pal[k]; rr(x, X + 8, Y + 8, cw - 16, ch - 52, 9); x.fill();
    x.fillStyle = "#6e685f"; x.font = FB(600, 20); x.fillText(S.pal[k].toUpperCase(), X + 14, Y + ch - 18);
  }
  y += ch * 2 + gap + 60;
  const cl = pcClothes(st.pc).good.slice(0, 3);
  const pwc = Math.min(260, box.bottom - y - 30 - 74 - 20);
  if (cl.length && story && pwc > 150) {
    x.fillStyle = T.sub; x.font = FB(700, 30); x.fillText(J ? "クローゼットの中の、似合う服" : "From my closet, in my colors", 80, y); y += 30;
    const pw = pwc; for (let k = 0; k < cl.length; k++) await polaroid(x, cl[k], 80 + (W - 160) / 6 + k * (W - 160) / 3, y + (pw + 74) / 2 + 10, pw, [-4, 3, -2][k], T, nm(cl[k]));
    y += pw + 120;
  }
  else { x.fillStyle = T.sub; x.font = FB(400, 32); wrap(x, J ? S.tipJ : S.tipE, 80, Math.min(y, box.bottom - 40), W - 160, 46); }
}
async function drawDx(x, W, H, T, th, story) {
  const r = diagnose(), J = ja(); if (!r) throw new Error("none"); const ty = TYPES[r.type];
  const box = chrome(x, W, H, T, th, story, J ? "手持ちの服で、クローゼット診断" : "My closet, diagnosed");
  let y = box.top + (story ? 60 : 20);
  x.fillStyle = T.sub; x.font = FB(700, 34); x.fillText(J ? "わたしのクローゼットは" : "My closet type", 80, y + 30);
  const ts = fitTitle(x, J ? ty[0] : ty[1], W - 160, story ? 140 : 116, 70, 2); x.font = FD(700, ts); x.fillStyle = th === "night" ? holoGrad(x, 80, W - 80) : T.ink;
  y = wrap(x, J ? ty[0] : ty[1], 76, y + 50 + ts, W - 160, ts * 1.1);
  x.fillStyle = T.ink; x.font = FB(400, 36); y = wrap(x, J ? ty[2] : ty[3], 80, y + 50, W - 160, 52);
  y += 40; await bigStats(x, W, y, T, th, [[String(r.n), J ? "着の服" : "pieces"], [String(r.combos), J ? "通りのコーデ" : "outfits"]]);
  y += 230; colorStrip(x, 80, y, W - 160, 56, st.items.filter(i => !i.busy));
  if (r.star && story) { y += 120; const pw = Math.min(300, box.bottom - y - 74 - 10); if (pw > 160) { x.fillStyle = T.sub; x.font = FB(700, 30); x.fillText(J ? "いちばん活躍する服" : "Hardest-working piece", 80, y + 40); await polaroid(x, r.star, W - 80 - pw / 2 - 20, y + (pw + 74) / 2 - 10, pw, 4, T, nm(r.star)); } }
}
function bigStats(x, W, y, T, th, arr) {
  const cw = (W - 160 - 30) / arr.length;
  arr.forEach(([v, l], k) => { const X = 80 + k * (cw + 30); x.strokeStyle = T.line; x.lineWidth = 2; rr(x, X, y, cw, 190, 26); x.stroke();
    x.fillStyle = th === "night" ? holoGrad(x, X, X + cw) : T.ink; x.font = FD(700, v.length > 3 ? 84 : 104); x.fillText(v, X + 30, y + 118); x.fillStyle = T.sub; x.font = FB(700, 28); x.fillText(l, X + 32, y + 166); });
}
function colorStrip(x, X, Y, w, h, items) {
  const cs = items.map(i => col(i.color)).sort((a, b) => hsl(a).h - hsl(b).h); if (!cs.length) return;
  x.save(); rr(x, X, Y, w, h, h / 2); x.clip(); const sw = w / cs.length; cs.forEach((c, k) => { x.fillStyle = c; x.fillRect(X + k * sw, Y, sw + 1, h); }); x.restore();
  x.strokeStyle = "#ffffff55"; x.lineWidth = 2; rr(x, X, Y, w, h, h / 2); x.stroke();
}
// クローゼットのまとめ（年まとめ風）
async function drawWrap(x, W, H, T, th, story) {
  const J = ja(), its = st.items.filter(i => !i.busy), r = diagnose(), Wi = wearInfo(), p = prof();
  const box = chrome(x, W, H, T, th, story, J ? "わたしのクローゼット、まとめてみた" : "My closet, wrapped");
  let y = box.top + (story ? 50 : 10);
  x.fillStyle = T.sub; x.font = FB(700, 34); x.fillText(p.name ? (J ? `${p.name}の` : `${p.name}'s`) : (J ? "わたしの" : "MY"), 80, y + 30);
  x.font = FD(700, story ? 132 : 110); x.fillStyle = th === "night" ? holoGrad(x, 80, W - 80) : T.ink; x.fillText("CLOSET", 72, y + 40 + (story ? 120 : 100));
  x.font = FD(700, story ? 132 : 110); x.fillText(String(new Date().getFullYear()), 72, y + 40 + (story ? 250 : 210));
  y += story ? 330 : 270;
  await bigStats(x, W, y, T, th, [[String(its.length), J ? "着の服" : "pieces"], [String(r ? r.combos : 0), J ? "通りのコーデ" : "outfits"]]);
  y += 230; colorStrip(x, 80, y, W - 160, 60, its); y += 100;
  const top = its.filter(i => Wi.cnt[i.id]).sort((a, b) => Wi.cnt[b.id] - Wi.cnt[a.id])[0] || (r && r.star);
  const lines = [[J ? "タイプ" : "Type", r ? (J ? TYPES[r.type][0] : TYPES[r.type][1]) : "—"], [J ? "似合う色" : "Colors", st.pc && SEASONS[st.pc] ? (J ? SEASONS[st.pc].ja : SEASONS[st.pc].en) : (J ? "まだ診断していない" : "Not tested")], [J ? "着た記録" : "Days logged", (st.log || []).length ? `${(st.log || []).length}${J ? "日" : ""}` : (J ? "これから" : "Starting now")]];
  if (story && top) {
    const pw = 330; await polaroid(x, top, 80 + pw / 2, y + (pw + 74) / 2 + 10, pw, -4, T, nm(top));
    x.fillStyle = T.sub; x.font = FB(700, 28); x.fillText(Wi.cnt[top.id] ? (J ? `いちばん着た服・${Wi.cnt[top.id]}回` : `Most worn · ${Wi.cnt[top.id]}×`) : (J ? "いちばん活躍する服" : "MVP piece"), 80 + pw + 60, y + 50);
    let yy = y + 110; for (const [k, v] of lines) { x.fillStyle = T.sub; x.font = FB(600, 26); x.fillText(k, 80 + pw + 60, yy); x.fillStyle = T.ink; x.font = FB(700, 36); let vv = v; while (vv.length > 1 && x.measureText(vv).width > W - 80 - (80 + pw + 60)) vv = vv.slice(0, -2) + "…"; x.fillText(vv, 80 + pw + 60, yy + 46); yy += 110; }
  } else { let yy = y + 20; for (const [k, v] of lines) { x.fillStyle = T.sub; x.font = FB(600, 26); x.fillText(k, 80, yy); x.fillStyle = T.ink; x.font = FB(700, 36); x.fillText(v, 330, yy); yy += 60; } }
}
async function drawPC16(x, W, H, T, th, story) {
  const P = st.pc16, J = ja(); if (!P) throw new Error("none"); const S = SEASONS[P.season], M = MAKE[P.season], pal = subPalette(P.season, P.sub);
  const box = chrome(x, W, H, T, th, story, J ? "16タイプで、もっとくわしく似合う色を知った" : "My 16-type personal color");
  let y = box.top + (story ? 50 : 10);
  x.fillStyle = T.sub; x.font = FB(700, 34); x.fillText(J ? "わたしのパーソナルカラー（16タイプ）" : "My personal color (16 types)", 80, y + 30);
  const name = subName(P.season, P.sub), ts = fitTitle(x, name, W - 160, story ? 150 : 120, 70, 2); x.font = FD(700, ts);
  x.fillStyle = th === "color" ? T.ink : (() => { const g = x.createLinearGradient(80, 0, W - 80, 0); pal.slice(0, 4).forEach((c, k) => g.addColorStop(k / 3, c)); return th === "night" ? holoGrad(x, 80, W - 80) : g; })();
  y = wrap(x, name, 74, y + 50 + ts, W - 160, ts * 1.08);
  x.fillStyle = T.ink; x.font = FB(700, 38); y = wrap(x, J ? SUBS[P.sub].dJ : SUBS[P.sub].dE, 80, y + 50, W - 160, 52);
  const n = 12, cols = 6, gap = 12, cw = (W - 160 - gap * (cols - 1)) / cols; y += 36;
  pal.forEach((c, k) => { const X = 80 + (k % cols) * (cw + gap), Y = y + Math.floor(k / cols) * (cw + gap); x.save(); x.shadowColor = "#00000033"; x.shadowBlur = 10; x.fillStyle = c; rr(x, X, Y, cw, cw, 16); x.fill(); x.restore(); });
  y += cw * 2 + gap + 70;
  const lips = P.sub === "light" ? M.lip.slice(1, 4) : P.sub === "deep" ? [M.lip[3], M.lip[0], M.lip[1]] : M.lip.slice(0, 3);
  x.fillStyle = T.sub; x.font = FB(700, 30); x.fillText(J ? "似合うリップ" : "Lip colors", 80, y); y += 30;
  let xx = 80; for (const l of lips) { x.fillStyle = l[2]; x.beginPath(); x.arc(xx + 28, y + 30, 28, 0, Math.PI * 2); x.fill(); x.fillStyle = T.ink; x.font = FB(700, 30); const lab = J ? l[0] : l[1]; x.fillText(lab, xx + 70, y + 41); xx += 70 + x.measureText(lab).width + 40; }
  y += 110; x.fillStyle = T.sub; x.font = FB(700, 30); x.fillText((J ? "髪：" : "Hair: ") + M.hair.map(h => J ? h[0] : h[1]).join(J ? "・" : ", ") + (J ? "　アクセ：" : "   Metals: ") + (J ? M.acc[0] : M.acc[1]), 80, y);
}
async function makeCard2(kind, fmt = "story", th = "night") {
  await document.fonts?.ready;
  const W = 1080, H = fmt === "story" ? 1920 : 1350, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
  const T = paintBg(x, W, H, th, kind), story = fmt === "story";
  if (kind === "look") await drawLook(x, W, H, T, th, story); else if (kind === "pc") await drawPC(x, W, H, T, th, story); else if (kind === "pc16") await drawPC16(x, W, H, T, th, story);
  else if (kind === "wrap") await drawWrap(x, W, H, T, th, story); else await drawDx(x, W, H, T, th, story);
  return await new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error("blob")), "image/png"));
}

/* シェアのスタジオ：見た目を選んで、そのまま保存・シェア */
let studio = null;
async function openStudio(kind) {
  const J = ja(), fancy = ["look", "pc", "pc16", "dx", "wrap"].includes(kind);
  studio = { kind, fmt: st.shFmt || "story", th: st.shTh || "night", blob: null, n: (studio?.n || 0) + 1 };
  const w = sheet(`<span class="pill ai">${t("shTag")}</span><h2>${t("shT")}</h2>
  <div class="shprev" id="shprev"><div class="shload"><span class="typing"><i></i><i></i><i></i></span></div></div>
  ${fancy ? `<div class="shopt"><div class="seg" role="group" aria-label="${t("shFmt")}">${[["story", t("shStory")], ["post", t("shPost")]].map(([v, l]) => `<button type="button" data-shf="${v}" aria-pressed="${studio.fmt === v}">${l}</button>`).join("")}</div>
  <div class="seg" role="group" aria-label="${t("shTheme")}">${[["night", t("thNight")], ["paper", t("thPaper")], ["color", t("thColor")]].map(([v, l]) => `<button type="button" data-sht="${v}" aria-pressed="${studio.th === v}"><i class="sw ${v}"></i>${l}</button>`).join("")}</div></div>` : ""}
  <div class="row"><button class="btn go" type="button" id="shsave">${t("shSave")}</button></div>
  <div class="row shlinks"><button class="btn sm" type="button" data-sh="x">X</button><button class="btn sm" type="button" data-sh="th">Threads</button><button class="btn sm" type="button" data-sh="line">LINE</button><button class="btn sm" type="button" data-close>${t("close")}</button></div>
  <p class="gsmall">${t("shHint")}</p>`, "shsheet");
  w.querySelectorAll("[data-shf]").forEach(b => b.onclick = () => { studio.fmt = st.shFmt = b.dataset.shf; save(); w.querySelectorAll("[data-shf]").forEach(z => z.setAttribute("aria-pressed", z === b)); renderStudio(); });
  w.querySelectorAll("[data-sht]").forEach(b => b.onclick = () => { studio.th = st.shTh = b.dataset.sht; save(); w.querySelectorAll("[data-sht]").forEach(z => z.setAttribute("aria-pressed", z === b)); renderStudio(); });
  w.querySelectorAll("[data-sh]").forEach(b => b.onclick = () => share(kind, b.dataset.sh));
  $("shsave").onclick = studioSave;
  renderStudio();
}
async function renderStudio() {
  const s = studio, my = ++s.n, box = $("shprev"); if (!box) return;
  box.classList.add("busy"); s.blob = null;
  try {
    const fancy = ["look", "pc", "pc16", "dx", "wrap"].includes(s.kind);
    const blob = fancy ? await makeCard2(s.kind, s.fmt, s.th) : await makeCard(s.kind);
    if (my !== s.n) return; s.blob = blob;
    const url = URL.createObjectURL(blob); box.innerHTML = `<img src="${url}" alt="${t("shAlt")}">`; box.classList.remove("busy");
    box.dataset.fmt = fancy ? s.fmt : "story";
  } catch (e) { box.innerHTML = `<p class="gsmall">${t("madeFail")}</p>`; box.classList.remove("busy"); }
}
async function studioSave() {
  const s = studio; if (!s || !s.blob) return;
  const file = new File([s.blob], `closet-ai-${s.kind}-${s.fmt}.png`, { type: "image/png" }), text = shareText(s.kind);
  try { if (navigator.canShare && navigator.canShare({ files: [file] }) && (isIOS() || isAndroid())) { await navigator.share({ files: [file], text }); st.shared = (st.shared || 0) + 1; save(); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(s.blob); a.download = file.name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000); st.shared = (st.shared || 0) + 1; save(); status(t("made"));
}

async function share(what, how) {
  const url = location.origin + location.pathname, text = shareText(what);
  if (how === "x") return void window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank", "noopener");
  if (how === "th") return void window.open(`https://www.threads.net/intent/post?text=${encodeURIComponent(text + " " + url)}`, "_blank", "noopener");
  if (how === "line") return void window.open(`https://line.me/R/share?text=${encodeURIComponent(text + " " + url)}`, "_blank", "noopener");
  openStudio(what);
}

/* ---------- クローゼット ---------- */
function renderCloset() {
  const f = st.filter, q = (st.csearch || "").trim().toLowerCase(), W = wearInfo();
  let list = st.items.filter(i => (f === "all" || i.cat === f || (f === "mine" && !i.sample)) && (!q || nm(i).toLowerCase().includes(q) || t(i.cat).toLowerCase().includes(q) || near(col(i.color)).ja.includes(q) || near(col(i.color)).en.toLowerCase().includes(q)));
  const so = st.csort || "new";
  if (so === "worn") list = list.slice().sort((a, b) => (W.cnt[b.id] || 0) - (W.cnt[a.id] || 0));
  else if (so === "sleep") list = list.slice().sort((a, b) => (W.last[a.id] || "0") < (W.last[b.id] || "0") ? -1 : 1);
  else if (so === "color") list = list.slice().sort((a, b) => hsl(col(a.color)).h - hsl(col(b.color)).h);
  else if (so === "kind") list = list.slice().sort((a, b) => ORDER[a.cat] - ORDER[b.cat]);
  else list = list.slice().reverse();
  const own = st.items.filter(i => !i.sample).length;
  $("cnt").textContent = `${st.items.length} ${t("items")}`;
  $("flt").innerHTML = ["all", ...(own && st.items.some(i => i.sample) ? ["mine"] : []), ...(CATS.includes(f) ? [f] : [])].map(c => `<button type="button" class="chip" data-f="${c}" aria-pressed="${c === f}">${c === "mine" ? t("fMine") : t(c)}${CATS.includes(c) ? " ×" : ""}</button>`).join("");
  $("rack").innerHTML = `<label class="addtile bulktile" for="fbulk"><span class="bknew">NEW</span><svg viewBox="0 0 40 40" fill="none" stroke="url(#hg)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="32" height="28" rx="5"/><rect x="9" y="11" width="9" height="9" rx="2"/><rect x="22" y="11" width="9" height="9" rx="2"/><rect x="9" y="23" width="9" height="6" rx="2"/><rect x="22" y="23" width="9" height="6" rx="2"/></svg>${t("bkTile")}<small>${t("bkTileS")}</small></label><label class="addtile" for="file"><svg viewBox="0 0 40 40" fill="none" stroke="url(#hg)" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="10" width="30" height="22" rx="6"/><circle cx="20" cy="21" r="6"/><path d="M14 10l2-4h8l2 4"/></svg>${t("addPhoto")}<small>${t("addHint")}</small></label><label class="addtile" for="fcam"><svg viewBox="0 0 40 40" fill="none" stroke="url(#hg)" stroke-width="2.4" stroke-linecap="round"><circle cx="20" cy="20" r="13"/><circle cx="20" cy="20" r="5"/></svg>${t("camTile")}<small>${t("camHint")}</small></label><button type="button" class="addtile" id="addText"><svg viewBox="0 0 40 40" fill="none" stroke="url(#hg)" stroke-width="2.4" stroke-linecap="round"><path d="M20 9v22M9 20h22"/></svg>${t("addText")}</button>` +
    list.map(i => { const w = W.cnt[i.id] || 0, la = W.last[i.id]; return `<div class="tile${i.busy ? " busy" : ""}${i.sample ? " samp" : ""}${fresh.has(i.id) ? " fresh" : ""}${(st.lock || []).includes(i.id) ? " locked" : ""}">${i.busy ? "" : `<button type="button" class="tilebtn" data-item="${esc(i.id)}" aria-label="${esc(nm(i))}"></button>`}<div class="ph${phc(i)}">${art(i)}</div>${fresh.has(i.id) ? tagPop(i) : ""}${i.sample ? `<span class="sbadge">${t("itSample")}</span>` : ""}<div class="nm">${esc(i.busy ? t("tagging") : nm(i))}</div><div class="ct"><i style="background:${col(i.color)}"></i>${t(i.cat)}</div>${i.busy || i.sample ? "" : `<div class="wr">${w ? `${t("tWorn").replace("{n}", w)}${la ? ` · ${daysAgo(la) === 0 ? (ja() ? "今日" : "today") : daysAgo(la) + (ja() ? "日前" : "d ago")}` : ""}` : t("tNever")}</div>`}${i.busy ? "" : `<button class="x" type="button" data-del="${esc(i.id)}" aria-label="${t("del")}">×</button>`}</div>`; }).join("") +
    (q && !list.length ? `<p class="cempty">${t("cNone")}</p>` : "");
  $("clr").hidden = !st.items.some(i => i.sample);
  renderOverview();
  renderRiver();
}
async function loadAI() {
  if (clf) return clf; if (clfLoading) return clfLoading;
  clfLoading = (async () => {
    status(t("loading")); bar(0);
    const tf = await import(LIB); tf.env.allowLocalModels = false;
    const p = await tf.pipeline("zero-shot-image-classification", MODEL, { dtype: "q8", progress_callback: e => { if (e.status === "progress_total" && e.total) { bar(e.progress); status(`${t("loading")} ${Math.round(e.loaded / 1e6)} / ${Math.round(e.total / 1e6)} MB`); } } });
    bar(null); status(""); clf = p; return p;
  })();
  try { return await clfLoading; } catch (e) { clfLoading = null; bar(null); throw e; }
}
function dominant(img) {
  const S = 64, c = document.createElement("canvas"); c.width = c.height = S; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, S, S);
  const d = x.getImageData(0, 0, S, S).data, px = (i, j) => { const o = (j * S + i) * 4; return [d[o], d[o + 1], d[o + 2]]; };
  let br = [0, 0, 0], bn = 0; for (let i = 0; i < S; i++) for (const j of [0, 1, S - 2, S - 1]) for (const v of [px(i, j), px(j, i)]) { br[0] += v[0]; br[1] += v[1]; br[2] += v[2]; bn++; }
  br = br.map(v => v / bn);
  const buckets = new Map();
  for (let j = Math.floor(S * 0.15); j < S * 0.85; j++) for (let i = Math.floor(S * 0.15); i < S * 0.85; i++) { const p = px(i, j); if (Math.hypot(p[0] - br[0], p[1] - br[1], p[2] - br[2]) < 38) continue; const key = (p[0] >> 5) + "," + (p[1] >> 5) + "," + (p[2] >> 5); const b = buckets.get(key) || [0, 0, 0, 0]; b[0] += p[0]; b[1] += p[1]; b[2] += p[2]; b[3]++; buckets.set(key, b); }
  let best = null; for (const b of buckets.values()) if (!best || b[3] > best[3]) best = b;
  if (!best) return hex(...px(S >> 1, S >> 1));
  return hex(...best.slice(0, 3).map(v => Math.round(v / best[3])));
}
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try { const im = new Image(); im.src = url; await im.decode(); const k = Math.min(1, 420 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas"); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); return { data: c.toDataURL("image/jpeg", 0.82), color: dominant(c) }; }
  finally { URL.revokeObjectURL(url); }
}
function manual(img, color) { pendingImg = img || null; $("apv").hidden = !img; if (img) $("apv").src = img; if (color) $("acol").value = color; $("addf").hidden = false; $("an").focus(); }
const autoName = (kind, color) => { const c = near(col(color)), k = K(kind); return ja() ? `${c.ja}の${k.ja}` : `${cap(c.en)} ${k.en}`; };
async function addPhoto(file) {
  let sm; try { sm = await shrink(file); } catch (e) { status(t("aiFail")); return; }
  const item = { id: "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), cat: "top", kind: "tshirt", img: sm.data, color: sm.color, busy: true };
  st.items.unshift(item); st.filter = "all"; renderCloset();
  try {
    const c = await loadAI(), keys = Object.keys(KINDS), labels = [...keys.map(k => KINDS[k][5]), ...NOT];
    const out = await c(sm.data, labels, { hypothesis_template: "a product photo of {}" });
    const k = keys.find(k => KINDS[k][5] === out[0].label);
    if (!k) { st.items = st.items.filter(i => i !== item); status(t("notCloth")); }
    else { Object.assign(item, { kind: k, cat: KINDS[k][0], name: autoName(k, sm.color), busy: false }); status(""); fresh.add(item.id); setTimeout(() => fresh.delete(item.id), 5000); vib(15);
      if (ownCount() >= 10 && !st.cel10) { st.cel10 = dayStr(); setTimeout(() => { status(t("rv10")); const r = $("river"); if (r && !r.hidden) { r.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "center" }); setTimeout(() => confetti(r), 500); } }, 400); } }
  } catch (e) { console.warn(e); st.items = st.items.filter(i => i !== item); manual(sm.data, sm.color); status(t("aiFail")); }
  save(); renderCloset();
}

/* ---------- 憧れコーデ再現 ---------- */
const lab = h => { const lin = v => { v /= 255; return v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92; }; const [r, g, b] = rgb(h).map(lin); const f = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; const X = f((r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047), Y = f(r * 0.2126 + g * 0.7152 + b * 0.0722), Z = f((r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
const dE = (a, b) => { const A = lab(a), B = lab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
let rx = null;
function remixMatch(target) {
  const items = st.items.filter(i => !i.busy);
  const out = target.items.map(tg => {
    const tk = K(tg.kind); let best = null;
    for (const i of items) {
      const ik = kindOf(i); if (ik.cat !== tk.cat) continue;
      const cs = Math.max(0, 1 - dE(col(i.color), tg.color) / 55), ks = i.kind === tg.kind ? 1 : Math.max(0.3, 0.7 - Math.abs(ik.f - tk.f) * 0.1), ie = tg.emb && embCache.get(i.id);
      const es = ie ? Math.min(1, Math.max(0, (cosV(tg.emb, ie) - 0.55) / 0.33)) : null;
      const s = es == null ? cs * 0.62 + ks * 0.38 : es * 0.45 + cs * 0.35 + ks * 0.2; if (!best || s > best.s) best = { i, s };
    }
    return { tg, best };
  });
  return { out, score: Math.round(out.reduce((x, o) => x + (o.best ? o.best.s : 0), 0) / Math.max(1, out.length) * 100) };
}
function renderLooks() {
  $("looks").innerHTML = PH.LOOKS.map(L => `<button type="button" class="lookcard" data-look="${L.id}" aria-pressed="${!!rx && rx.id === L.id}"><img src="${PH.U(L.ph, 400, 600)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><span>${esc(ja() ? L.ja : L.en)}</span></button>`).join("");
  if (rx) { if (!rx.user) { const L = PH.LOOKS.find(x => x.id === rx.id); rx.title = ja() ? L.ja : L.en; } else rx.title = t("rxMine"); renderRx(false); }
}
function pickLook(id) {
  const L = PH.LOOKS.find(x => x.id === id);
  rx = { id, src: PH.U(L.ph, 700, 1050), title: ja() ? L.ja : L.en, credit: L.credit, user: false, items: L.items.map(it => ({ kind: it.kind, color: it.color, x: it.box[0] + it.box[2] * (KINDS[it.kind][0] === "outer" ? 0.16 : 0.5), y: it.box[1] + it.box[3] * (KINDS[it.kind][0] === "outer" ? 0.4 : 0.5) })) };
  renderLooks(); renderRx(true);
  $("rxwork").scrollIntoView({ behavior: "smooth", block: "start" });
}
async function rxUpload(file) {
  const url = URL.createObjectURL(file);
  try {
    const im = new Image(); im.src = url; await im.decode();
    const k = Math.min(1, 900 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
    c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    rx = { id: "user", src: c.toDataURL("image/jpeg", 0.85), canvas: c, title: t("rxMine"), user: true, items: [] };
    renderLooks(); renderRx(true); $("rxwork").scrollIntoView({ behavior: "smooth", block: "start" });
    rxAuto();
  } catch (e) { status(t("err")); } finally { URL.revokeObjectURL(url); }
}
function sampleAt(c, fx, fy) {
  const x = c.getContext("2d", { willReadFrequently: true }), R = Math.max(3, Math.round(c.width * 0.025));
  const cx = Math.round(fx * c.width), cy = Math.round(fy * c.height);
  const d = x.getImageData(Math.max(0, cx - R), Math.max(0, cy - R), R * 2, R * 2).data, arr = [];
  for (let i = 0; i < d.length; i += 4) arr.push([d[i], d[i + 1], d[i + 2]]);
  arr.sort((a, b) => (a[0] * 0.3 + a[1] * 0.59 + a[2] * 0.11) - (b[0] * 0.3 + b[1] * 0.59 + b[2] * 0.11));
  const m = arr.slice(Math.floor(arr.length * 0.25), Math.ceil(arr.length * 0.75));
  return hex(...[0, 1, 2].map(k => Math.round(m.reduce((s, p) => s + p[k], 0) / m.length)));
}
const guessKind = (fx, fy) => fy > 0.84 ? "sneakers" : fy > 0.48 ? "trousers" : Math.abs(fx - 0.5) < 0.09 ? "tshirt" : "jacket";
function renderRx(anim) {
  const w = $("rxwork"); if (!rx) { w.hidden = true; return; } w.hidden = false;
  const opts = sel => CATS.map(c => `<optgroup label="${t(c)}">${Object.keys(KINDS).filter(k => KINDS[k][0] === c).map(k => `<option value="${k}"${k === sel ? " selected" : ""}>${ja() ? KINDS[k][1] : KINDS[k][2]}</option>`).join("")}</optgroup>`).join("");
  const cr = rx.credit && PH.C[rx.credit];
  $("rxphoto").innerHTML = `<div class="pic" id="rxpic"><img src="${esc(rx.src)}" alt="" onerror="this.style.minHeight='320px';this.style.visibility='hidden'">${rx.items.map((it, n) => `<span class="dot" data-n="${n + 1}" style="left:${it.x}%;top:${it.y}%"></span>`).join("")}${rx.items.map((it, n) => it.box ? `<span class="lock${anim ? " anim" : ""}" style="left:${it.box.x * 100}%;top:${it.box.y * 100}%;width:${it.box.w * 100}%;height:${it.box.h * 100}%;--d:${(n * 0.35).toFixed(2)}s"><em>${n + 1} · ${esc(ja() ? near(it.color).ja + "の" + KINDS[it.kind][1] : near(it.color).en + " " + KINDS[it.kind][2])}</em></span>` : "").join("")}</div>` +
    (rx.user ? `<p class="status">${t("rxTap")}</p><div class="taplist">${rx.items.map((it, n) => `<div class="taprow"><b>${n + 1}</b><i style="background:${it.color}"></i><select data-k="${n}" aria-label="${t("kind")}">${opts(it.kind)}</select><button type="button" data-rm="${n}" aria-label="${t("del")}">×</button></div>`).join("")}</div>`
      : cr ? `<p class="credits">Photo: <a href="https://unsplash.com/@${cr[1]}?utm_source=closet_ai&utm_medium=referral" target="_blank" rel="noopener">${esc(cr[0])}</a> / <a href="https://unsplash.com/?utm_source=closet_ai&utm_medium=referral" target="_blank" rel="noopener">Unsplash</a></p>` : "");
  const res = $("rxres");
  if (rxScanning) { res.innerHTML = `<h3 class="rxtitle">${esc(rx.title)}</h3><p class="why rxwait">${t("rxScanLong")}</p>`; return; }
  if (!rx.items.length) { res.innerHTML = `<h3 class="rxtitle">${esc(rx.title)}</h3><p class="why">${t("rxTap")}</p>`; return; }
  const r = remixMatch(rx); rx.result = r;
  res.className = "rxres" + (anim ? " pop" : "");
  res.innerHTML = `<h3 class="rxtitle">${esc(rx.title)}</h3><div class="rxscore"><small>${t("rxScore")}</small><b>${r.score}%</b></div>
  <div class="mrows">${r.out.map((o, n) => { const tk = K(o.tg.kind), c = near(o.tg.color), pc = o.best ? Math.round(o.best.s * 100) : 0, low = pc < 62, want = ja() ? `${c.ja}の${tk.ja}` : `${c.en} ${tk.en}`, q = encodeURIComponent(ja() ? `${c.ja} ${tk.ja}` : want);
    return `<div class="mrow"><span class="sw" style="background:${o.tg.color}"></span><span class="ar">→</span><span class="mi">${o.best ? `<span class="ph${phc(o.best.i)}">${art(o.best.i)}</span><span>${esc(nm(o.best.i))}<br><small style="color:var(--mute)">${t("rxLook")}: ${esc(want)}</small></span>` : `<span>${t("rxNone")}<br><small style="color:var(--mute)">${t("rxLook")}: ${esc(want)}</small></span>`}</span><span class="pc${low ? " low" : ""}">${pc}%</span>${low ? `<div class="shops"><span style="font-size:13px;color:var(--mute);align-self:center">${t("rxLow")}${(() => { const n = addMore(o.tg); return n ? " " + t("rxAddN").replace("{n}", n) : ""; })()}</span><a href="https://www.amazon.${ja() ? "co.jp" : "com"}/s?k=${q}" target="_blank" rel="noopener">Amazon${t("findAt")}</a>${ja() ? `<a href="https://search.rakuten.co.jp/search/mall/${q}/" target="_blank" rel="noopener">楽天${t("findAt")}</a>` : ""}</div>` : ""}</div>`; }).join("")}</div>
  <div class="row sharerow"><button class="btn go" type="button" data-share="remix" data-k="img">${t("saveImg")}</button><button class="btn" type="button" data-share="remix" data-k="x">${t("shareX")}</button><button class="btn" type="button" data-share="remix" data-k="th">${t("shareTh")}</button><button class="btn" type="button" data-share="remix" data-k="line">${t("shareLine")}</button><button class="btn" type="button" id="rxwear">${t("rxWear")}</button></div>`;
  if (anim) { const delay = rx.items.some(it => it.box) ? rx.items.length * 350 + 300 : 0; const b = res.querySelector(".rxscore b"); if (b && !calm()) { b.textContent = "0%"; setTimeout(() => { const el = { set textContent(v) { b.textContent = v + "%"; } }; countUp(el, r.score, 1100); if (r.score >= 80) setTimeout(() => confetti($("rxwork")), 1100); }, delay); } }
}
function renderCredits() {
  const keys = new Set([PH.HERO.credit, ...PH.LOOKS.map(l => l.credit), ...st.items.filter(i => i.sample && i.credit).map(i => i.credit)]);
  $("credits").innerHTML = `${t("photos")}: ` + [...keys].map(k => `<a href="https://unsplash.com/@${PH.C[k][1]}?utm_source=closet_ai&utm_medium=referral" target="_blank" rel="noopener">${esc(PH.C[k][0])}</a>`).join(", ") + ` / <a href="https://unsplash.com/?utm_source=closet_ai&utm_medium=referral" target="_blank" rel="noopener">Unsplash</a>`;
}

/* ---------- 憧れコーデ再現（自動）：AIが写真の中の服を自分で見つけて、手持ちの服の中から「見た目が近い服」を選ぶ ---------- */
// 写真はスマホの中だけで処理する。服どうしの「見た目の近さ」は、CLIPが作る特徴（512個の数字）で比べる。
const embCache = new Map();
const normV = a => { let s = 0; for (const v of a) s += v * v; s = Math.sqrt(s) || 1; return Float32Array.from(a, v => v / s); };
const cosV = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
async function clipEmbed(src) {
  const c = await loadAI(), tf = await import(LIB);
  const img = await tf.RawImage.read(src), pix = await c.processor(img), txt = c.tokenizer(["a photo"], { padding: true, truncation: true });
  const o = await c.model({ ...txt, ...pix }), e = o.image_embeds || o.image_embeddings;
  if (!e) throw new Error("no image embeds"); return normV(e.data);
}
async function itemEmb(i) {
  if (embCache.has(i.id)) return embCache.get(i.id);
  let e = null; try { if (i.img) e = await clipEmbed(i.img); } catch (err) { e = null; }
  embCache.set(i.id, e); return e;
}
function cropURL(cv, b, S = 224) {
  const c = document.createElement("canvas"), sw = b.w * cv.width, sh = b.h * cv.height, k = S / Math.max(sw, sh);
  c.width = Math.max(1, Math.round(sw * k)); c.height = Math.max(1, Math.round(sh * k));
  c.getContext("2d").drawImage(cv, b.x * cv.width, b.y * cv.height, sw, sh, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", 0.9);
}
function sampleBox(cv, b) {
  const x = cv.getContext("2d", { willReadFrequently: true }), X = Math.round(b.x * cv.width), Y = Math.round(b.y * cv.height), W = Math.max(2, Math.round(b.w * cv.width)), H = Math.max(2, Math.round(b.h * cv.height));
  const d = x.getImageData(X, Y, W, H).data, arr = [];
  for (let i = 0; i < d.length; i += 16) arr.push([d[i], d[i + 1], d[i + 2]]);
  arr.sort((a, c) => (a[0] * 0.3 + a[1] * 0.59 + a[2] * 0.11) - (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11));
  const m = arr.slice(Math.floor(arr.length * 0.25), Math.ceil(arr.length * 0.75));
  return hex(...[0, 1, 2].map(k => Math.round(m.reduce((s, p) => s + p[k], 0) / Math.max(1, m.length))));
}
const mid = (b, f = 0.4) => ({ x: b.x + b.w * (1 - f) / 2, y: b.y + b.h * (1 - f) / 2, w: b.w * f, h: b.h * f });
const kindsOf = cat => Object.keys(KINDS).filter(k => KINDS[k][0] === cat);
async function zsKinds(src) {
  const c = await loadAI(), keys = Object.keys(KINDS), labels = [...keys.map(k => KINDS[k][5]), ...NOT, "a plain background"];
  const out = await c(src, labels, { hypothesis_template: "a photo of {}" }), m = {};
  for (const o of out) { const k = keys.find(k => KINDS[k][5] === o.label); if (k) m[k] = o.score; }
  return m;
}
const massOf = (m, cat) => kindsOf(cat).reduce((s, k) => s + (m[k] || 0), 0);
const bestKind = (m, cat) => kindsOf(cat).sort((a, b) => (m[b] || 0) - (m[a] || 0))[0];
async function autoFind(cv, step) {
  const W = (x, y, w, h) => ({ x, y, w, h });
  const plan = { upper: [W(.2, .13, .6, .37), W(.26, .18, .48, .32), W(.14, .2, .72, .34)], lower: [W(.22, .46, .56, .35), W(.27, .5, .46, .32)], feet: [W(.18, .82, .64, .17), W(.26, .86, .48, .13)], dress: [W(.2, .17, .6, .62)] };
  const cats = { upper: ["top", "outer"], lower: ["bottom"], feet: ["shoes"], dress: ["onepiece"] }, best = {};
  for (const role of Object.keys(plan)) for (const b of plan[role]) {
    step({ box: b, role });
    const m = await zsKinds(cropURL(cv, b)), sc = cats[role].reduce((s, c) => s + massOf(m, c), 0);
    if (!best[role] || sc > best[role].sc) best[role] = { box: b, m, sc };
  }
  const found = [], add = async (cat, box, m, colorBox) => { found.push({ kind: bestKind(m, cat), color: sampleBox(cv, colorBox || mid(box)), box, x: (box.x + box.w / 2) * 100, y: (box.y + box.h / 2) * 100, auto: true }); };
  const dress = best.dress.sc > 0.32 && best.dress.sc > massOf(best.lower.m, "bottom");
  if (dress) await add("onepiece", best.dress.box, best.dress.m);
  else {
    const u = best.upper;
    if (u.sc > 0.18) {
      if (massOf(u.m, "outer") > 0.3) {
        await add("outer", u.box, u.m, { x: u.box.x + u.box.w * 0.08, y: u.box.y + u.box.h * 0.3, w: u.box.w * 0.18, h: u.box.h * 0.45 });
        const inner = { x: u.box.x + u.box.w * 0.38, y: u.box.y + u.box.h * 0.12, w: u.box.w * 0.24, h: u.box.h * 0.55 }; step({ box: inner, role: "inner" });
        await add("top", inner, await zsKinds(cropURL(cv, inner)), mid(inner, 0.6));
      } else await add("top", u.box, u.m);
    }
    if (best.lower.sc > 0.18) await add("bottom", best.lower.box, best.lower.m);
  }
  if (best.feet.sc > 0.22) await add("shoes", best.feet.box, best.feet.m, mid(best.feet.box, 0.5));
  for (const f of found) { step({ box: f.box, role: "emb" }); try { f.emb = await clipEmbed(cropURL(cv, f.box)); } catch (e) { f.emb = null; } }
  // 手持ちの服の特徴も用意（2回目からは覚えているので速い）
  const need = new Set(found.map(f => KINDS[f.kind][0]));
  for (const i of st.items.filter(i => !i.busy && need.has(i.cat))) await itemEmb(i);
  return found;
}
let rxScanning = false;
async function rxAuto() {
  if (!rx || !rx.user || !rx.canvas || rxScanning) return;
  rxScanning = true; renderRx(false);
  const pic = $("rxpic"), scan = document.createElement("div"); scan.className = "rxscan"; pic && pic.append(scan);
  const tag = document.createElement("div"); tag.className = "rxscantag"; tag.textContent = t("rxScan"); pic && pic.append(tag);
  try {
    const found = await autoFind(rx.canvas, ({ box, role }) => { if (!scan.isConnected) return; Object.assign(scan.style, { left: box.x * 100 + "%", top: box.y * 100 + "%", width: box.w * 100 + "%", height: box.h * 100 + "%" }); scan.dataset.role = role; });
    rx.items = found; rxScanning = false;
    if (!found.length) { renderRx(false); status(t("rxAutoNone")); return; }
    renderRx(true);
  } catch (e) { console.warn(e); rxScanning = false; renderRx(false); status(t("rxAutoFail")); }
}
function addMore(tg) {
  const items = st.items.filter(i => !i.busy), v = { id: "__v", cat: KINDS[tg.kind][0], kind: tg.kind, color: tg.color };
  return Math.max(0, combos([...items, v]).length - combos(items).length);
}

/* ---------- 買う前チェック ---------- */
let buyC = null, buyR = null;
function goodOf(list) {
  const cs = combos(list.filter(i => !i.busy)); let ok = 0; const use = {}, keep = [];
  for (const c of cs) {
    const A = c.map(info), accs = A.filter(a => !a.c.n);
    if (accs.length > 1) { let bad = false; for (let x = 0; x < accs.length; x++) for (let y = x + 1; y < accs.length; y++) { const d = Math.abs(accs[x].h.h - accs[y].h.h); if (Math.min(d, 360 - d) > 40) bad = true; } if (bad) continue; }
    const fs = A.map(a => a.k.f); if (Math.max(...fs) - Math.min(...fs) > 3) continue;
    ok++; keep.push(c); c.forEach(i => { if (i.cat !== "acc") use[i.id] = (use[i.id] || 0) + 1; });
  }
  return { ok, use, list: keep };
}
function buyEval(c) {
  const J = ja(), all = st.items.filter(i => !i.busy && i.id !== c.id), base = goodOf(all), withC = goodOf([...all, c]);
  const more = Math.max(0, withC.ok - base.ok), pc = {};
  withC.list.forEach(cmb => { if (cmb.includes(c)) cmb.forEach(i => { if (i !== c && i.cat !== "acc") pc[i.id] = (pc[i.id] || 0) + 1; }); });
  const partners = Object.keys(pc).sort((a, b) => pc[b] - pc[a]).map(byId).filter(Boolean);
  const similar = all.filter(i => i.kind === c.kind && dE(col(i.color), col(c.color)) < 22);
  const n = Math.max(1, all.filter(i => i.cat !== "acc").length), expected = base.ok > 0 ? base.ok * 4 / n : 1;
  let score = 35 + 40 * Math.min(more / expected, 1.5) / 1.5 + Math.min(20, partners.length * 2);
  if (similar.length) score = Math.min(score - 25, 48);
  if (!more) score = Math.min(score, 28);
  score = clamp(Math.round(score), 5, 99);
  const verdict = similar.length ? "dup" : score >= 75 ? "go" : score >= 50 ? "think" : "wait";
  const tp = +$("temp").value, looks = [];
  const L1 = buildLook({ occ: 0, tp, mood: "", must: c.id, extra: [c] });
  if (L1) looks.push({ occ: 0, c: L1.c, rate: rateLook(L1.c, L1.ctx) });
  const L2 = buildLook({ occ: kindOf(c).f >= 3 ? 4 : 1, tp, mood: "", must: c.id, extra: [c] });
  if (L2 && (!L1 || L2.c.map(i => i.id).sort().join() !== L1.c.map(i => i.id).sort().join())) looks.push({ occ: kindOf(c).f >= 3 ? 4 : 1, c: L2.c, rate: rateLook(L2.c, L2.ctx) });
  const has = cat => all.some(i => i.cat === cat);
  const need = c.cat === "top" && !has("bottom") ? t("bottom") : c.cat === "bottom" && !has("top") ? t("top") : (c.cat === "shoes" || c.cat === "outer" || c.cat === "acc") && !(has("top") || has("onepiece")) ? t("top") : "";
  const fav = all.reduce((x, i) => x + kindOf(i).f, 0) / n, gap = kindOf(c).f - fav;
  const cname = nm(c);
  let why;
  if (verdict === "dup") why = J ? `よく似た「${nm(similar[0])}」をもう持っています。買うなら、色か形がちがうものを選ぶと、着回しがもっと広がります。` : `You already own a very similar ${nm(similar[0]).toLowerCase()}. A different color or shape would widen your options more.`;
  else if (verdict === "go") why = J ? `手持ちの${partners.length}点と合わせられて、コーデが${more}通り増えます。着回し力の高い服です。` : `It pairs with ${partners.length} pieces you own and adds ${more} outfits. A hard-working buy.`;
  else if (need) why = J ? `合わせる${need}がまだクローゼットにないので、今は活躍しにくい服です。` : `You don't have ${need.toLowerCase()} to pair it with yet, so it won't get much use right now.`;
  else if (verdict === "think") why = J ? `合わせられる服は${partners.length}点。悪くはありませんが、${Math.abs(gap) > 1.2 ? (gap > 0 ? "手持ちの服より、きちんとしすぎる" : "手持ちの服より、カジュアルすぎる") : "似た役割の服が手持ちにある"}ので、よく考えてからがおすすめです。` : `It pairs with ${partners.length} pieces. Not bad, but ${Math.abs(gap) > 1.2 ? (gap > 0 ? "it's dressier than the rest of your closet" : "it's more casual than the rest of your closet") : "something in your closet already does a similar job"}, so think it over.`;
  else why = J ? `今のクローゼットとは合わせにくい服です。${Math.abs(gap) > 1.2 ? (gap > 0 ? "手持ちの服とくらべて、きちんとしすぎています。" : "手持ちの服とくらべて、カジュアルすぎます。") : !near(col(c.color)).n ? "色が強いので、合わせられる服が少なめです。" : ""}` : `It's hard to pair with your current closet. ${Math.abs(gap) > 1.2 ? (gap > 0 ? "It's much dressier than your other clothes." : "It's much more casual than your other clothes.") : !near(col(c.color)).n ? "The strong color limits what it goes with." : ""}`;
  return { score, verdict, more, partners, similar, looks, why, name: cname };
}
function buyRun(anim) { if (!buyC || buyC.busy) return renderBuy(); buyC.name = autoName(buyC.kind, buyC.color); buyR = buyEval(buyC); renderBuy(anim); }
async function buyUpload(file) {
  let sm; try { sm = await shrink(file); } catch (e) { status(t("aiFail")); return; }
  buyC = { id: "cand", kind: "tshirt", cat: "top", color: sm.color, img: sm.data, busy: true }; buyR = null; renderBuy();
  try {
    const c = await loadAI(), keys = Object.keys(KINDS), labels = [...keys.map(k => KINDS[k][5]), ...NOT];
    const out = await c(sm.data, labels, { hypothesis_template: "a product photo of {}" });
    const k = keys.find(k => KINDS[k][5] === out[0].label);
    if (k) Object.assign(buyC, { kind: k, cat: KINDS[k][0] }); else status(t("byNot"));
  } catch (e) { status(t("byFix")); }
  buyC.busy = false; buyRun(true);
}
function buyManual() { buyC = { id: "cand", kind: $("bykind").value, cat: KINDS[$("bykind").value][0], color: $("bycol").value, img: null }; buyRun(true); }
const VERD = { go: ["#7dffb0", "byGo"], think: ["#ffd36b", "byThink"], wait: ["#ff8a8a", "byWait"], dup: ["#ff8a8a", "byDup"] };
const candPh = c => `<div class="ph${c.img ? " photo" : ""}">${c.img ? `<img src="${esc(c.img)}" alt="">` : svgArt(c)}</div>`;
function miniCards(list, cand) { return list.map(i => i === cand ? `<div class="it cand">${candPh(i)}<span>${t("byThis")}</span></div>` : `<div class="it"><div class="ph${phc(i)}">${art(i)}</div><span>${esc(nm(i))}</span></div>`).join(""); }
function renderBuy(anim) {
  const box = $("byout"), J = ja();
  $("bykind").innerHTML = Object.keys(KINDS).map(k => `<option value="${k}"${buyC && buyC.kind === k ? " selected" : ""}>${J ? KINDS[k][1] : KINDS[k][2]}</option>`).join("");
  if (buyC) $("bycol").value = col(buyC.color);
  if (!buyC) { box.hidden = true; renderWish(); return; }
  box.hidden = false; box.classList.toggle("pop", !!anim);
  if (buyC.busy) { box.innerHTML = `<div class="byhead"><div class="byph photo"><img src="${esc(buyC.img)}" alt=""><i class="scanl"></i></div><div><span class="pill ai">${t("byReading")}</span><h3>${t("tagging")}</h3></div></div>`; return; }
  const r = buyR, v = VERD[r.verdict];
  box.innerHTML = `<div class="byhead"><div class="byph${buyC.img ? " photo" : ""}">${buyC.img ? `<img src="${esc(buyC.img)}" alt="">` : svgArt(buyC)}</div>
    <div class="bymeta"><span class="pill ai">${t("byChecked")}</span><h3>${esc(r.name)}</h3><p class="byfix">${t("byFixHint")}</p></div>
    <div class="byscore" style="--vc:${v[0]}"><small>${t("byScore")}</small><b>${r.score}</b><em>${t(v[1])}</em></div></div>
  <div class="bystats"><div><small>${t("byMore")}</small><b>+${r.more}<em>${t("dxWays")}</em></b></div><div><small>${t("byPartners")}</small><b>${r.partners.length}<em>${t("byPcs")}</em></b></div><div class="${r.similar.length ? "warn" : ""}"><small>${t("bySimilar")}</small><b>${r.similar.length}<em>${t("byPcs")}</em></b></div></div>
  <p class="why">${esc(r.why)}</p>
  ${r.similar.length ? `<div class="bysec"><b class="lbl">${t("bySimHave")}</b><div class="chlook">${miniCards(r.similar.slice(0, 4))}</div></div>` : ""}
  ${r.looks.length ? `<div class="bysec"><b class="lbl">${t("byLooks")}</b>${r.looks.map(L => `<div class="bylook"><div class="bylh"><span class="pill">${esc(t("occs")[L.occ])}</span><span class="pill">${t("rTotal")} ${L.rate.total}${t("rPts")}</span></div><div class="chlook">${miniCards(L.c.slice().sort((a, b) => ORDER[a.cat] - ORDER[b.cat]), buyC)}</div></div>`).join("")}</div>` : ""}
  ${r.partners.length ? `<div class="bysec"><b class="lbl">${t("byGoesWith")}</b><div class="chlook">${miniCards(r.partners.slice(0, 8))}</div></div>` : ""}
  <div class="row sharerow"><button class="btn go" type="button" data-share="buy" data-k="img">${t("saveImg")}</button><button class="btn" type="button" data-share="buy" data-k="x">${t("shareX")}</button><button class="btn" type="button" id="bywish">${t("byWish")}</button><button class="btn" type="button" id="bybought">${t("byBought")}</button></div>`;
  renderWish();
}
function renderWish() {
  const w = st.wish || [], box = $("wish");
  box.hidden = !w.length;
  box.innerHTML = w.length ? `<h3>${t("byWishT")}<small>${w.length}</small></h3><div class="wishl">${w.map((x, n) => `<div class="wi"><button type="button" class="wopen" data-wopen="${n}"><span class="ph${x.img ? " photo" : ""}">${x.img ? `<img src="${esc(x.img)}" alt="">` : svgArt(x)}</span><span class="wn">${esc(autoName(x.kind, x.color))}</span><span class="ws" style="--vc:${VERD[x.verdict][0]}">${x.score}${t("rPts")}・${t(VERD[x.verdict][1])}</span></button><button type="button" class="x" data-wdel="${n}" aria-label="${t("del")}">×</button></div>`).join("")}</div>` : "";
}

/* ---------- 着た記録 ---------- */
const pad2 = n => String(n).padStart(2, "0");
const dayStr = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const daysAgo = iso => Math.round((new Date(dayStr() + "T12:00:00") - new Date(iso + "T12:00:00")) / 864e5);
const setKey = ids => ids.map(byId).filter(i => i && i.cat !== "acc").map(i => i.id).sort().join();
function markWorn(ids) {
  const d = dayStr(); st.log = (st.log || []).filter(x => x.d !== d).concat({ d, ids: ids.filter(byId) }).slice(-180);
  save(); const s = streak(); status(s.n > 1 ? t("wornStreak").replace("{n}", s.n) : t("wornDone")); renderLog(); renderLook(false);
}
function recentFromLog() {
  const r = {}; (st.log || []).forEach(x => { const a = daysAgo(x.d); if (a >= 1 && a <= 3) x.ids.forEach(id => { r[id] = (r[id] || 0) + 2.4 / a; }); });
  return r;
}
function repeatNote(ids) {
  const k = setKey(ids); if (!k) return "";
  const hit = (st.log || []).filter(x => setKey(x.ids) === k && daysAgo(x.d) >= 1 && daysAgo(x.d) <= 14).map(x => daysAgo(x.d)).sort((a, b) => a - b)[0];
  return hit ? (ja() ? `この組み合わせは${hit}日前にも着ています。会う人が同じなら、1点だけ変えるのがおすすめです。` : `You wore this exact combo ${hit} day${hit > 1 ? "s" : ""} ago. Swap one piece if you're seeing the same people.`) : "";
}
function renderLog() {
  const box = $("logout"), J = ja(), log = st.log || [], items = st.items.filter(i => !i.busy);
  const cnt = {}, last = {};
  log.forEach(x => x.ids.forEach(id => { cnt[id] = (cnt[id] || 0) + 1; if (!last[id] || x.d > last[id]) last[id] = x.d; }));
  const strip = Array.from({ length: 14 }, (_, n) => { const d = new Date(); d.setDate(d.getDate() - 13 + n); const s = dayStr(d), e = log.find(x => x.d === s), it = e && e.ids.map(byId).filter(Boolean).sort((a, b) => ORDER[a.cat] - ORDER[b.cat])[0]; return `<div class="lday${e ? " on" : ""}${n === 13 ? " today" : ""}"><small>${d.getDate()}</small><span class="ph${it ? phc(it) : ""}">${it ? art(it) : ""}</span></div>`; }).join("");
  if (!log.length) { box.innerHTML = `<h2>${t("logT")}</h2><p class="why">${t("logEmpty")}</p><div class="lstrip">${strip}</div>`; return; }
  const top = items.filter(i => cnt[i.id]).sort((a, b) => cnt[b.id] - cnt[a.id]).slice(0, 3);
  const since = daysAgo(log.reduce((m, x) => x.d < m ? x.d : m, log[0].d)), sleep = items.filter(i => i.cat !== "acc" && (last[i.id] ? daysAgo(last[i.id]) >= 21 : since >= 21)).slice(0, 6);
  const used = items.filter(i => cnt[i.id]).length, pct = Math.round(used / Math.max(1, items.length) * 100);
  box.innerHTML = `<h2>${t("logT")}</h2>
  <div class="lstats"><div><small>${t("logDays")}</small><b>${log.length}<em>${J ? "日" : " days"}</em></b></div><div><small>${t("logUse")}</small><b>${pct}<em>%</em></b><span class="usebar"><i style="width:${pct}%"></i></span><small>${used} / ${items.length}${t("byPcs")}</small></div></div>
  <div class="lstrip">${strip}</div>
  ${top.length ? `<div class="bysec"><b class="lbl">${t("logTop")}</b><div class="chlook">${top.map(i => `<div class="it"><div class="ph${phc(i)}">${art(i)}</div><span>${esc(nm(i))}<br><b>${cnt[i.id]}${J ? "回" : "×"}</b></span></div>`).join("")}</div></div>` : ""}
  ${sleep.length ? `<div class="bysec"><b class="lbl">${t("logSleep")}</b><p class="why sm">${t("logSleepP")}</p><div class="chlook">${sleep.map(i => `<button type="button" class="it wake" data-wake="${esc(i.id)}"><div class="ph${phc(i)}">${art(i)}</div><span>${esc(nm(i))}<br><b>${last[i.id] ? (J ? `${daysAgo(last[i.id])}日前` : `${daysAgo(last[i.id])}d ago`) : (J ? "まだ0回" : "never")}</b></span></button>`).join("")}</div></div>` : ""}`;
}

/* ---------- 旅行の荷物リスト ---------- */
async function forecastRange(loc, from, to) { const days = await metDays(loc); return days.filter(d => d.date >= from && d.date <= to); }
async function planPack() {
  const J = ja(), city = $("pkcity").value.trim(), n = +$("pkdays").value, from = $("pkdate").value;
  if (!from) return;
  const a = daysAgo(from); if (a > 0) { $("pkst").textContent = t("pkPast"); return; }
  if (-a + n - 1 > 9) { $("pkst").textContent = t("pkFar"); return; }
  $("pkgo").disabled = true; $("pkst").textContent = t("thinking");
  try {
    const loc = city ? await geocode(city) : st.loc;
    if (!loc) { $("pkst").textContent = city ? t("noCity") : t("pkNeed"); return; }
    const end = new Date(from + "T12:00:00"); end.setDate(end.getDate() + n - 1);
    const days = await forecastRange(loc, from, dayStr(end)), packed = {}, plan = [];
    let prevTop = null;
    for (const d of days) {
      const bias = {}; for (const id in packed) { const it = byId(id); bias[id] = it && (it.cat === "top" || it.cat === "onepiece") ? 0.6 : 1.6; }
      if (prevTop) bias[prevTop] = (bias[prevTop] || 0) - 2.5;
      const r = buildLook({ occ: +$("pkocc").value, tp: dayTemp(d.max, d.min), rain: isRain(d), mood: "歩く", bias });
      if (!r) break;
      r.c.forEach(i => { packed[i.id] = (packed[i.id] || 0) + 1; });
      prevTop = (r.c.find(i => i.cat === "top" || i.cat === "onepiece") || {}).id || null;
      plan.push({ ...d, ids: r.c.map(i => i.id) });
    }
    if (!plan.length) { $("pkst").textContent = t("need"); return; }
    const rain = days.some(d => d.pop >= 50 || isRain(d)), hot = days.some(d => d.max >= 25), cold = days.some(d => d.min <= 5);
    const extras = [J ? `下着・くつ下 ${n}日分` : `Underwear & socks × ${n}`, J ? "パジャマ" : "Pajamas", J ? "スマホの充電器" : "Phone charger", ...(rain ? [J ? "折りたたみ傘" : "Folding umbrella"] : []), ...(hot ? [J ? "日焼け止め・帽子" : "Sunscreen & hat"] : []), ...(cold ? [J ? "手袋・マフラー" : "Gloves & scarf"] : []), J ? "たためるエコバッグ" : "Foldable tote"];
    st.pack = { name: loc.name, from, n, occ: +$("pkocc").value, plan, items: Object.keys(packed), extras, done: {} };
    save(); renderPack(true); $("pkst").textContent = "";
  } catch (e) { $("pkst").textContent = t("wxFail"); }
  finally { $("pkgo").disabled = false; }
}
function renderPack(anim) {
  const box = $("pkout"), P = st.pack, J = ja();
  if (!P) { box.innerHTML = ""; return; }
  const its = P.items.map(byId).filter(Boolean).sort((a, b) => ORDER[a.cat] - ORDER[b.cat]);
  const total = its.length + P.extras.length, done = Object.values(P.done).filter(Boolean).length;
  box.classList.toggle("pop", !!anim);
  box.innerHTML = `<div class="pkhead"><div><span class="pill ai">${esc(P.name)}</span><h3>${J ? `${P.plan.length}日間で、服は${its.length}点だけ` : `${P.plan.length} days, just ${its.length} pieces`}</h3><p class="why sm">${t("pkSub2")}</p></div><div class="pkprog"><b>${done}</b>/${total}<small>${t("pkReady")}</small></div></div>
  <div class="pkdays">${P.plan.map(d => { const L = d.ids.map(byId).filter(Boolean).sort((a, b) => ORDER[a.cat] - ORDER[b.cat]); return `<div class="pkd"><span class="dh"><b>${esc(fmtDay(d.date))}</b>${wxIcon(wxType(d.code))}</span><span class="dt">${deg(d.max, false)} / ${deg(d.min, false)}${d.pop >= 30 ? ` ・ ${d.pop}%` : ""}</span><span class="dthumbs">${L.slice(0, 5).map(i => `<span class="ph${phc(i)}">${art(i)}</span>`).join("")}</span></div>`; }).join("")}</div>
  <div class="pklists"><div><b class="lbl">${t("pkClothes")}</b>${its.map(i => `<label class="pki"><input type="checkbox" data-pk="${esc(i.id)}"${P.done[i.id] ? " checked" : ""}><span class="ph${phc(i)}">${art(i)}</span><span>${esc(nm(i))}</span></label>`).join("")}</div>
  <div><b class="lbl">${t("pkOther")}</b>${P.extras.map((x, k) => `<label class="pki"><input type="checkbox" data-pk="x${k}"${P.done["x" + k] ? " checked" : ""}><span>${esc(x)}</span></label>`).join("")}</div></div>`;
}

/* ---------- 相談（AIスタイリストと話す） ---------- */
const KW = { jeans: /デニム|ジーンズ|ジーパン|\bjeans\b|\bdenim\b/i, trousers: /スラックス|\btrousers\b|\bslacks\b/i, chinos: /チノ|\bchinos?\b/i, skirt: /スカート|\bskirts?\b/i, shorts: /ショートパンツ|短パン|半ズボン|\bshorts\b/i, shirt: /(?<![TＴ]|ティー)シャツ|(?<!t-?)\bshirts?\b/i, tshirt: /Tシャツ|ティーシャツ|\bt-?shirts?\b|\btees?\b/i, sweater: /ニット|セーター|\bsweaters?\b|\bknits?\b/i, hoodie: /パーカー|フーディ|\bhoodies?\b/i, blouse: /ブラウス|\bblouses?\b/i, jacket: /ジャケット|ジャケ|\bjackets?\b/i, blazer: /ブレザー|テーラード|\bblazers?\b/i, coat: /コート|\bcoats?\b/i, down: /ダウン|\bpuffer\b|\bdown jacket\b/i, cardigan: /カーディガン|カーデ|\bcardigans?\b/i, dress: /ワンピ|ドレス|\bdress(es)?\b(?! for| up)/i, sneakers: /スニーカー|\bsneakers?\b|\btrainers?\b/i, leather: /革靴|ローファー|\bleather shoes?\b|\bloafers?\b/i, boots: /ブーツ|\bboots?\b/i, sandals: /サンダル|\bsandals?\b/i, bag: /バッグ|かばん|カバン|鞄|\bbags?\b|\btotes?\b/i, cap: /キャップ|帽子|\bcaps?\b|\bhats?\b/i, scarf: /マフラー|ストール|\bscarf\b|\bscarves\b/i };
const CATKW = { top: /トップス|上の服|\btops?\b/i, outer: /アウター|上着|羽織|\bouter(wear)?\b/i, bottom: /ボトムス|ズボン|パンツ(?!ー)|\bbottoms?\b|\bpants\b/i, shoes: /靴|くつ|\bshoes\b/i };
const COLKW = PAL.map(p => [p, new RegExp(p[0] + "|\\b" + p[1] + (p[0] === "白" ? "|ホワイト" : p[0] === "黒" ? "|ブラック" : ""), "i")]);
let chatW = null, chatBusy = false, llmState = "off", chatSeq = 0, lastQ = null;

function anchorOf(q) {
  const kinds = Object.keys(KW).filter(k => KW[k].test(q));
  const cats = Object.keys(CATKW).filter(c => CATKW[c].test(q));
  const colr = COLKW.filter(([, re]) => re.test(q)).map(([p]) => p[0]);
  if (!kinds.length && !cats.length) return null;
  const pool = st.items.filter(i => !i.busy && (kinds.length ? kinds.some(k => i.kind === k || KW[k].test(nm(i))) : cats.includes(i.cat)));
  const label = kinds.length ? (ja() ? KINDS[kinds[0]][1] : KINDS[kinds[0]][2]) : t(cats[0]);
  if (!pool.length) return { missing: (colr.length ? (ja() ? colr[0] + "の" : near(PAL.find(p => p[0] === colr[0])[2]).en + " ") : "") + label, q: (colr[0] ? colr[0] + " " : "") + label };
  const sc = i => (colr.includes(near(col(i.color)).ja) ? 2 : 0) + (nm(i).includes(label) ? 0.5 : 0);
  return { item: pool.slice().sort((a, b) => sc(b) - sc(a))[0] };
}
function dayOf(q) {
  if (/明後日|あさって|day after tomorrow/i.test(q)) return 2;
  if (/明日|あした|tomorrow/i.test(q)) return 1;
  const dw = ["日曜", "月曜", "火曜", "水曜", "木曜", "金曜", "土曜"], en = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  for (let n = 0; n < 7; n++) if (q.includes(dw[n]) || q.toLowerCase().includes(en[n])) { const d = (st.days || []).findIndex(x => new Date(x.date + "T12:00:00").getDay() === n); return d >= 0 ? d : null; }
  return 0;
}
// 行き先の種類：[ことば, 場面, 気分, 呼び名ja, 呼び名en, コツja, コツen, 気温の上限]
const EVENTS = [
  [/葬式|お葬式|通夜|法事|告別式|funeral/i, 4, "落ち着き きちんと", "お葬式", "a funeral", "黒やネイビーなど暗い色だけでまとめます。光る小物や明るい色はさけましょう。", "Keep to black or navy. Skip shiny accessories and bright colors."],
  [/面接|interview/i, 4, "きちんと 落ち着き", "面接", "an interview", "シワのないシャツと、よごれのない靴がいちばん大事です。", "A crease-free shirt and clean shoes matter most."],
  [/結婚式|披露宴|二次会|お呼ばれ|wedding/i, 4, "きちんと", "結婚式", "a wedding", "全身白は花嫁の色なのでさけるのがマナーです。", "Avoid head-to-toe white; that's the bride's color."],
  [/入学式|卒業式|入社式|成人式|式典|表彰|発表会|ceremony|graduation/i, 4, "きちんと", "式", "a ceremony", "式では、ネイビーや黒を中心にすると安心です。", "Navy or black is the safe base for ceremonies."],
  [/顔合わせ|親に会う|(彼氏|彼女)の(親|家)|meet the parents/i, 4, "きちんと 落ち着き", "顔合わせ", "meeting the parents", "派手すぎない、清潔感のある服がいちばん好かれます。", "Clean and not too loud wins every time."],
  [/(?<!ド)ライブ|フェス|コンサート|concert|festival|gig/i, 0, "歩く カジュアル", "ライブ", "a concert", "荷物は少なく、両手があくバッグが楽です。人が多いので、よごれてもいい靴で。", "Pack light and keep your hands free. Wear shoes you don't mind getting stepped on."],
  [/ディズニー|ユニバ|USJ|テーマパーク|遊園地|theme park|disney/i, 0, "歩く 明るい", "テーマパーク", "a theme park", "1日で1万歩以上歩くこともあるので、靴はスニーカーが安心です。写真に映える色を1つ入れると楽しいです。", "You can walk 10,000+ steps, so sneakers are safest. One bright piece looks great in photos."],
  [/花火|夏祭り|お祭り|祭り|fireworks/i, 0, "歩く カジュアル", "お祭り", "a festival night", "夜は虫が多いので、うすい長そでがあると安心です。", "Bugs come out at night, so a light long sleeve helps."],
  [/海(?!外)|ビーチ|プール|beach|pool/i, 0, "カジュアル", "海", "the beach", "日やけに注意。帽子があるといいです。", "Watch the sun; a cap helps."],
  [/キャンプ|ハイキング|登山|山登り|camp|hiking/i, 3, "歩く 暖かい", "アウトドア", "the outdoors", "山は街より寒いので、1枚多めに持っていきましょう。", "It's colder up high, so bring one extra layer."],
  [/スキー|スノボ|雪山|ski|snowboard/i, 3, "暖かい", "雪山", "the snow", "首と手首を温めると、体全体が楽になります。", "Warm neck and wrists keep your whole body comfortable."],
  [/初詣|new year shrine/i, 0, "暖かい", "初詣", "a New Year shrine visit", "外で並ぶので、首元を温めるとちがいます。", "You'll queue outside, so keep your neck warm."],
  [/合コン|初デート|告白|first date/i, 2, "きれいめ 明るい", "初デート", "a first date", "はじめて会う日は清潔感がいちばん。明るい色を顔の近くに持ってくると、表情が明るく見えます。", "On a first meeting, clean beats trendy. A light color near your face brightens it."],
  [/女子会|ランチ|お茶|brunch|lunch/i, 0, "きれいめ", "ランチ", "lunch", "", ""],
  [/美術館|博物館|映画館|museum|cinema/i, 0, "きれいめ", "おでかけ", "an outing", "館内は冷えやすいので、羽織りを1枚。", "Inside can be chilly, so bring a layer."],
  [/撮影|写真を撮|プリ|photo ?shoot/i, 2, "明るい", "写真の日", "a photo day", "写真では、無地で色がはっきりした服が映えます。", "Plain, clear colors photograph best."],
  [/ドライブ|\bdrive\b|road trip/i, 0, "楽", "ドライブ", "a drive", "長くすわるので、楽なボトムスと、脱ぎ着しやすい羽織りがあると快適です。", "You'll sit a while, so wear easy bottoms and a layer you can take off."],
  [/飛行機|新幹線|長距離|flight|long drive/i, 3, "楽", "移動の日", "a travel day", "長い時間すわるので、ウエストが楽なものを。", "You'll sit a long time, so pick an easy waist."],
  [/部活|体育|運動|ジム|gym|workout/i, 0, "楽 歩く", "運動の日", "an active day", "", ""],
  [/学校|授業|大学|塾|school|\bclass\b/i, 0, "歩く", "学校", "school", "", ""],
  [/バイト|part-?time/i, 1, "歩く", "バイト", "work", "", ""],
  [/仕事|通勤|会社|オフィス|職場|商談|work|office|job/i, 1, "", "", "", "", ""],
  [/デート|\bdate\b/i, 2, "", "", "", "", ""],
  [/旅行|旅|遠出|trip|travel/i, 3, "歩く", "", "", "", ""],
  [/休日|休み|遊び|遊ぶ|買い物|カフェ|映画(に|を見|見に)|公園|weekend|shopping|cafe|movies? (with|tonight)/i, 0, "", "", "", "", ""]
];
function eventOf(q) { const e = EVENTS.find(x => x[0].test(q)); return e ? { occ: e[1], mood: e[2], ja: e[3], en: e[4], tipJ: e[5], tipE: e[6] } : null; }
const occOf = q => { const e = eventOf(q); return e ? e.occ : null; };
const TAGW = { bright: "明るい", calm: "落ち着き", walk: "歩く", smart: "きれいめ", casual: "カジュアル", warm: "暖かい" };
const OPP = { bright: "calm", calm: "bright", smart: "casual", casual: "smart" };
const tagsOf = s => Object.keys(TAGW).filter(k => moodOf(s)[k]);
function lookReq(q) {
  const di = dayOf(q), d = di != null && st.days ? st.days[di] : null, ev = eventOf(q);
  const num = q.match(/(-?\d{1,3})\s*(度|℃|℉|°\s*[cf]?|[cf]\b|degrees?)/i);
  const isF = num && (/℉|f/i.test(num[2]) || (useF() && !/℃|c/i.test(num[2])));
  let tp = num ? (isF ? Math.round((+num[1] - 32) * 5 / 9) : +num[1]) : d ? dayTemp(d.max, d.min) : +$("temp").value;
  if (!num && !d) { if (/寒|冷え|cold|freezing/i.test(q)) tp = Math.min(tp, 8); else if (/暑|hot/i.test(q)) tp = Math.max(tp, 28); else if (/涼し|cool/i.test(q)) tp = 18; }
  if (!num && /スキー|スノボ|雪山|ski|snowboard/i.test(q)) tp = Math.min(tp, 2);
  const an = anchorOf(q), tags = tagsOf(q + " " + (ev ? ev.mood : ""));
  return { q, occ: ev ? ev.occ : st.occ, ev, tp, rain: /雨|rain/i.test(q) || isRain(d), day: di, d, tags, mood: tags.map(k => TAGW[k]).join(" "), must: an?.item?.id || null, missing: an?.missing || null, missQ: an?.q || "", exclude: [], recent: di ? null : recentFromLog() };
}
// 言い直し（もっと明るく、ジャケットなしで など）
const REFINE = /もっと|もう少し|もうちょっと|なしで|無しで|以外|じゃなくて|ではなく|抜きで|やめて|いらない|は嫌|はいや|\bmore |\bless |without|instead of/i;
function refineReq(q) {
  const r = { ...lastQ.r, again: false, tags: [...(lastQ.r.tags || [])], exclude: [...(lastQ.r.exclude || [])] }, J = ja(), did = [];
  const add = k => { r.tags = r.tags.filter(x => x !== OPP[k] && x !== k).concat(k); did.push(J ? { bright: "明るめ", calm: "落ち着いた感じ", smart: "きれいめ", casual: "カジュアル", warm: "暖かめ", walk: "歩きやすい感じ" }[k] : { bright: "brighter", calm: "calmer", smart: "smarter", casual: "more casual", warm: "warmer", walk: "easier to walk in" }[k]); };
  if (/明る|派手|カラフル|元気|華やか|bright|colou?rful/i.test(q)) add("bright");
  if (/落ち着|地味|シック|大人っぽ|calm|subtle|chic/i.test(q)) add("calm");
  if (/きれいめ|ちゃんと|上品|きちんと|フォーマル|smart|dressy|formal/i.test(q)) { add("smart"); r.occ = Math.max(r.occ, 1); }
  if (/カジュアル|ラフ|ゆる|楽な|casual|relaxed/i.test(q)) add("casual");
  if (/暖か|あったか|寒そう|warm/i.test(q)) { add("warm"); r.tp = Math.min(r.tp, r.tp - 4); }
  if (/涼し|薄着|暑そう|cool|lighter/i.test(q)) { r.tags = r.tags.filter(x => x !== "warm"); r.tp += 5; did.push(J ? "涼しめ" : "cooler"); }
  if (/歩きやす|動きやす|walk/i.test(q)) add("walk");
  if (/なしで|無しで|以外|じゃなくて|ではなく|抜きで|やめて|いらない|は嫌|はいや|without|instead of|\bno /i.test(q)) {
    const kinds = Object.keys(KW).filter(k => KW[k].test(q)), cats = Object.keys(CATKW).filter(c => CATKW[c].test(q));
    const out = st.items.filter(i => kinds.some(k => i.kind === k || KW[k].test(nm(i))) || cats.includes(i.cat)).map(i => i.id);
    if (out.length) { r.exclude = [...new Set([...r.exclude, ...out])]; if (out.includes(r.must)) r.must = null; did.push(J ? `${kinds.length ? KINDS[kinds[0]][1] : t(cats[0])}なし` : `no ${kinds.length ? KINDS[kinds[0]][2] : t(cats[0]).toLowerCase()}`); }
  }
  r.mood = r.tags.map(k => TAGW[k]).join(" ");
  return { r, did };
}
// コーデの点数（色・場面・気温）
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function rateLook(c, ctx) {
  const A = c.map(info), fs = A.map(a => a.k.f), fav = fs.reduce((x, y) => x + y, 0) / fs.length;
  const scene = clamp(Math.round(100 - Math.abs(fav - ctx.target) * 20 - (Math.max(...fs) - Math.min(...fs) > 3 ? 12 : 0)), 40, 100);
  const body = A.filter(a => a.k.cat !== "shoes" && a.k.cat !== "acc"), outer = A.some(a => a.k.cat === "outer");
  let temp = 100 - Math.abs(body.reduce((x, a) => x + a.k.w, 0) - ctx.need) * 13;
  if (outer && ctx.tp >= 24) temp -= 18; if (!outer && ctx.tp < 12) temp -= 18;
  for (const a of A) { const k = a.i.kind; if ((k === "shorts" && ctx.tp < 20) || (k === "sandals" && ctx.tp < 18) || (k === "down" && ctx.tp > 14)) temp -= 20; }
  temp = clamp(Math.round(temp), 40, 100);
  const accs = A.filter(a => !a.c.n); let color;
  if (accs.length === 0) color = ctx.m.bright ? 82 : 92; else if (accs.length === 1) color = ctx.m.calm ? 84 : 97;
  else { let sp = 0; for (let x = 0; x < accs.length; x++) for (let y = x + 1; y < accs.length; y++) { const d = Math.abs(accs[x].h.h - accs[y].h.h); sp = Math.max(sp, Math.min(d, 360 - d)); } color = sp > 40 ? 64 : 85; }
  const top = A.find(a => a.k.cat === "top"), bot = A.find(a => a.k.cat === "bottom");
  if (top && bot && Math.abs(top.h.l - bot.h.l) > 0.25) color += 3;
  color = clamp(color, 40, 100);
  return { total: Math.round(color * 0.36 + scene * 0.34 + temp * 0.3), color, scene, temp };
}
// 色の相談
const GOES = { "白": "*", "黒": "*", "グレー": ["白", "黒", "ネイビー", "ピンク", "水色", "えんじ"], "チャコール": ["白", "グレー", "ベージュ", "水色"], "ライトグレー": ["白", "ネイビー", "黒", "ピンク"], "ネイビー": ["白", "ベージュ", "グレー", "キャメル", "水色", "赤", "黄色"], "インディゴ": ["白", "ベージュ", "グレー", "茶色", "黒"], "ベージュ": ["白", "茶色", "ネイビー", "カーキ", "緑", "黒"], "キャメル": ["白", "ネイビー", "黒", "ベージュ", "緑"], "茶色": ["ベージュ", "白", "ネイビー", "緑", "オレンジ"], "カーキ": ["白", "黒", "ベージュ", "ネイビー", "オレンジ"], "青": ["白", "グレー", "ベージュ", "ネイビー"], "水色": ["白", "ネイビー", "グレー", "ベージュ"], "赤": ["黒", "白", "ネイビー", "グレー", "ベージュ"], "えんじ": ["ベージュ", "グレー", "ネイビー", "白"], "ピンク": ["グレー", "白", "ネイビー", "ベージュ"], "紫": ["グレー", "白", "黒"], "緑": ["白", "ベージュ", "茶色", "ネイビー"], "ミント": ["白", "ベージュ", "グレー", "ネイビー"], "黄色": ["ネイビー", "白", "グレー", "黒"], "オレンジ": ["ネイビー", "白", "カーキ", "茶色"] };
function colorAnswer(q) {
  const hit = COLKW.filter(([, re]) => re.test(q)).map(([p]) => p).sort((a, b) => b[0].length - a[0].length)[0];
  if (!hit) return null;
  const J = ja(), base = hit[0], go = GOES[base] || "*";
  const nameOf = jn => J ? jn : PAL.find(p => p[0] === jn)[1];
  const pals = go === "*" ? null : go;
  const mine = st.items.filter(i => !i.busy && near(col(i.color)).ja !== base && (pals ? pals.includes(near(col(i.color)).ja) : true)).slice(0, 5);
  const list = pals ? pals.map(nameOf).join(J ? "・" : ", ") : "";
  const text = pals ? (J ? `${base}には、${list}がよく合います。` : `${cap(hit[1])} goes well with ${list}.`) : (J ? `${base}は、ほとんどどの色とも合う万能色です。迷ったら、紺やベージュと合わせると失敗しません。` : `${cap(hit[1])} goes with almost anything. When in doubt, pair it with navy or beige.`);
  const extra = !near(hit[2]).n ? (J ? "\n色のある服は、ほかを白・黒・グレーなどにして1点だけにすると、まとまります。" : "\nWith a colorful piece, keep the rest neutral so it's the only one.") : "";
  return { text: text + extra + (mine.length ? (J ? "\nあなたのクローゼットだと、このあたりが合わせやすいです。" : "\nFrom your closet, these pair easily.") : ""), look: mine.length ? { ids: mine.map(i => i.id), only: true } : null };
}
// おしゃれの悩み・お手入れ
const TIPS = [
  [/清潔感|せいけつ|clean look|look neat/i, "清潔感は、服の値段より手入れで決まります。\n・シワをのばす\n・白い服と靴のよごれを落とす\n・サイズが合っているものを着る\nこの3つだけで、ぐっと変わります。", "Looking neat comes from care, not price.\n- Smooth out wrinkles\n- Keep whites and shoes clean\n- Wear the right size\nThose three change a lot.", ["shirt", "sneakers"]],
  [/背.*高く|脚.*長く|足.*長く|スタイル.*よく|taller|longer legs/i, "縦長に見せるコツです。\n・上と下の色を近くする（同じ色や同じ濃さ）\n・トップスは前だけパンツに入れる\n・靴とパンツの色をそろえる\n・羽織りは前を開けて、縦の線をつくる", "To look taller:\n- Keep top and bottom close in color\n- Tuck just the front of your top\n- Match shoes to trousers\n- Wear your layer open for a long vertical line", ["trousers", "jeans", "jacket"]],
  [/すっきり見|細く見|着やせ|look slimmer|streamline/i, "すっきり見せるコツです。\n・ボトムスを濃い色にする\n・羽織りの前を開けて、縦の線をつくる\n・首元が少しあいた服を選ぶ\n・大きすぎず、小さすぎないサイズを着る", "For a streamlined look:\n- Go darker on the bottom\n- Wear your layer open for a vertical line\n- Pick a slightly open neckline\n- Choose a size that's neither baggy nor tight", ["jacket", "cardigan"]],
  [/大人っぽ|落ち着いて見|grown-?up|mature/i, "大人っぽく見せるには、色を3色までにして、白・黒・ネイビー・ベージュを中心にします。シャツやジャケットなど、えりのある服を1つ入れると一気に変わります。", "To look more grown-up, stick to three colors, mostly white, black, navy and beige. One collared piece, like a shirt or jacket, changes everything.", ["shirt", "blazer", "jacket"]],
  [/かわいく|やさしい印象|やわらか|softer|cute/i, "やさしい印象にするには、ベージュ・ピンク・水色などのやわらかい色や、ニットのようなふんわりした素材が効きます。黒は小物だけにすると軽く見えます。", "For a softer look, try beige, pink or light blue, and fluffy textures like knits. Keep black to accessories.", ["sweater", "cardigan", "skirt"]],
  [/垢抜け|あかぬけ|おしゃれに見|おしゃれになりたい|look stylish|more stylish/i, "おしゃれに見えるいちばんの近道です。\n・全身の色を3色まで\n・1点だけ「主役」を決める（色・柄・形のどれか）\n・すそ・そで・えりを整える（まくる、入れる、立てる）\n「整える」だけで、同じ服でもちがって見えます。", "Fastest route to looking stylish:\n- Three colors max\n- Pick one star piece (color, pattern or shape)\n- Fix the details: roll hems, tuck, set the collar\nSame clothes, different look.", null],
  [/着回し|服が少な|少ない服|服.*足りな|capsule|mix and match/i, "少ない服で着回すコツは、白・黒・ネイビー・ベージュ・デニムなど、合わせやすい色を中心に持つことです。その上で色のある服を1〜2枚足すと、組み合わせが一気に増えます。「診断」のページで、あと何を足すと何通り増えるかも見られます。", "To stretch a small closet, build around easy colors: white, black, navy, beige, denim. Add one or two colorful pieces and your combos jump. The Style type page shows what to add and how many outfits it unlocks.", null],
  [/シワ|しわ|wrinkle/i, "シワ対策です。\n・洗ったらすぐ干して、手でパンパンたたいてのばす\n・ハンガーにかけて、お風呂場の湯気に当てる\n・前の日の夜にかけておく\nアイロンがなくても、かなりのびます。", "Fighting wrinkles:\n- Hang right after washing and smooth with your hands\n- Hang it in a steamy bathroom\n- Hang tomorrow's outfit the night before\nWorks well even without an iron.", null],
  [/毛玉|pilling|pills/i, "毛玉は、裏返して洗濯ネットに入れて洗うと、できにくくなります。できてしまったら、ひっぱらずに毛玉取りやハサミでそっと切りましょう。", "Wash knits inside out in a laundry net to prevent pilling. If they appear, snip or shave them off instead of pulling.", ["sweater"]],
  [/洗濯|縮|shrink|wash/i, "服の内側のタグに洗い方のマークがあります。ニットやウールは縮みやすいので、ネットに入れて「手洗い」や「おしゃれ着」コースで。乾燥機は使わないのが安心です。", "Check the care tag inside. Knits and wool shrink easily: use a net and a gentle or hand-wash cycle, and skip the dryer.", null],
  [/黄ばみ|白.*(汚れ|よごれ)|yellow stain/i, "白い服のよごれは、時間がたつほど落ちにくくなります。えりやわきは、洗う前に洗剤を直接つけて少しおいてから洗うと落ちやすいです。", "Stains on whites set over time. Rub detergent straight onto collars and underarms, wait a bit, then wash.", ["tshirt", "shirt"]],
  [/季節の変わり目|寒暖差|朝晩|temperature swing/i, "朝と昼で気温がちがう日は、さっと脱ぎ着できる羽織りが主役です。カーディガンやジャケットを1枚持っておくと、1日中ちょうどよく過ごせます。", "On days with big temperature swings, an easy layer is key. One cardigan or jacket keeps you comfortable all day.", ["cardigan", "jacket"]],
  [/重ね着|レイヤード|layer/i, "重ね着のコツは、内側を薄く、外側を厚くすること。すそから中の服が少し見えると、こなれた感じになります。", "Layer thin under thick. A little of the inner layer showing at the hem looks effortless.", ["shirt", "sweater", "cardigan"]],
  [/配色|色の合わせ方|色の組み合わせ|color combo|match colou?rs/i, "配色の基本です。\n・3色まで\n・色のある服は1点だけ\n・迷ったら白・黒・ネイビー・ベージュ・グレーと合わせる\n・靴とバッグの色をそろえるとまとまる", "Color basics:\n- Three colors max\n- One colorful piece\n- When unsure, pair with white, black, navy, beige or grey\n- Matching shoes and bag pulls it together", null],
  [/似合う色|パーソナルカラー|personal colou?r|colors suit me/i, "似合う色を知る簡単な方法です。明るい場所で、真っ白な紙と、少しクリーム色の紙を顔の下に当ててみてください。真っ白で顔が明るく見えれば青みのある色（ネイビー・グレー・ピンク）、クリーム色で明るく見えれば黄みのある色（ベージュ・キャメル・カーキ）が得意なことが多いです。", "A quick test: in daylight, hold pure white paper, then cream paper, under your face. If pure white brightens you, cool colors (navy, grey, pink) tend to suit you; if cream does, warm ones (beige, camel, khaki).", null],
  [/靴.*(選|合わせ)|どの靴|which shoes/i, "靴選びの目安です。\n・きちんとした日は革靴\n・たくさん歩く日はスニーカー\n・雨の日はブーツ\n・迷ったら、パンツかバッグと色をそろえる", "Shoe rules of thumb:\n- Dressy day: leather shoes\n- Lots of walking: sneakers\n- Rain: boots\n- Unsure: match your trousers or bag", ["sneakers", "leather", "boots"]],
  [/小物|アクセ|accessor/i, "小物は「1点だけ足す」がコツです。シンプルな服に、色のあるバッグやキャップを1つ足すだけで、写真映えがぐっと上がります。", "With accessories, add just one. A colorful bag or cap on a simple outfit makes photos pop.", ["bag", "cap", "scarf"]],
  [/オーバーサイズ|サイズ感|大きめ|oversized|fit/i, "大きめの服を着るときは、どこか1か所を細くするのがコツです。上が大きいなら下は細め、下が太いなら上はコンパクトに。", "With oversized pieces, keep one part slim: big top, slim bottom, or wide bottom, compact top.", null],
  [/節約|安く|お金をかけず|budget|cheap/i, "お金をかけずにおしゃれに見せるなら、新しい服を買う前に、今の服の組み合わせを増やすのがいちばんです。「診断」のページで、今の服で何通り組めるかを見てみてください。", "The cheapest way to look good is more combos from what you own. The Style type page shows how many outfits you already have.", null]
];
function tipOf(q) { const x = TIPS.find(t => t[0].test(q)); if (!x) return null; const J = ja(); const mine = x[3] ? st.items.filter(i => !i.busy && x[3].includes(i.kind)).slice(0, 4) : []; return { text: J ? x[1] : x[2], look: mine.length ? { ids: mine.map(i => i.id), only: true } : null }; }
// クローゼットの中身
function invAnswer() {
  const J = ja(), its = st.items.filter(i => !i.busy);
  if (!its.length) return J ? "クローゼットはまだ空です。下のクローゼットに服を入れてください。" : "Your closet is empty. Add clothes below.";
  const per = CATS.map(c => [c, its.filter(i => i.cat === c).length]).filter(x => x[1]);
  const fam = { m: 0, n: 0, e: 0, c: 0 }; its.forEach(i => fam[near(col(i.color)).fam]++);
  const top = Object.keys(fam).sort((a, b) => fam[b] - fam[a])[0];
  const famN = J ? { m: "白・黒・グレー", n: "ネイビー系", e: "ベージュ・茶色系", c: "色のある服" } : { m: "white, black and grey", n: "navy tones", e: "beige and brown tones", c: "colorful pieces" };
  const n = diagnose()?.combos || 0;
  return J ? `今、${its.length}点の服があります。\n${per.map(([c, k]) => `${t(c)} ${k}点`).join("・")}\nいちばん多いのは${famN[top]}です。この服で、${n}通りのコーデが組めます。`
    : `You have ${its.length} pieces.\n${per.map(([c, k]) => `${t(c)} ${k}`).join(" · ")}\nMostly ${famN[top]}. That makes ${n} outfits.`;
}
function intentOf(q) {
  if (/荷造り|荷物|パッキング|\d+泊|packing|pack for/i.test(q)) return "pack";
  if (/買うべき|買おうか|買っていい|買ってもいい|迷って.*買|should i buy|worth buying/i.test(q)) return "bcheck";
  if (/好きな|嫌いな|きらいな|どう思う|知ってる|教えて.*(話|こと)|favou?rite|do you (like|know|think)/i.test(q) && !/着|服|コーデ|色|wear|outfit|colou?r/i.test(q)) return "other";
  if (lastQ && REFINE.test(q) && occOf(q) == null && !/天気|タイプ|weather/i.test(q)) return "refine";
  if (lastQ && /別の|べつの|ほか|他の|違う|ちがう|もう一|もういっこ|もう1|another|other|different|else/i.test(q) && !/タイプ|天気/.test(q)) return "again";
  if (/似合う色|パーソナルカラー|イエベ|ブルベ|personal colou?r|colou?rs suit me/i.test(q)) return "pc";
  if (/着てない|着ていない|眠って|出番がない|最近着て|しばらく着|haven't worn|not worn|unworn/i.test(q)) return "sleep";
  if (lastQ && /(これ|それ|今日).*(着た|着ました|着ていく|着て行く)|wore (it|this)|wearing (it|this)/i.test(q)) return "worn";
  if (/トレンド|流行|はやり|今っぽ|今年っぽ|旬の|trend|in style|in fashion/i.test(q)) return "trend";
  if (tipOf(q)) return "tip";
  if (/何色|色.*合う|合う色|colou?r.*(go|match)|goes with.*colou?r/i.test(q) && COLKW.some(([, re]) => re.test(q)) && !Object.keys(KW).some(k => KW[k].test(q))) return "color";
  if (/何がある|何枚|何着(?!る|て|よう|れ|たら|ていく|ていこう)|何点|持ってる服|持っている服|クローゼットの中|一覧|what do i (have|own)|how many/i.test(q)) return "inv";
  if (/買(?!い物)|足す|足し|欲しい|ほしい|足りない|buy|shop|missing|should i get/i.test(q)) return "buy";
  if (/(いちばん|一番|最も).*(使|活躍)|活躍|着回し.*(服|アイテム)|most useful|hardest-working|best piece/i.test(q)) return "star";
  if (/タイプ|診断|系統|似合う系|style type|my style/i.test(q)) return "type";
  if (/天気|気温|weather|forecast/i.test(q) && !/着|コーデ|服|wear|outfit/i.test(q)) return "wx";
  if (occOf(q) != null || anchorOf(q) || /着る|着て|着よう|着れ|着たら|コーデ|服|合う|合わせ|何着|なに着|格好|かっこう|恰好|outfit|wear|match|look|dress for|寒|暑|雨|明日|今日/i.test(q)) return "look";
  if (/こんにち|こんばん|おはよ|はじめまして|やあ|よろしく|hello|^hi\b|^hey/i.test(q)) return "hi";
  if (/ありがと|サンキュー|助か|thank/i.test(q)) return "thx";
  return "other";
}
const pick = a => a[Math.floor(Math.random() * a.length)];
const dayWord = r => r.day == null || r.day === 0 ? (ja() ? "今日" : "today") : r.day === 1 ? (ja() ? "明日" : "tomorrow") : r.d ? fmtDay(r.d.date) : "";
function helloText() { const p = prof(), h = helloText0(); if (!p.name) return h; return ja() ? h.replace(/^こんにちは！/, `こんにちは、${p.name}さん！`) : h.replace(/^Hi!/, `Hi ${p.name}!`); }
function helloText0() {
  const J = ja(), d = wxToday, loc = st.loc;
  if (d && loc) return J ? `こんにちは！今日の${loc.name}は${t("wx")[wxType(d.code)]}、最高${deg(d.max)}・最低${deg(d.min)}です。「今日なに着る？」と聞いてくれれば、天気に合わせてすぐ選びます。` : `Hi! ${loc.name} today: ${t("wx")[wxType(d.code)].toLowerCase()}, ${deg(d.max, false)} / ${deg(d.min, false)}. Ask "what should I wear today?" and I'll match the weather.`;
  return t("chHello");
}
function lookAnswer(r, mode, did) {
  const J = ja(), out = { text: "", look: null, acts: [] };
  const has = c => st.items.some(i => i.cat === c && !i.busy);
  if (!(has("onepiece") || (has("top") && has("bottom")))) { out.text = t("need"); return out; }
  const res = buildLook({ ...r, prevIds: mode === "again" ? lastQ.ids : null }) || buildLook({ ...r, must: null }) || buildLook({ ...r, must: null, exclude: [] });
  if (!res) { out.text = t("need"); return out; }
  const ex = explain(res.c, res.ctx);
  if (r.ev && r.ev.ja === "お葬式") ex.title = J ? "落ち着いた、お葬式の装い" : "Quiet funeral look";
  else if (r.ev && r.ev.ja) ex.title = ex.title.replace(t("occW")[r.occ], J ? r.ev.ja : r.ev.en.replace(/^(a|an|the) /, ""));
  const ids = res.c.slice().sort((a, b) => ORDER[a.cat] - ORDER[b.cat]).map(i => i.id), rate = rateLook(res.c, res.ctx);
  lastQ = { r, ids };
  const wx = r.d ? `${t("wx")[wxType(r.d.code)]}・${deg(r.tp)}` : `${deg(r.tp)}`;
  const place = r.ev && r.ev.ja ? (J ? r.ev.ja : r.ev.en) : t("occW")[r.occ];
  let lead;
  if (mode === "again") lead = pick(J ? ["では、こちらはどうでしょう。", "ちがう組み合わせも作ってみました。", "こういうのもありです。"] : ["How about this one instead?", "Here's a different take.", "This works too."]);
  else if (mode === "refine") lead = did.length ? (J ? `了解です。${did.join("・")}にしてみました。` : `Got it, made it ${did.join(", ")}.`) : (J ? "少し変えてみました。" : "I tweaked it a little.");
  else lead = J ? pick([`${dayWord(r)}の${place}（${wx}）なら、これがおすすめです。`, `${dayWord(r)}の${place}（${wx}）は、これでいきましょう。`, `${dayWord(r)}の${place}（${wx}）に合わせて選びました。`]) : `${cap(dayWord(r))}, ${place} (${wx}): here's my pick.`;
  const miss = r.missing && mode === "look" ? (J ? `クローゼットに${r.missing}がなかったので、手持ちの服で選びました。` : `There's no ${r.missing} in your closet, so I used what you have.`) + "\n" : "";
  const evTip = r.ev && mode === "look" ? (J ? r.ev.tipJ : r.ev.tipE) : "";
  out.text = `${miss}${lead}\n${J ? "「" + ex.title + "」" : "“" + ex.title + "”"}\n${ex.why}${evTip ? "\n" + evTip : ex.tip ? "\n" + ex.tip : ""}`;
  out.look = { ids, occ: r.occ, tp: r.tp, wx: r.d ? { code: r.d.code } : null, date: r.d && r.day ? r.d.date : undefined, rain: !!res.ctx.rain, rate, ...ex };
  out.acts = ["share", "open", "again"];
  if (r.missing && mode === "look") out.buyQ = r.missQ; else if (ex.buyQ) out.buyQ = ex.buyQ;
  return out;
}
function ruleAnswer(q, intent) {
  const J = ja(), out = { text: "", look: null, acts: [] };
  if (intent === "look") return lookAnswer(lookReq(q), "look");
  if (intent === "again") return lookAnswer({ ...lastQ.r, again: true }, "again");
  if (intent === "refine") { const { r, did } = refineReq(q); return lookAnswer(r, "refine", did); }
  if (intent === "trend") return trendAnswer();
  if (intent === "tip") return { ...tipOf(q), acts: [] };
  if (intent === "worn") { markWorn(lastQ.ids); const sk = streak().n; return { text: (sk > 1 ? (J ? `${sk}日連続です！ ` : `${sk}-day streak! `) : "") + (J ? "記録しました！「診断」のページで、よく着る服と、しばらく着ていない服が見られます。" : "Logged! The Style type page shows your most-worn and sleeping pieces."), acts: ["dx"] }; }
  if (intent === "sleep") {
    const log = st.log || [], last = {}; log.forEach(x => x.ids.forEach(id => { if (!last[id] || x.d > last[id]) last[id] = x.d; }));
    const items = st.items.filter(i => !i.busy && i.cat !== "acc" && i.cat !== "shoes");
    if (!log.length) return { text: J ? "まだ着た記録がありません。コーデを着た日に「今日これを着た」を押すか、ここで「これ着た」と送ってくれれば、しばらく着ていない服が分かるようになります。" : "No wear log yet. Tap \"I wore this today\" on days you wear a look, or tell me \"I wore this\", and I'll spot the sleeping pieces.", acts: [] };
    const sl = items.map(i => [i, last[i.id] ? daysAgo(last[i.id]) : 999]).sort((x, y) => y[1] - x[1]).filter(x => x[1] >= 14);
    if (!sl.length) return { text: J ? "ここ2週間で、ほとんどの服を着ています。すばらしい着回しです！" : "You've worn almost everything in the last two weeks. Great rotation!", acts: [] };
    const w = sl[0][0], res = lookAnswer({ ...lookReq(""), must: w.id }, "look");
    res.text = (J ? `しばらく着ていないのは「${nm(w)}」${sl[0][1] < 999 ? `（${sl[0][1]}日前）` : "（記録なし）"}です。これを使ったコーデを作りました。\n` : `Your sleepiest piece is the ${nm(w).toLowerCase()}${sl[0][1] < 999 ? ` (${sl[0][1]} days)` : " (never logged)"}. Here's a look built around it.\n`) + res.text.split("\n").slice(1).join("\n");
    return res;
  }
  if (intent === "pc") {
    if (!st.pc) return { ...(tipOf(q) || { text: "" }), text: (tipOf(q)?.text || "") + (J ? "\n「診断」のページで、自撮りを使ったパーソナルカラー診断もできます。" : "\nYou can also take the selfie-based personal color test on the Style type page."), acts: ["pc"] };
    const S = SEASONS[st.pc], cl = pcClothes(st.pc);
    return { text: J ? `あなたは「${S.ja}」です。${S.subJ}。\n${S.dJ}\n${S.tipJ}` : `You're a ${S.en}. ${S.subE}.\n${S.dE}\n${S.tipE}`, look: cl.good.length ? { ids: cl.good.map(i => i.id), only: true } : null, acts: ["pc"] };
  }
  if (intent === "color") return { ...colorAnswer(q), acts: [] };
  if (intent === "inv") { out.text = invAnswer(); return out; }
  if (intent === "pack") { out.text = J ? "旅行の荷物は「1週間」のページで作れます。行き先と日数を入れると、現地の天気に合わせて、少ない服で毎日のコーデを組み、持ち物リストにします。" : "Make a packing list on the Week page. Enter where and how long, and I'll plan each day for the forecast with as few clothes as possible."; out.acts = ["pack"]; return out; }
  if (intent === "bcheck") { out.text = J ? "迷っている服は「買う前チェック」で調べられます。写真を撮るだけで、手持ちの服と何通り組めるか、似た服をもう持っていないかが分かります。" : "Try the before-you-buy check. Snap the item and you'll see how many outfits it adds and whether you already own something similar."; out.acts = ["bcheck"]; return out; }
  if (intent === "buy" || intent === "star" || intent === "type") {
    const d = diagnose();
    if (!d) { out.text = t("need"); return out; }
    if (intent === "buy") { out.text = d.add ? (J ? `いちばんのおすすめは「${d.add.name}」です。足すだけで、組み合わせが${d.add.more}通り増えます。\nでも、まずは今の服で組める${d.combos}通りを楽しむのもありです。` : `My top pick is ${d.add.name.toLowerCase()}. It adds ${d.add.more} new outfits.\nThough your current ${d.combos} outfits are worth exploring first.`) : (J ? "今の服でじゅうぶん着回せています。" : "Your closet already works well."); out.buyQ = d.add?.q; out.add = d.add?.item; }
    if (intent === "star") { out.text = d.star ? (J ? `いちばん活躍するのは「${nm(d.star)}」です。今の服で${d.combos}通りのコーデが組めて、その多くに入っています。` : `Your hardest-working piece is the ${nm(d.star).toLowerCase()}. It's in many of your ${d.combos} outfits.`) : "—"; if (d.star) out.look = { ids: [d.star.id], only: true }; }
    if (intent === "type") { const ty = TYPES[d.type]; out.text = J ? `あなたは「${ty[0]}」タイプです。${ty[2]}\n${ty[4]}` : `You're a ${ty[1]}. ${ty[3]}\n${ty[5]}`; out.acts = ["dx"]; }
    return out;
  }
  if (intent === "wx") {
    if (!st.days || !st.loc) { out.text = J ? "場所がまだわかりません。下のボタンで現在地を使うか、「今日」のページで都市名を入れてください。" : "I don't know where you are yet. Use your location below, or type a city on the Today page."; out.acts = ["here"]; return out; }
    out.text = st.days.slice(0, 3).map((d, n) => `${n === 0 ? (J ? "今日" : "Today") : n === 1 ? (J ? "明日" : "Tomorrow") : fmtDay(d.date)}：${t("wx")[wxType(d.code)]} ${deg(d.max, false)} / ${deg(d.min, false)}${d.pop >= 30 ? (J ? `（雨 ${d.pop}%）` : ` (rain ${d.pop}%)`) : ""}`).join("\n") + "\n" + (J ? `（${st.loc.name}）「明日の服は？」と聞いてくれれば、天気に合わせて選びます。` : `(${st.loc.name}) Ask "what should I wear tomorrow?" and I'll match the forecast.`);
    return out;
  }
  if (intent === "hi") { out.text = J ? (/おはよ/.test(q) ? "おはようございます！" : /こんばん/.test(q) ? "こんばんは！" : "") + helloText().replace(/^こんにちは！/, (/おはよ|こんばん/.test(q) ? "" : "こんにちは！")) : helloText(); return out; }
  if (intent === "thx") { out.text = pick(J ? ["どういたしまして！また迷ったら、いつでも聞いてください。", "よかったです！いってらっしゃい。", "どういたしまして。コーデを画像で保存しておくと、あとで見返せますよ。"] : ["Anytime! Ask whenever you're stuck.", "Glad it helped. Have a great day!", "You're welcome. Save the look as an image to find it later."]); return out; }
  out.text = J ? "ごめんなさい、それはまだわかりません。服のことなら答えられます。たとえば「ライブに行く服は？」「ネイビーに合う色は？」「清潔感を出すには？」と聞いてみてください。" + (llmState === "ready" ? "" : "\n服以外の話もしたいときは、上の「なんでも話せるAI」を使ってください。")
    : "Sorry, I can't answer that yet. I'm good with clothes: try \"what should I wear to a concert?\", \"what goes with navy?\" or \"how do I look neater?\"" + (llmState === "ready" ? "" : "\nFor anything else, turn on the Chat-anything AI above.");
  return out;
}

/* なんでも話せるAI */
function llmLoad() {
  if (llmState === "loading" || llmState === "ready") return;
  llmState = "loading"; st.llmOn = true; save(); renderLLM();
  if (!chatW) {
    try { chatW = new Worker("llm.js", { type: "module" }); } catch (e) { llmState = "fail"; renderLLM(); return; }
    chatW.onmessage = ({ data }) => {
      if (data.type === "prog") { $("chprog").hidden = false; $("chprog").firstElementChild.style.width = Math.max(2, data.p) + "%"; $("chllmst").textContent = `${t("chLoading")} ${Math.round(data.loaded / 1e6)} / ${Math.round(data.total / 1e6)} MB`; }
      else if (data.type === "ready") { llmState = "ready"; renderLLM(); }
      else if (data.type === "error" && data.id == null) { llmState = "fail"; st.llmOn = false; save(); renderLLM(); }
      else if (chatW.onTok) chatW.onTok(data);
    };
    chatW.onerror = () => { llmState = "fail"; st.llmOn = false; save(); renderLLM(); };
  }
  chatW.postMessage({ type: "load" });
}
function renderLLM() {
  const s = llmState, box = $("chllm");
  box.dataset.s = s;
  $("chllmst").textContent = s === "ready" ? t("chReady") : s === "loading" ? t("chLoading") : s === "fail" ? t("chFail") : t("chLLMNote");
  $("chload").hidden = s === "ready" || s === "loading";
  $("choff").hidden = s !== "ready";
  if (s !== "loading") $("chprog").hidden = true;
}
function closetText() {
  const its = st.items.filter(i => !i.busy).slice(0, 36);
  return its.map(i => `- ${nm(i)}（${t(i.cat)}）`).join("\n");
}
function sysPrompt(rule) {
  const J = ja(), d = st.days && st.days[0];
  const wx = d && st.loc ? (J ? `今日の天気（${st.loc.name}）：${t("wx")[wxType(d.code)]}、最高${deg(d.max)}、最低${deg(d.min)}` : `Today's weather (${st.loc.name}): ${t("wx")[wxType(d.code)]}, high ${deg(d.max)}, low ${deg(d.min)}`) : "";
  const base = J ? `あなたは「CLOSET.AI」のAIスタイリストです。明るく、やさしい日本語で、短く（3文くらい）答えます。むずかしい言葉や、たとえ話・詩のような言い方は使いません。服の話では、色の相性・きちんと感・気温など、具体的な理由を言います。\nユーザーの手持ちの服：\n${closetText()}\n${wx}\n手持ちにない服を、持っているように言ってはいけません。`
    : `You are the AI stylist inside CLOSET.AI. Reply in friendly, simple English in about 3 sentences. No metaphors or poetic language; give concrete reasons (color match, dressiness, temperature).\nThe user's closet:\n${closetText()}\n${wx}\nNever pretend the user owns clothes that aren't listed.`;
  if (!rule || !rule.look || rule.look.only) return base + (rule && rule.text ? (J ? `\n参考情報：${rule.text}` : `\nFacts to use: ${rule.text}`) : "");
  const names = rule.look.ids.map(byId).filter(Boolean).map(nm).join(J ? "、" : ", ");
  return base + (J ? `\nコーデ係がこの組み合わせを選びました：${names}。\n選んだ理由：${rule.look.why}\nこのコーデをすすめる返事を書いてください。服の名前を使って、なぜ合うのかを伝えます。`
    : `\nThe outfit engine picked: ${names}.\nWhy: ${rule.look.why}\nWrite a reply recommending this outfit, naming the pieces and why they work.`);
}

/* 画面 */
function chatPush(m) { st.chat = (st.chat || []).concat(m).slice(-30); save(); }
function rateHtml(r) {
  const row = (k, v) => `<div class="rrow"><span>${t(k)}</span><i><b style="width:${v}%"></b></i><em>${v}</em></div>`;
  return `<div class="rate"><div class="rtot"><small>${t("rTotal")}</small><b>${r.total}</b><small>${t("rPts")}</small></div><div class="rbars">${row("rColor", r.color)}${row("rScene", r.scene)}${row("rTemp", r.temp)}</div></div>`;
}
function bubble(m, n) {
  if (m.role === "me") return `<div class="msg me">${esc(m.text)}</div>`;
  const its = m.look ? m.look.ids.map(byId).filter(Boolean) : [];
  const add = m.add ? `<div class="it"><div class="ph">${svgArt(m.add)}</div></div>` : "";
  const q = m.buyQ ? encodeURIComponent(m.buyQ) : "";
  const shops = q ? `<div class="shops"><a href="https://www.amazon.${ja() ? "co.jp" : "com"}/s?k=${q}" target="_blank" rel="noopener">Amazon${t("findAt")}</a>${ja() ? `<a href="https://search.rakuten.co.jp/search/mall/${q}/" target="_blank" rel="noopener">楽天${t("findAt")}</a>` : ""}</div>` : "";
  const act = { share: `<button class="btn go" type="button" data-ch="share" data-n="${n}">${t("saveImg")}</button>`, open: `<button class="btn" type="button" data-ch="open" data-n="${n}">${t("chOpen")}</button>`, again: `<button class="btn" type="button" data-ch="again">${t("again")}</button>`, dx: `<button class="btn" type="button" data-ch="dx">${t("chDx")}</button>`, here: `<button class="btn" type="button" data-ch="here">${t("here")}</button>`, pc: `<button class="btn" type="button" data-ch="pc">${ja() ? (st.pc ? "診断を見る" : "診断してみる") : (st.pc ? "See result" : "Take the test")}</button>`, pack: `<button class="btn go" type="button" data-ch="pack">${t("pkTitle")}</button>`, bcheck: `<button class="btn go" type="button" data-ch="bcheck">${t("byTitle")}</button>` };
  return `<div class="msg ai${m.llm ? " llm" : ""}"><div class="who"><i class="chdot"></i>${m.llm ? t("chLLMName") : t("chName")}</div><div class="tx">${esc(m.text) || '<span class="typing"><i></i><i></i><i></i></span>'}</div>${m.look && m.look.rate ? rateHtml(m.look.rate) : ""}${its.length || add ? `<div class="chlook">${its.map(i => `<div class="it"><div class="ph${phc(i)}">${art(i)}</div><span>${esc(nm(i))}</span></div>`).join("")}${add}</div>` : ""}${shops}${m.acts && m.acts.length ? `<div class="acts">${m.acts.map(a => act[a] || "").join("")}</div>` : ""}</div>`;
}
function renderChat(scroll) {
  const log = $("chlog"), msgs = st.chat && st.chat.length ? st.chat : [{ role: "ai", text: helloText() }];
  log.innerHTML = msgs.map(bubble).join("");
  const lastM = msgs[msgs.length - 1], follow = lastM && lastM.role === "ai" && lastM.look && !lastM.look.only && lastQ;
  $("sugg").innerHTML = (follow ? t("chFollow") : t("chSugg")).map(s => `<button type="button" class="chip">${esc(s)}</button>`).join("");
  $("chclr").hidden = !(st.chat && st.chat.length);
  if (scroll !== false) log.scrollTop = log.scrollHeight;
}
async function ask(q) {
  q = q.trim(); if (!q || chatBusy) return;
  chatBusy = true; $("chsend").disabled = true; $("chin").value = "";
  chatPush({ role: "me", text: q });
  const intent = intentOf(q), rule = ruleAnswer(q, intent);
  const fashion = intent !== "other" && intent !== "hi" && intent !== "thx";
  const useLLM = llmState === "ready" && chatW && !fashion;
  if (!useLLM) {
    renderChat(); await new Promise(r => setTimeout(r, still ? 30 : 450));
    chatPush({ role: "ai", ...rule }); renderChat();
    chatBusy = false; $("chsend").disabled = false; return;
  }
  const msg = { role: "ai", llm: true, text: "", look: fashion ? rule.look : null, acts: fashion ? rule.acts : [], buyQ: fashion ? rule.buyQ : undefined, add: fashion ? rule.add : undefined };
  st.chat = (st.chat || []).concat(msg).slice(-30); renderChat();
  const hist = st.chat.slice(-5, -1).filter(m => m.text).map(m => ({ role: m.role === "me" ? "user" : "assistant", content: m.text }));
  const id = ++chatSeq, tx = () => $("chlog").querySelector(".msg.ai:last-child .tx");
  $("chstop").hidden = false;
  await new Promise(res => {
    chatW.onTok = data => {
      if (data.id !== id) return;
      if (data.type === "tok") { msg.text += data.t; const el = tx(); if (el) el.textContent = msg.text; $("chlog").scrollTop = $("chlog").scrollHeight; }
      if (data.type === "done") {
        msg.text = (data.text || msg.text).trim();
        const its = msg.look && !msg.look.only ? msg.look.ids.map(byId).filter(Boolean) : [];
        const said = its.some(i => msg.text.includes(kindOf(i).ja) || msg.text.toLowerCase().includes(kindOf(i).en.toLowerCase()) || msg.text.includes(nm(i)));
        if (!msg.text || (its.length && !said)) { msg.text = rule.text; msg.llm = false; }
        res();
      }
      if (data.type === "error") { msg.text = msg.text.trim() || rule.text; msg.llm = false; res(); }
    };
    chatW.postMessage({ type: "gen", id, messages: [{ role: "system", content: sysPrompt(fashion ? rule : null) }, ...hist], max: 220 });
  });
  chatW.onTok = null; $("chstop").hidden = true;
  save(); renderChat();
  chatBusy = false; $("chsend").disabled = false;
}

/* ---------- はじめての案内（ようこそ → 実際にさわる5ステップ → できること） ---------- */
const GSTEPS = [
  { tab: "today", sel: "#gen", wait: "#gen", k: 1 },
  { tab: "today", sel: "#stage", k: 2 },
  { tab: "today", sel: "#occ", k: 3 },
  { tab: null, sel: '.tabs [data-tab="chat"]', k: 4 },
  { tab: null, sel: ".addtile", k: 5 }
];
let gi = -1, graf = 0, gwaitFn = null;
const gel = id => $(id) || (() => { const d = document.createElement("div"); d.id = id; document.body.appendChild(d); return d; })();
function guideWelcome() {
  const J = ja(), w = gel("gwel");
  w.className = "gsheet"; w.hidden = false; w.onclick = e => { if (e.target === w && gi < 0) w.hidden = true; };
  w.innerHTML = `<div class="gcard glass" role="dialog" aria-modal="true" aria-labelledby="gwt">
    <div class="g3">${[1, 2, 3].map(n => `<div><i>${n}</i><b>${t("gw" + n)}</b><small>${t("gw" + n + "s")}</small></div>`).join("")}</div>
    <h2 id="gwt">${t("gwT")}</h2><p>${t("gwP")}</p>
    <div class="row"><button class="btn go" type="button" data-g="start">${t("gwGo")}</button><button class="btn" type="button" data-g="skip">${t("gwSkip")}</button></div></div>`;
  setTimeout(() => w.querySelector("[data-g=start]")?.focus(), 50);
}
function guideStart() { $("gwel") && ($("gwel").hidden = true); gi = -1; guideNext(); }
function guideEnd(done) {
  gi = -1; ["gwel", "gring", "gtip"].forEach(id => { if ($(id)) $(id).hidden = true; });
  if (gwaitFn) { gwaitFn(); gwaitFn = null; }
  st.guided = true; save();
  if (done) guideFinish();
}
function guideNext() {
  if (gwaitFn) { gwaitFn(); gwaitFn = null; }
  gi++;
  if (gi >= GSTEPS.length) { guideEnd(true); return; }
  const s = GSTEPS[gi];
  if (s.tab) { setTab(s.tab); save(); }
  const el = document.querySelector(s.sel); if (!el) { guideNext(); return; }
  el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
  const ring = gel("gring"), tip = gel("gtip");
  ring.className = "gring"; tip.className = "gtip glass"; ring.hidden = tip.hidden = true;
  tip.setAttribute("role", "dialog"); tip.setAttribute("aria-live", "polite");
  tip.innerHTML = `<div class="gtop"><small>${gi + 1} / ${GSTEPS.length}</small><span class="gdots">${GSTEPS.map((_, n) => `<i class="${n <= gi ? "on" : ""}"></i>`).join("")}</span></div><b>${t("g" + s.k + "t")}</b><p>${t("g" + s.k + "p")}</p>
    <div class="row">${s.wait ? `<span class="gtap">${t("gTap")}</span>` : ""}<button class="btn sm" type="button" data-g="skip">${t("gEnd")}</button><button class="btn sm go" type="button" data-g="next">${gi === GSTEPS.length - 1 ? t("gLast") : t("gNext")}</button></div>`;
  if (s.wait) {
    const w = document.querySelector(s.wait), h = () => setTimeout(() => { if (GSTEPS[gi] === s) guideNext(); }, 900);
    w.addEventListener("click", h, { once: true }); gwaitFn = () => w.removeEventListener("click", h);
  }
  setTimeout(() => { if (GSTEPS[gi] !== s) return; ring.hidden = tip.hidden = false; guidePlace(); }, still ? 30 : 420);
}
function guidePlace() {
  graf = 0; if (gi < 0) return;
  const el = document.querySelector(GSTEPS[gi].sel), ring = $("gring"), tip = $("gtip"); if (!el || !ring || !tip) return;
  const r = el.getBoundingClientRect(), p = 8, vw = innerWidth, vh = innerHeight;
  const top = Math.max(r.top - p, 64), bot = Math.min(r.bottom + p, vh - 8);
  Object.assign(ring.style, { left: r.left - p + "px", top: top + "px", width: r.width + p * 2 + "px", height: Math.max(0, bot - top) + "px" });
  const tw = Math.min(360, vw - 24), th = tip.offsetHeight || 180;
  tip.style.width = tw + "px";
  tip.style.left = Math.min(vw - tw - 12, Math.max(12, r.left + r.width / 2 - tw / 2)) + "px";
  let ty = bot + 14;
  if (ty + th > vh - 12) ty = top - th - 14;
  if (ty < 70) ty = vh - th - 16;
  tip.style.top = ty + "px";
}
addEventListener("scroll", () => { if (gi >= 0 && !graf) graf = requestAnimationFrame(guidePlace); }, { passive: true });
addEventListener("resize", () => { if (gi >= 0) guidePlace(); });
addEventListener("keydown", e => { if (e.key === "Escape" && (gi >= 0 || ($("gwel") && !$("gwel").hidden))) guideEnd(false); });
function guideFinish() {
  const J = ja(), w = gel("gwel");
  w.className = "gsheet"; w.hidden = false;
  const more = [["chat", "gm1"], ["buy", "gm2"], ["dx", "gm3"], ["week", "gm4"]];
  w.innerHTML = `<div class="gcard glass" role="dialog" aria-modal="true" aria-labelledby="gft">
    <span class="pill ai">${t("gfTag")}</span><h2 id="gft">${t("gfT")}</h2><p>${t("gfP")}</p>
    <div class="gmore">${more.map(([tab, k]) => `<button type="button" data-gto="${tab}"><b>${t(k)}</b><small>${t(k + "s")}</small></button>`).join("")}</div>
    <p class="gsmall">${t("gfHelp")}</p>
    <div class="row"><button class="btn go" type="button" data-g="prof">${t("pfOpen")}</button><button class="btn" type="button" data-g="shoot">${t("gfShoot")}</button><button class="btn" type="button" data-g="close">${t("gfPlay")}</button></div></div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-g],[data-gto]"); if (!b) return;
  const g = b.dataset.g;
  if (b.dataset.gto) { $("gwel").hidden = true; setTab(b.dataset.gto); save(); $("studio").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }); return; }
  if (g === "start") guideStart(); else if (g === "next") guideNext(); else if (g === "skip") guideEnd(false);
  else if (g === "close") $("gwel").hidden = true;
  else if (g === "prof") { $("gwel").hidden = true; openProf(); }
  else if (g === "shoot") { $("gwel").hidden = true; $("file").click(); }
});

/* ---------- はじめの一歩（できたことにチェックがつく） ---------- */
function starterState() {
  const own = st.items.filter(i => !i.sample && !i.busy).length;
  return [
    ["s0", !!(st.prof && st.prof.at), () => openProf()],
    ["s1", !!(st.look && !st.look.sample), () => { setTab("today"); $("gen").scrollIntoView({ block: "center" }); }],
    ["s2", own >= 3, () => $("file").click(), `${Math.min(own, 3)}/3`],
    ["s3", (st.chat || []).some(m => m.role === "me"), () => { setTab("chat"); $("chin").focus({ preventScroll: true }); $("tab-chat").scrollIntoView({ block: "start" }); }],
    ["s4", (st.log || []).length > 0, () => { setTab("today"); $("stage").scrollIntoView({ block: "center" }); }],
    ["s5", !!st.pc, () => { setTab("dx"); setTimeout(() => $("pcout").scrollIntoView({ block: "start" }), 30); }],
    ["s6", isApp() || !!st.installed, installApp]
  ];
}
let starterWas = null;
function renderStarter() {
  const box = $("starter"); if (!box) return;
  const S = starterState(), done = S.filter(x => x[1]).length, all = done === S.length;
  if (all && !st.starterDone) st.starterDone = dayStr();
  if (st.starterOff || (all && st.starterDone !== dayStr())) { box.hidden = true; return; }
  box.hidden = false;
  const pct = Math.round(done / S.length * 100);
  box.innerHTML = `<div class="sthead"><div><b>${all ? t("stAll") : t("stT")}</b><small>${all ? t("stAllP") : t("stP")}</small></div><div class="stnum"><b>${done}</b>/${S.length}</div><button type="button" class="x" id="stx" aria-label="${t("cancel")}">×</button></div>
  <div class="stbar"><i style="width:${pct}%"></i></div>
  <div class="stlist">${S.map(([k, ok, , extra], n) => `<button type="button" class="${ok ? "ok" : ""}" data-st="${n}"><i>${ok ? "✓" : n + 1}</i><span>${t(k)}${extra && !ok ? ` <em>${extra}</em>` : ""}</span></button>`).join("")}</div>`;
  if (starterWas !== null && done > starterWas) { box.classList.remove("pop"); void box.offsetWidth; box.classList.add("pop"); }
  starterWas = done;
}
$("starter")?.addEventListener("click", e => {
  if (e.target.closest("#stx")) { st.starterOff = true; save(); renderStarter(); return; }
  const b = e.target.closest("[data-st]"); if (!b) return;
  const S = starterState()[+b.dataset.st]; if (!S[1]) S[2]();
});

/* ---------- データの保存と引っ越し ---------- */
const ownCount = () => st.items.filter(i => !i.sample && !i.busy).length;
const isApp = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isAndroid = () => /Android/i.test(navigator.userAgent);
function usedPct() { try { return Math.min(100, Math.round((localStorage.getItem("closet.v5") || "").length * 2 / (5 * 1024 * 1024) * 100)); } catch (e) { return 0; } }
function sheet(html, id = "dsheet") {
  const w = gel(id); w.className = "gsheet"; w.hidden = false;
  w.innerHTML = `<div class="gcard glass" role="dialog" aria-modal="true">${html}</div>`;
  w.onclick = e => { if (e.target === w || e.target.closest("[data-close]")) w.hidden = true; };
  setTimeout(() => w.querySelector("button")?.focus(), 30);
  return w;
}
function openData() {
  const J = ja(), pct = usedPct(), last = st.backupAt ? fmtDay(st.backupAt) : null;
  sheet(`<span class="pill ai">${t("bkTag")}</span><h2>${t("bkT")}</h2><p>${t("bkP")}</p>
  <div class="bkstat"><div><small>${t("bkLast")}</small><b>${last ? esc(last) : t("bkNever")}</b></div><div><small>${t("bkNow")}</small><b>${ownCount()}${t("byPcs")} · ${(st.log || []).length}${J ? "日" : "d"}</b></div><div><small>${t("bkUse")}</small><b>${pct}%</b><span class="usebar"><i style="width:${Math.max(2, pct)}%"></i></span></div></div>
  <div class="row"><button class="btn go" type="button" id="bksave">${t("bkSave")}</button><button class="btn" type="button" id="bkload">${t("bkLoad")}</button></div>
  <div class="bkhow"><b>${t("bkMoveT")}</b><ol><li>${t("bkMove1")}</li><li>${t("bkMove2")}</li><li>${t("bkMove3")}</li></ol></div>
  ${isApp() ? `<p class="gsmall">${t("bkAppOk")}</p>` : `<div class="bkwarn"><b>${t("bkWarnT")}</b><p>${isIOS() ? t("bkWarnIOS") : t("bkWarn")}</p><button class="btn sm" type="button" id="bkinst">${t("inBtn")}</button></div>`}
  <div class="row"><button class="btn" type="button" data-close>${t("close")}</button></div>`);
  $("bksave").onclick = backupSave; $("bkload").onclick = () => $("bkfile").click();
  if ($("bkinst")) $("bkinst").onclick = installApp;
}
async function backupSave() {
  const { tab, ...rest } = st, name = `closet-ai-${dayStr()}.json`;
  const blob = new Blob([JSON.stringify({ app: "closet.ai", v: 5, at: new Date().toISOString(), data: rest })], { type: "application/json" });
  const done = () => { st.backupAt = dayStr(); st.backupN = ownCount(); save(); status(t("bkDone")); if ($("dsheet") && !$("dsheet").hidden) openData(); renderNudge(); };
  try {
    const file = new File([blob], name, { type: "application/json" });
    if ((isIOS() || isAndroid()) && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "CLOSET.AI" }); done(); return; }
  } catch (e) { if (e && e.name === "AbortError") return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000); done();
}
async function backupLoad(file) {
  if (!file) return;
  try {
    const j = JSON.parse(await file.text()), d = j && (j.data || j);
    if (!d || !Array.isArray(d.items)) throw new Error("bad");
    const have = new Set(st.items.map(i => i.id)), add = d.items.filter(i => i && i.id && i.kind && KINDS[i.kind] && !have.has(i.id) && !i.busy && !i.sample);
    if (add.length && !ownCount()) st.items = st.items.filter(i => !i.sample);
    st.items = st.items.concat(add.map(i => ({ ...i, cat: KINDS[i.kind][0] })));
    const logs = new Map((st.log || []).map(x => [x.d, x])); (d.log || []).forEach(x => { if (x && x.d && Array.isArray(x.ids) && !logs.has(x.d)) logs.set(x.d, x); });
    st.log = [...logs.values()].sort((a, b) => a.d < b.d ? -1 : 1).slice(-180);
    for (const k of ["pc", "pcConf", "loc", "wish", "guided", "occ"]) if (st[k] == null && d[k] != null) st[k] = d[k];
    st.backupAt = dayStr(); st.backupN = ownCount(); save(); all(); askPersist();
    setTimeout(() => status(t("bkLoaded").replace("{n}", add.length)), 600);
    if ($("dsheet") && !$("dsheet").hidden) openData();
  } catch (e) { status(t("bkBad")); }
}
async function askPersist() { try { if (ownCount() && navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch (e) {} }
function renderNudge() {
  const box = $("nudge"); if (!box) return;
  const n = ownCount(), stale = !st.backupAt || (daysAgo(st.backupAt) >= 14 && n > (st.backupN || 0));
  const show = n >= 3 && stale && st.nudgeOff !== dayStr();
  box.hidden = !show; if (!show) return;
  box.innerHTML = `<span class="nico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/></svg></span><p>${t("nuP").replace("{n}", n)}</p><button class="btn sm go" type="button" data-nu="save">${t("nuBtn")}</button><button class="x" type="button" data-nu="off" aria-label="${t("close")}">×</button>`;
}

/* ---------- ホーム画面に追加（アプリのように使う） ---------- */
let instEvt = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); instEvt = e; });
addEventListener("appinstalled", () => { st.installed = true; save(); status(t("inDone")); });
async function installApp() {
  if (isApp()) { status(t("inAlready")); return; }
  if (instEvt) { instEvt.prompt(); try { const r = await instEvt.userChoice; if (r.outcome === "accepted") { st.installed = true; save(); } } catch (e) {} instEvt = null; return; }
  const steps = isIOS() ? ["inI1", "inI2", "inI3"] : isAndroid() ? ["inA1", "inA2", "inA3"] : ["inD1", "inD2", "inD3"];
  sheet(`<span class="pill ai">${t("inTag")}</span><h2>${t("inT")}</h2><p>${t("inP")}</p>
  <ol class="insteps">${steps.map((k, n) => `<li><i>${n + 1}</i><span>${t(k)}</span>${n === 0 && isIOS() ? `<svg class="shareic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4l4 4"/><path d="M6 11H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1"/></svg>` : ""}</li>`).join("")}</ol>
  <p class="gsmall">${t("inWhy")}</p>
  <div class="row"><button class="btn go" type="button" id="indone">${t("inDid")}</button><button class="btn" type="button" data-close>${t("close")}</button></div>`);
  $("indone").onclick = () => { st.installed = true; save(); $("dsheet").hidden = true; status(t("inThanks")); };
}
if ("serviceWorker" in navigator && location.protocol === "https:") addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

/* ---------- 毎日：連続記録・服の固定・今日の1着 ---------- */
function streak() {
  const days = new Set((st.log || []).map(x => x.d)); let n = 0; const d = new Date();
  if (!days.has(dayStr(d))) d.setDate(d.getDate() - 1);
  while (days.has(dayStr(d))) { n++; d.setDate(d.getDate() - 1); }
  return { n, today: days.has(dayStr()) };
}
function renderStreak() {
  const el = $("streak"); if (!el) return; const s = streak();
  el.hidden = s.n < 1; el.innerHTML = `<b>${s.n}</b>${t("stkDays")}${s.today ? "" : `<small>${t("stkKeep")}</small>`}`;
}
function toggleLock(id) {
  st.lock = (st.lock || []).includes(id) ? st.lock.filter(x => x !== id) : [...(st.lock || []), id].slice(-2);
  save(); renderLook(false); status(st.lock.includes(id) ? t("lockOn") : t("lockOff"));
}
function dailyAuto() {
  const has = c => st.items.some(i => i.cat === c && !i.busy && !i.sample);
  if (!st.guided || !(has("onepiece") || (has("top") && has("bottom"))) || (st.look && st.look.day === dayStr())) return;
  gen(false, true);
}
// 最初の画面から、すぐ使い始められるボタン
function renderJump() {
  const j = $("jump"); if (!j) return;
  const back = st.guided && (ownCount() > 0 || (st.look && !st.look.sample));
  j.querySelector("span").textContent = back ? t("jumpBack") : t("jumpNew");
}
{
  let raf = 0;
  const upd = () => { raf = 0; const s = $("studio").getBoundingClientRect(), h = innerHeight;
    $("jump")?.classList.toggle("off", s.top < h * 0.9);
    $("bnav")?.classList.toggle("on", s.top < h * 0.6 && gi < 0); };
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  addEventListener("resize", upd); setTimeout(upd, 50);
}

/* ---------- 今季のトレンド（2026-27年秋冬：ファッション誌の特集をもとに） ---------- */
const TRENDS = [
  { k: ["blazer", "jacket"], ja: "テーラードジャケット", en: "Tailored jacket", pJ: "今季いちばんの主役。「クラシック回帰」の流れで、きちんとしたジャケットをデニムやスニーカーでくずすのが今っぽいです。", pE: "The star of the season. Classic is back: wear a sharp jacket down with denim or sneakers." },
  { k: ["sweater", "cardigan"], ja: "なつかしいニット", en: "Nostalgic knits", pJ: "ふわっとしたニットや、ワンポイントのあるニットが人気。昔から持っている1枚が、そのまま今っぽく見えます。", pE: "Fluffy and one-point knits are in. An old favorite looks right on trend." },
  { k: ["trousers", "chinos"], ja: "細めのパンツ", en: "Slimmer trousers", pJ: "長く続いた太いパンツから、すっきりした細めのパンツへ。ジャケットと合わせるとシャープに決まります。", pE: "After years of wide legs, slimmer trousers are back. Sharp with a jacket." },
  { k: ["coat"], ja: "ダッフルなどクラシックなコート", en: "Classic coats", pJ: "ダッフルコートのような、昔ながらのコートを今の着方で。", pE: "Traditional coats like the duffle, styled the modern way." },
  { c: ["緑", "茶色", "グレー", "赤", "えんじ"], ja: "今季の色：緑・茶色・グレー・赤", en: "Season colors: green, brown, grey, red", pJ: "グリーンとブラウンは秋冬の注目色。メンズではあざやかな赤も話題です。1点だけ差し色に使うのが簡単です。", pE: "Green and brown lead the season, and bold red stands out in menswear. Use one as an accent." }
];
const TRENDS_INTL = [
  { k: ["blazer", "jacket"], ja: "細身のテーラリング", en: "Slim tailoring", pJ: "海外のランウェイでは、すっきりした細身のジャケットが主役でした。", pE: "Slim tailoring and structured shapes ruled the Fall 2026 runways. A sharp jacket is the easiest way in." },
  { k: ["coat", "down", "jacket"], ja: "主役になるアウター", en: "Statement outerwear", pJ: "目立つアウターが今季のカギです。", pE: "Statement outerwear is the key buy of the season, often with an '80s feel." },
  { k: ["sweater", "cardigan"], ja: "定番ニット", en: "Timeless knits", pJ: "フェアアイル柄など、昔ながらのニットが人気です。", pE: "Timeless knitwear, Fair Isle included, is back. An old favorite sweater is right on trend." },
  { k: ["onepiece", "dress"], ja: "ミニマルなワンピース", en: "The minimalist dress", pJ: "シンプルなワンピースが注目されています。", pE: "The clean, minimalist dress is a key piece this season." },
  { c: ["紫", "緑", "赤", "えんじ", "黄色", "キャメル"], ja: "今季の色：紫・深い緑・黄土色・赤", en: "Season colors: purple, bottle green, ochre, red", pJ: "紫や深い緑、赤が今季の色です。", pE: "Purple, bottle green, ochre and red are the standout colors. Use one as an accent with neutrals." }
];
const trendSet = () => ja() ? TRENDS : TRENDS_INTL;
function trendAnswer() {
  const J = ja(), its = st.items.filter(i => !i.busy), TRENDS = trendSet();
  const hits = TRENDS.map(T => ({ T, items: its.filter(i => (T.k && (T.k.includes(i.kind) || T.k.includes(i.cat))) || (T.c && T.c.includes(near(col(i.color)).ja))) })).filter(x => x.items.length);
  const lines = TRENDS.slice(0, 5).map(T => `${J ? "・" : "• "}${J ? T.ja : T.en}`).join("\n");
  const head = J ? `2026-27年の秋冬は「クラシック」と「エレガンス」への回帰がキーワードです。\n${lines}` : `The Fall 2026 runways favored polished, wearable pieces over extreme trends.\n${lines}`;
  if (!hits.length) return { text: head + (J ? "\nあなたのクローゼットには、まだトレンドの服が見つかりませんでした。「買う前チェック」で、トレンドの服が手持ちに合うか調べられます。" : "\nNothing in your closet matches yet. Use Before you buy to see if a trend piece fits your wardrobe."), acts: [] };
  const best = hits[0], piece = best.items[0];
  const res = lookAnswer({ ...lookReq(""), must: piece.id }, "look");
  res.text = `${head}\n\n${J ? `あなたの「${nm(piece)}」が、まさに今季っぽい1枚です。${best.T.pJ}\nこれを主役にしたコーデです。` : `Your ${nm(piece).toLowerCase()} is right on trend. ${best.T.pE}\nHere's a look built around it.`}\n` + res.text.split("\n").slice(1).join("\n");
  return res;
}
function trendNote(ids) {
  const its = ids.map(byId).filter(Boolean), TRENDS = trendSet();
  for (const T of TRENDS) { const i = its.find(x => (T.k && T.k.includes(x.kind)) || (T.c && T.c.includes(near(col(x.color)).ja))); if (i) return (ja() ? `「${nm(i)}」は今季（2026-27秋冬）の注目。${T.pJ}` : `Your ${nm(i).toLowerCase()} is on trend for Fall 2026. ${T.pE}`); }
  return "";
}

/* ---------- 友だちと比べる（結果をリンクで送る） ---------- */
function friendLink() {
  const d = diagnose(), p = [];
  if (st.pc) p.push("pc." + st.pc); if (d) p.push("ty." + d.type);
  return location.origin + location.pathname + "?f=" + p.join("-");
}
async function shareFriend() {
  const J = ja(), url = friendLink(), S = st.pc && SEASONS[st.pc];
  const text = J ? `わたしは${S ? `「${S.ja}」` : ""}でした。あなたは？ふたりの共通の色もわかるよ #CLOSETAI` : `I'm ${S ? S.en : "done"}. What about you? See our shared colors #CLOSETAI`;
  try { if (navigator.share) { await navigator.share({ title: "CLOSET.AI", text, url }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(`${text} ${url}`); status(t("frCopied")); } catch (e) { open(`https://line.me/R/share?text=${encodeURIComponent(text + " " + url)}`, "_blank", "noopener"); }
}
function friendFromURL() {
  const m = location.search.match(/[?&]f=([a-z0-9.\-]+)/i); if (!m) return null;
  const f = {}; m[1].split("-").forEach(x => { const [k, v] = x.split("."); if (k === "pc" && SEASONS[v]) f.pc = v; if (k === "ty" && TYPES[v]) f.ty = v; });
  return f.pc || f.ty != null ? f : null;
}
function showFriend() {
  const f = friendFromURL(); if (!f) return;
  const J = ja(), F = f.pc && SEASONS[f.pc], M = st.pc && SEASONS[st.pc];
  let body = "";
  if (F && M) {
    const both = F.good.filter(c => M.good.includes(c));
    const same = f.pc === st.pc;
    body = `<div class="frpair"><div><small>${t("frThem")}</small><b>${J ? F.ja : F.en}</b><span class="frpal">${F.pal.slice(0, 4).map(c => `<i style="background:${c}"></i>`).join("")}</span></div><div><small>${t("frYou")}</small><b>${J ? M.ja : M.en}</b><span class="frpal">${M.pal.slice(0, 4).map(c => `<i style="background:${c}"></i>`).join("")}</span></div></div>
    <p>${same ? t("frSame") : t("frDiff")}</p>
    ${both.length ? `<p><b>${t("frBoth")}</b>${both.map(c => J ? c : PAL.find(p => p[0] === c)?.[1] || c).join(J ? "・" : ", ")}<br><small class="gsmall">${t("frBothP")}</small></p>` : `<p class="gsmall">${t("frNone")}</p>`}`;
  } else if (F) body = `<div class="frpair one"><div><small>${t("frThem")}</small><b>${J ? F.ja : F.en}</b><span class="frpal">${F.pal.slice(0, 4).map(c => `<i style="background:${c}"></i>`).join("")}</span></div></div><p>${t("frAsk")}</p>`;
  else body = `<p>${t("frAsk2")}</p>`;
  sheet(`<span class="pill ai">${t("frTag")}</span><h2>${t("frT")}</h2>${body}
  <div class="row">${!M ? `<button class="btn go" type="button" id="frgo">${t("frGo")}</button>` : `<button class="btn go" type="button" id="frsh">${t("frBack")}</button>`}<button class="btn" type="button" data-close>${t("close")}</button></div>`);
  if ($("frgo")) $("frgo").onclick = () => { $("dsheet").hidden = true; st.guided = true; save(); setTab("dx"); setTimeout(() => $("pcout").scrollIntoView({ block: "start" }), 50); };
  if ($("frsh")) $("frsh").onclick = shareFriend;
  history.replaceState(null, "", location.pathname);
}

/* ---------- あなたに合わせる（好みの設定） ---------- */
const PROF_STYLES = [["simple", "シンプル", "Simple"], ["smart", "きれいめ", "Smart"], ["casual", "カジュアル", "Casual"], ["street", "ストリート", "Street"], ["cute", "かわいい", "Sweet"], ["mode", "モード（黒中心）", "Mode (mostly black)"]];
const prof = () => st.prof || {};
function profCtx(ctx) {
  const p = prof(), s = p.styles || [];
  if (s.includes("smart")) ctx.target += 0.4;
  if (s.includes("casual") || s.includes("street")) ctx.target -= 0.4;
  if (s.includes("simple") || s.includes("mode")) ctx.m.calm = ctx.m.calm || !ctx.m.bright;
  if (p.temp === "cold") ctx.need += 1; else if (p.temp === "hot") ctx.need -= 1;
  return ctx;
}
function profScore(A) {
  const p = prof(); let s = 0;
  if (p.avoid && p.avoid.length) for (const a of A) if (p.avoid.includes(a.c.ja)) s -= 2.4;
  const st2 = p.styles || [];
  if (st2.includes("mode") && A.every(a => a.c.fam === "m")) s += 0.6;
  if (st2.includes("cute") && A.some(a => ["ピンク", "水色", "ミント", "ベージュ", "白"].includes(a.c.ja))) s += 0.35;
  if (st2.includes("street") && A.some(a => ["hoodie", "sneakers", "cap"].includes(a.i.kind))) s += 0.35;
  return s;
}
function openProf(fromGuide) {
  const J = ja(), p = prof();
  const chip = (name, v, on, label) => `<button type="button" class="chip" data-pf="${name}" data-v="${esc(v)}" aria-pressed="${!!on}">${label}</button>`;
  const cols = PAL.filter(x => !["白", "黒", "グレー"].includes(x[0])).slice(0, 18);
  sheet(`<span class="pill ai">${t("pfTag")}</span><h2>${t("pfT")}</h2><p>${t("pfP")}</p>
  <div class="pfsec"><b>${t("pfName")}</b><input type="text" id="pfname" maxlength="12" value="${esc(p.name || "")}" placeholder="${t("pfNamePh")}" autocomplete="off"></div>
  <div class="pfsec"><b>${t("pfWear")}</b><div class="chips">${[["m", t("pfWm")], ["w", t("pfWw")], ["any", t("pfWa")]].map(([v, l]) => chip("wear", v, p.wear === v, l)).join("")}</div></div>
  <div class="pfsec"><b>${t("pfStyle")}</b><small>${t("pfMulti")}</small><div class="chips">${PROF_STYLES.map(([v, a, b]) => chip("styles", v, (p.styles || []).includes(v), J ? a : b)).join("")}</div></div>
  <div class="pfsec"><b>${t("pfOcc")}</b><div class="chips">${t("occs").map((l, n) => chip("occ", n, (p.occ ?? -1) === n, esc(l))).join("")}</div></div>
  <div class="pfsec"><b>${t("pfTemp")}</b><div class="chips">${[["cold", t("pfCold")], ["norm", t("pfNorm")], ["hot", t("pfHot")]].map(([v, l]) => chip("temp", v, (p.temp || "norm") === v, l)).join("")}</div></div>
  <div class="pfsec"><b>${t("pfAvoid")}</b><small>${t("pfMulti")}</small><div class="chips colchips">${cols.map(c => `<button type="button" class="chip" data-pf="avoid" data-v="${c[0]}" aria-pressed="${(p.avoid || []).includes(c[0])}"><i style="background:${c[2]}"></i>${J ? c[0] : c[1]}</button>`).join("")}</div></div>
  <div class="row"><button class="btn go" type="button" id="pfsave">${t("pfSave")}</button><button class="btn" type="button" data-close>${t("close")}</button></div>`);
  const box = $("dsheet"), draft = JSON.parse(JSON.stringify(p));
  box.querySelectorAll("[data-pf]").forEach(b => b.addEventListener("click", () => {
    const k = b.dataset.pf, v = k === "occ" ? +b.dataset.v : b.dataset.v;
    if (k === "styles" || k === "avoid") { const a = new Set(draft[k] || []); a.has(v) ? a.delete(v) : a.add(v); draft[k] = [...a]; b.setAttribute("aria-pressed", a.has(v)); }
    else { draft[k] = v; box.querySelectorAll(`[data-pf="${k}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); }
  }));
  $("pfsave").onclick = () => {
    draft.name = $("pfname").value.trim().slice(0, 12); draft.at = dayStr(); st.prof = draft;
    if (draft.occ != null) st.occ = draft.occ;
    save(); box.hidden = true; all(); status(t("pfDone").replace("{n}", draft.name ? (ja() ? draft.name + "さん" : draft.name) : (ja() ? "あなた" : "you")));
  };
}

/* ---------- クローゼットの中身を分かりやすく ---------- */
const wearInfo = () => { const cnt = {}, last = {}; (st.log || []).forEach(x => x.ids.forEach(id => { cnt[id] = (cnt[id] || 0) + 1; if (!last[id] || x.d > last[id]) last[id] = x.d; })); return { cnt, last }; };
function comboCountWith(id) { let n = 0; for (const c of combos(st.items.filter(i => !i.busy))) if (c.some(i => i.id === id)) n++; return n; }
function pairsFor(item) {
  const others = st.items.filter(i => !i.busy && i.id !== item.id && i.cat !== item.cat && i.cat !== "acc");
  return others.map(o => { let s = 0; try { s = scoreCombo([item, o], makeCtx({ occ: st.occ, tp: 16, mood: "" })); } catch (e) {} return [o, s]; }).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
}
function renderOverview() {
  const box = $("cover"); if (!box) return;
  const J = ja(), all2 = st.items.filter(i => !i.busy), own = all2.filter(i => !i.sample), samp = all2.length - own.length;
  const d = all2.length ? diagnose() : null, W = wearInfo(), used = own.filter(i => W.cnt[i.id]).length;
  const per = CATS.map(c => [c, all2.filter(i => i.cat === c).length]);
  const colors = all2.map(i => col(i.color)).sort((a, b) => hsl(a).h - hsl(b).h);
  const p = prof(), hello = p.name ? (J ? `${esc(p.name)}さんのクローゼット` : `${esc(p.name)}'s closet`) : t("ovT");
  const missing = per.filter(([c, n]) => !n && c !== "onepiece" && c !== "acc").map(([c]) => t(c));
  box.innerHTML = `<div class="ovhead"><div><h3>${hello}</h3><p>${own.length ? t("ovOwn").replace("{n}", own.length) : t("ovNone")}${samp ? ` <span class="sampnote">${t("ovSamp").replace("{n}", samp)}</span>` : ""}</p></div><button class="btn sm" type="button" id="ovprof">${p.at ? t("pfEdit") : t("pfOpen")}</button></div>
  <div class="ovnums"><div><b>${all2.length}</b><small>${t("ovAll")}</small></div><div><b>${d ? d.combos : 0}</b><small>${t("ovCombos")}</small></div><div><b>${own.length ? Math.round(used / own.length * 100) : 0}<em>%</em></b><small>${t("ovUsed")}</small></div></div>
  <div class="ovcats">${per.map(([c, n]) => `<button type="button" data-f="${c}" class="${n ? "" : "zero"}" aria-pressed="${st.filter === c}"><b>${n}</b><small>${t(c)}</small></button>`).join("")}</div>
  ${colors.length ? `<div class="ovcol" title="${t("ovColT")}">${colors.map(c => `<i style="background:${c}"></i>`).join("")}</div><small class="lbl">${t("ovColT")}${d ? `：${t("famN")[Object.keys(d.fam).sort((a, b) => d.fam[b] - d.fam[a])[0]]}` : ""}</small>` : ""}
  <button class="btn sm go wrapbtn" type="button" data-share="wrap">${t("wrapBtn")}</button>
  ${missing.length ? `<p class="ovmiss">${t("ovMiss").replace("{x}", missing.join(J ? "・" : ", "))}</p>` : d && d.add ? `<p class="ovmiss ok">${t("ovNext").replace("{x}", esc(d.add.name)).replace("{n}", d.add.more)}</p>` : ""}`;
  $("ovprof").onclick = () => openProf();
}
function openItem(id) {
  const i = byId(id); if (!i) return;
  const J = ja(), W = wearInfo(), n = comboCountWith(id), pairs = pairsFor(i), lk = (st.lock || []).includes(id);
  const pcGood = st.pc && SEASONS[st.pc] && ["top", "outer", "onepiece"].includes(i.cat) ? (SEASONS[st.pc].good.includes(near(col(i.color)).ja) ? t("itPcGood") : SEASONS[st.pc].hard.includes(near(col(i.color)).ja) ? t("itPcHard") : "") : "";
  const kinds = Object.keys(KINDS).map(k => `<option value="${k}"${k === i.kind ? " selected" : ""}>${J ? KINDS[k][1] : KINDS[k][2]}（${t(KINDS[k][0])}）</option>`).join("");
  sheet(`<div class="ithead"><div class="ph big${phc(i)}">${art(i)}</div><div><span class="pill ${i.sample ? "" : "ai"}">${i.sample ? t("itSample") : t("itMine")}</span><h2>${esc(nm(i))}</h2><p class="ct"><i style="background:${col(i.color)}"></i>${esc(near(col(i.color))[J ? "ja" : "en"])} · ${t(i.cat)}</p></div></div>
  <div class="ovnums"><div><b>${W.cnt[id] || 0}<em>${J ? "回" : "×"}</em></b><small>${t("itWorn")}</small></div><div><b>${W.last[id] ? (daysAgo(W.last[id]) === 0 ? (J ? "今日" : "Today") : daysAgo(W.last[id]) + (J ? "日前" : "d")) : "—"}</b><small>${t("itLast")}</small></div><div><b>${n}</b><small>${t("itCombos")}</small></div></div>
  ${pcGood ? `<p class="note">${pcGood}</p>` : ""}
  ${pairs.length ? `<small class="lbl">${t("itPairs")}</small><div class="chlook">${pairs.map(o => `<div class="it"><div class="ph${phc(o)}">${art(o)}</div><span>${esc(nm(o))}</span></div>`).join("")}</div>` : ""}
  <div class="row"><button class="btn go" type="button" id="itlook">${t("itLook")}</button><button class="btn" type="button" id="itlock" aria-pressed="${lk}">${lk ? t("lockOffA") : t("lockOnA")}</button></div>
  <details class="itedit"><summary>${t("itEdit")}</summary>
    <div class="pfsec"><b>${t("name")}</b><input type="text" id="itname" value="${esc(nm(i))}" maxlength="30"></div>
    <div class="pfsec"><b>${t("kind")}</b><select id="itkind">${kinds}</select></div>
    <div class="pfsec"><b>${t("color")}</b><div class="row"><input type="color" id="itcol" value="${col(i.color)}"><span id="itcoln" class="lbl">${esc(near(col(i.color))[J ? "ja" : "en"])}</span></div></div>
    <div class="row"><button class="btn go" type="button" id="itsave">${t("itSave")}</button><button class="btn" type="button" id="itdel">${t("del")}</button></div>
  </details>
  <div class="row"><button class="btn" type="button" data-close>${t("close")}</button></div>`);
  $("itcol").oninput = e => { $("itcoln").textContent = near(e.target.value)[J ? "ja" : "en"]; };
  $("itlook").onclick = () => { $("dsheet").hidden = true; st.lock = [id]; save(); setTab("today"); gen(false); $("stage").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }); };
  $("itlock").onclick = () => { st.lock = lk ? (st.lock || []).filter(x => x !== id) : [...(st.lock || []), id].slice(-2); save(); renderLook(false); openItem(id); status(lk ? t("lockOff") : t("lockOn")); };
  $("itsave").onclick = () => {
    const k = $("itkind").value, c = $("itcol").value, name = $("itname").value.trim();
    Object.assign(i, { kind: k, cat: KINDS[k][0], color: c }); if (name && name !== nm(i)) { i.name = name; }
    save(); renderCloset(); renderLook(false); $("dsheet").hidden = true; status(t("itSaved"));
  };
  $("itdel").onclick = () => { $("dsheet").hidden = true; const n2 = st.items.findIndex(x => x.id === id); if (n2 < 0) return; lastDel = { item: st.items[n2], n: n2 }; st.items.splice(n2, 1); save(); renderCloset(); status(`${t("deleted")}：${nm(lastDel.item)}`, () => { st.items.splice(lastDel.n, 0, lastDel.item); save(); renderCloset(); status(""); }); };
}

/* ---------- 動く見せ方：流れる服のカード・くじ引きコーデ・動画用に再生 ---------- */
const fresh = new Set();
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
function countUp(el, to, ms = 900) {
  if (!el) return; if (calm()) { el.textContent = to; return; }
  const t0 = performance.now(), step = now => { const p = Math.min(1, (now - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function confetti(host) {
  if (calm() || !host) return;
  const r = host.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), c = document.createElement("canvas");
  c.className = "confetti"; c.width = r.width * dpr; c.height = r.height * dpr; host.append(c);
  const x = c.getContext("2d"); x.scale(dpr, dpr);
  const cols = ["#7cf7ff", "#a99bff", "#ff7ad9", "#e4ff6b", "#ffffff"];
  const ps = Array.from({ length: 120 }, () => ({ x: r.width / 2 + (Math.random() - 0.5) * 80, y: r.height * 0.45, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 7, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, c: cols[Math.floor(Math.random() * cols.length)] }));
  const t0 = performance.now(), step = now => {
    const k = (now - t0) / 1800; x.clearRect(0, 0, r.width, r.height);
    for (const p of ps) { p.vy += 0.42; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.globalAlpha = Math.max(0, 1 - k); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }
    if (k < 1) requestAnimationFrame(step); else c.remove();
  };
  requestAnimationFrame(step);
}

// 流れる服のカード
function riverItems() { const own = st.items.filter(i => !i.busy && !i.sample); return (own.length >= 3 ? own : st.items.filter(i => !i.busy)).slice(0, 24); }
const TILT = [-6, 4, -3, 7, -5, 3, -7, 5];
const rvCard = (i, n, dup) => `<button type="button" class="rvc"${dup ? ' tabindex="-1" aria-hidden="true"' : ""} data-item="${esc(i.id)}" style="--r:${TILT[n % 8]}deg;--y:${(n % 3 - 1) * 10}px"><div class="ph${phc(i)}">${art(i)}</div><b>${esc(nm(i))}</b><small><i style="background:${col(i.color)}"></i>${t(i.cat)}</small></button>`;
let rvKey = "";
function renderRiver(force) {
  const box = $("river"); if (!box) return;
  const its = riverItems(), stop = !!st.rvStop || calm();
  const key = [st.lang, stop, its.map(i => i.id + nm(i) + i.color + i.cat).join()].join("|");
  if (!force && key === rvKey) return; rvKey = key;
  if (its.length < 3) { box.hidden = true; box.innerHTML = ""; return; }
  box.hidden = false; box.classList.toggle("stop", stop);
  const own = its.some(i => !i.sample);
  box.innerHTML = `<div class="rvhead"><div><b>${own ? t("rvT") : t("rvSampT")}</b><small>${t("rvSub").replace("{n}", its.length)}</small></div><div class="rvbtns">${calm() ? "" : `<button class="btn sm" type="button" data-rv="stop" aria-pressed="${stop}">${stop ? t("rvGo") : t("rvStop")}</button>`}<button class="btn sm go" type="button" data-rv="month">${t("moBtn")}</button><button class="btn sm" type="button" data-rv="show">${t("showBtn")}</button></div></div>
  <div class="rvtrack"><div class="rvrow" style="--dur:${its.length * 2.8}s">${its.map((i, n) => rvCard(i, n)).join("")}${stop ? "" : its.map((i, n) => rvCard(i, n, true)).join("")}</div></div>`;
}
const tagPop = i => `<div class="tagpop">${[near(col(i.color))[ja() ? "ja" : "en"], kindOf(i)[ja() ? "ja" : "en"], t("tagOk")].map((s, n) => `<span style="--d:${(n * 0.2).toFixed(1)}s">${esc(s)}</span>`).join("")}</div>`;

// くじ引きコーデ
let spinning = false;
function reelPlan(c) {
  const left = c.slice(), take = cats => { const i = left.find(x => cats.includes(x.cat)); if (i) left.splice(left.indexOf(i), 1); return i; };
  return [take(["top", "onepiece"]), take(["bottom", "outer"]), take(["shoes", "outer", "acc"])].filter(Boolean);
}
function playSlot(host, c, total, done, o = {}) {
  const reels = reelPlan(c), pool = st.items.filter(i => !i.busy), N = 16;
  const strips = reels.map(tg => { const same = pool.filter(i => i.cat === tg.cat && i.id !== tg.id), src = same.length ? same : pool.filter(i => i.id !== tg.id), s = []; for (let k = 0; k < N - 1; k++) s.push(src.length ? src[Math.floor(Math.random() * src.length)] : tg); s.push(tg); return s; });
  host.innerHTML = `<div class="slot${o.big ? " big" : ""}">${o.noHead ? "" : `<p class="slhead">${t("slotT")}</p>`}<div class="reels">${strips.map(s => `<div class="reel"><div class="strip">${s.map(i => `<div class="cell"><div class="ph${phc(i)}">${art(i)}</div></div>`).join("")}</div><span class="rlab">${esc(t(s[N - 1].cat))}</span></div>`).join("")}</div><div class="slscore"><span>${t("rTotal")}</span><b>0</b><em>${t("rPts")}</em></div></div>`;
  host.querySelectorAll("img").forEach(im => { im.loading = "eager"; });
  const slot = host.querySelector(".slot"), els = [...slot.querySelectorAll(".strip")], T0 = [];
  const go = () => els.forEach((el, k) => { const d = 1.25 + k * 0.55; el.style.transition = `transform ${d}s cubic-bezier(.12,.7,.22,1.06)`; el.style.transform = `translateY(-${((N - 1) / N * 100).toFixed(4)}%)`; T0.push(setTimeout(() => { el.parentElement.classList.add("hit"); vib(12); }, d * 1000)); });
  requestAnimationFrame(() => requestAnimationFrame(go));
  const end = (1.25 + (els.length - 1) * 0.55) * 1000 + 120;
  setTimeout(() => { slot.classList.add("done"); countUp(slot.querySelector(".slscore b"), total, 800); }, end);
  setTimeout(() => { if (total >= 80) confetti(o.fx || host.closest(".stage") || host); }, end + 650);
  setTimeout(done, end + (o.hold ?? 1700));
}
function spinLook() {
  if (spinning) return;
  const has = c => st.items.some(i => i.cat === c && !i.busy);
  if (!(has("onepiece") || (has("top") && has("bottom")))) { status(t("need")); return; }
  const tp = +$("temp").value, wx = wxToday && Math.abs(dayTemp(wxToday.max, wxToday.min) - tp) <= 1 ? wxToday : null;
  const locks = (st.lock || []).filter(id => byId(id) && !byId(id).busy), base = { occ: st.occ, tp, rain: isRain(wx), mood: $("mood").value, again: true, prevIds: st.look?.ids, recent: recentFromLog() };
  let r = buildLook({ ...base, musts: locks }); if (!r && locks.length) r = buildLook(base);
  if (!r) { status(t("need")); return; }
  const rate = rateLook(r.c, r.ctx);
  const commit = () => { st.look = { ids: r.c.map(i => i.id), occ: st.occ, tp, wx: wx ? { code: wx.code } : null, rain: !!r.ctx.rain, day: dayStr(), rate, ...explain(r.c, r.ctx) }; save(); renderLook(true); };
  if (calm()) { commit(); return; }
  spinning = true; $("share").hidden = true; status(""); $("slot").disabled = true;
  if (innerWidth < 880) $("stage").scrollIntoView({ behavior: "smooth", block: "start" });
  playSlot($("look"), r.c, rate.total, () => { spinning = false; $("slot").disabled = false; commit(); });
}

// 動画用に再生（15秒ほど。画面収録して、そのままSNSに使える）
let showOn = false, showRun = 0, showTimers = [], showKind = "intro";
const shWait = ms => new Promise(res => showTimers.push(setTimeout(res, ms)));
function openShow(kind = "intro") {
  if (showOn) return; showKind = kind;
  const has = c => st.items.some(i => i.cat === c && !i.busy);
  if (riverItems().length < 3 || !(has("onepiece") || (has("top") && has("bottom")))) { status(t("need")); return; }
  showOn = true;
  riverItems().forEach(i => { if (i.img) new Image().src = i.img; });
  const ov = document.createElement("div"); ov.id = "show"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", t("showT"));
  ov.innerHTML = `<div class="shframe"><div class="shintro"><p class="shlogo">CLOSET.AI</p><h2>${kind === "month" ? t("moT") : t("showT")}</h2><p>${t("showP")}</p><div class="row"><button class="btn go" type="button" data-sh="go">${t("showGo")}</button><button class="btn" type="button" data-sh="x">${t("close")}</button></div></div></div>`;
  document.body.append(ov); document.documentElement.classList.add("noscroll");
  ov.addEventListener("click", e => { const b = e.target.closest("[data-sh]"); if (!b) return; if (b.dataset.sh === "x") closeShow(); else runShow(ov.querySelector(".shframe")); });
  ov.querySelector("[data-sh=go]").focus();
}
function closeShow() { showRun++; showTimers.forEach(clearTimeout); showTimers = []; const ov = $("show"); if (ov) ov.remove(); showOn = false; document.documentElement.classList.remove("noscroll"); }
async function runShow(fr) {
  const run = ++showRun, alive = () => run === showRun && !!$("show");
  showTimers.forEach(clearTimeout); showTimers = [];
  const J = ja(), its = riverItems(), d = diagnose(), tp = +$("temp").value;
  fr.innerHTML = `<div class="shcount" aria-hidden="true">3</div>`;
  for (const k of [3, 2, 1]) { fr.querySelector(".shcount").textContent = k; await shWait(700); if (!alive()) return; }
  fr.innerHTML = "";
  if (showKind === "month") return runMonth(fr, run, alive);
  const scene = (cls, html) => { const s = document.createElement("div"); s.className = "shs " + cls; s.innerHTML = html; s.querySelectorAll("img").forEach(im => { im.loading = "eager"; }); fr.append(s); requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add("in"))); return s; };
  const out = s => { s.classList.add("out"); showTimers.push(setTimeout(() => s.remove(), 650)); };
  // 1. 最初の1コマ：数字で止める
  const spots = [[-8, 6, -9], [62, 4, 8], [-12, 40, 6], [70, 38, -7], [-6, 74, 9], [64, 76, -5], [26, -4, 4], [30, 86, -6]];
  const bg = its.slice(0, 8).map((i, k) => `<div class="shbgc" style="left:${spots[k][0]}cqw;top:${spots[k][1]}cqh;--r:${spots[k][2]}deg;animation-delay:${k * 60}ms"><div class="ph${phc(i)}">${art(i)}</div></div>`).join("");
  let s = scene("sh1", `<div class="shbg">${bg}</div><p class="shbig"><span>${t("shHook1").replace("{n}", '<b class="num">0</b>')}</span><span>${t("shHook2").replace("{c}", '<b class="num">0</b>')}</span></p>`);
  if ((d ? d.combos : 0) >= 1000) s.classList.add("k4");
  const nums = s.querySelectorAll(".num"); countUp(nums[0], its.length, 700); showTimers.push(setTimeout(() => countUp(nums[1], d ? d.combos : 0, 1000), 450));
  await shWait(2800); if (!alive()) return; out(s);
  // 2. 自分の服が流れる
  const row = (list, cls) => `<div class="shriv ${cls}"><div class="rvrow">${list.map((i, n) => rvCard(i, n, true)).join("")}${list.map((i, n) => rvCard(i, n, true)).join("")}</div></div>`;
  const half = Math.ceil(its.length / 2), a = its.slice(0, Math.max(4, half)), b = its.slice(half).length >= 3 ? its.slice(half) : its.slice().reverse();
  s = scene("sh2", `<p class="shcap">${t("shCap2")}</p>${row(a, "a")}${row(b, "b")}`);
  await shWait(3600); if (!alive()) return; out(s);
  // 3. くじ引きコーデ
  const r = buildLook({ occ: st.occ, tp, rain: false, again: true, recent: recentFromLog() }) || buildLook({ occ: st.occ, tp });
  if (r) {
    s = scene("sh3", `<p class="shcap">${t("shCap3")}</p><div class="shslot"></div>`);
    await new Promise(res => playSlot(s.querySelector(".shslot"), r.c, rateLook(r.c, r.ctx).total, res, { big: true, noHead: true, fx: fr, hold: 1500 }));
    if (!alive()) return; out(s);
  }
  // 4. 似合う色、または別の案
  if (st.pc && SEASONS[st.pc]) {
    const S = SEASONS[st.pc];
    s = scene("sh4", `<p class="shcap">${t("shCap4pc")}</p><p class="shseason">${esc(J ? S.ja : S.en)}</p><div class="shpal">${S.pal.map((c, k) => `<i style="background:${c};--k:${k}"></i>`).join("")}</div>`);
  } else {
    const looks = []; let prev = r ? r.c.map(i => i.id) : null;
    for (let k = 0; k < 3; k++) { const x = buildLook({ occ: (st.occ + k) % 3, tp, again: true, prevIds: prev }); if (x) { looks.push(x.c); prev = x.c.map(i => i.id); } }
    s = scene("sh4", `<p class="shcap">${t("shCap4")}</p><div class="shlooks">${looks.map((c, k) => `<div class="shlk" style="--k:${k}">${c.slice().sort((p, q) => ORDER[p.cat] - ORDER[q.cat]).filter(i => i.cat !== "acc").slice(0, 3).map(i => `<div class="ph${phc(i)}">${art(i)}</div>`).join("")}</div>`).join("")}</div>`);
  }
  await shWait(2700); if (!alive()) return; out(s);
  // 5. 最後：名前と「今だけ無料」
  s = scene("sh5", `<p class="shlogo big">CLOSET.AI</p><p class="shtag">${t("shEnd1")}</p><span class="shfree">${t("shFree")}</span><p class="shsearch">${t("shEnd2")}</p>`);
  await shWait(3000); if (!alive()) return;
  s.insertAdjacentHTML("beforeend", `<div class="row shend"><button class="btn go" type="button" data-sh="go">${t("showAgain")}</button><button class="btn" type="button" data-sh="x">${t("close")}</button></div>`);
}
$("slot").addEventListener("click", spinLook);
$("river").addEventListener("click", e => {
  const b = e.target.closest("[data-rv]");
  if (b) { if (b.dataset.rv === "stop") { st.rvStop = !st.rvStop; save(); renderRiver(true); } else openShow(b.dataset.rv === "month" ? "month" : "intro"); return; }
  const it = e.target.closest("[data-item]"); if (it) openItem(it.dataset.item);
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && showOn) closeShow(); });

/* ---------- まとめて登録：床やベッドに並べた服を1枚で撮ると、1着ずつ切り分ける ---------- */
// 写真はスマホの中だけで処理する（外に送らない）。背景の色を写真のふちから覚えて、背景とちがう部分のかたまりを服とみなす。
function labPx(r, g, b) {
  const lin = v => { v /= 255; return v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92; };
  const R = lin(r), G = lin(g), B = lin(b), f = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116;
  const X = f((R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047), Y = f(R * 0.2126 + G * 0.7152 + B * 0.0722), Z = f((R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883);
  return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)];
}
function findClothes(img) {
  const S = 360, k = S / Math.max(img.naturalWidth, img.naturalHeight), W = Math.max(8, Math.round(img.naturalWidth * k)), H = Math.max(8, Math.round(img.naturalHeight * k));
  const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d", { willReadFrequently: true });
  x.filter = "blur(1.2px)"; x.drawImage(img, 0, 0, W, H); x.filter = "none";
  const d = x.getImageData(0, 0, W, H).data, N = W * H, L = new Float32Array(N * 3);
  for (let p = 0; p < N; p++) { const v = labPx(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]); L[p * 3] = v[0]; L[p * 3 + 1] = v[1]; L[p * 3 + 2] = v[2]; }
  // 背景：写真のふち（外側6%）の色を4つにまとめる
  const band = Math.max(2, Math.round(Math.min(W, H) * 0.06)), edge = [];
  for (let y = 0; y < H; y++) for (let xx = 0; xx < W; xx++) if (xx < band || yy(y) || xx >= W - band) edge.push(y * W + xx);
  function yy(y) { return y < band || y >= H - band; }
  // 窓の光などで明るさがかたむいているのを、ふちの明るさから平らにする
  { let n = 0, sx = 0, sy = 0, sl = 0, sxx = 0, syy = 0, sxy = 0, sxl = 0, syl = 0;
    for (const p of edge) { const px = (p % W) / W - 0.5, py = ((p / W) | 0) / H - 0.5, l = L[p * 3]; n++; sx += px; sy += py; sl += l; sxx += px * px; syy += py * py; sxy += px * py; sxl += px * l; syl += py * l; }
    const mx = sx / n, my = sy / n, ml = sl / n, cxx = sxx / n - mx * mx, cyy = syy / n - my * my, cxy = sxy / n - mx * my, cxl = sxl / n - mx * ml, cyl = syl / n - my * ml, det = cxx * cyy - cxy * cxy;
    if (Math.abs(det) > 1e-9) { const bx = (cxl * cyy - cyl * cxy) / det, by = (cyl * cxx - cxl * cxy) / det; for (let p = 0; p < N; p++) { const px = (p % W) / W - 0.5, py = ((p / W) | 0) / H - 0.5; L[p * 3] -= bx * (px - mx) + by * (py - my); } } }
  let cs = [0, 0.33, 0.66, 0.99].map(f => { const p = edge[Math.floor(f * (edge.length - 1))]; return [L[p * 3], L[p * 3 + 1], L[p * 3 + 2]]; });
  for (let it = 0; it < 8; it++) {
    const sum = cs.map(() => [0, 0, 0, 0]);
    for (const p of edge) { let bi = 0, bd = 1e9; cs.forEach((q, i) => { const dd = (L[p * 3] - q[0]) ** 2 + (L[p * 3 + 1] - q[1]) ** 2 + (L[p * 3 + 2] - q[2]) ** 2; if (dd < bd) { bd = dd; bi = i; } }); const s = sum[bi]; s[0] += L[p * 3]; s[1] += L[p * 3 + 1]; s[2] += L[p * 3 + 2]; s[3]++; }
    cs = cs.map((q, i) => sum[i][3] ? [sum[i][0] / sum[i][3], sum[i][1] / sum[i][3], sum[i][2] / sum[i][3]] : q);
  }
  // ふちの中で数の少ない色（ふちにかかった服）は背景にしない
  const cnt = cs.map(() => 0), dist = p => { let m = 1e9; for (const q of cs) { const dd = Math.hypot(L[p * 3] - q[0], (L[p * 3 + 1] - q[1]) * 1.3, (L[p * 3 + 2] - q[2]) * 1.3); if (dd < m) m = dd; } return m; };
  for (const p of edge) { let bi = 0, bd = 1e9; cs.forEach((q, i) => { const dd = (L[p * 3] - q[0]) ** 2 + (L[p * 3 + 1] - q[1]) ** 2 + (L[p * 3 + 2] - q[2]) ** 2; if (dd < bd) { bd = dd; bi = i; } }); cnt[bi]++; }
  cs = cs.filter((q, i) => cnt[i] > edge.length * 0.08);
  const ed = edge.map(dist).sort((a, b) => a - b), thr0 = Math.max(14, Math.min(40, ed[Math.floor(ed.length * 0.9)] * 1.6 + 6));
  const D = new Float32Array(N); for (let p = 0; p < N; p++) D[p] = dist(p);
  // 光のむらで床が大きく残るときは、しきい値を上げてやり直す
  let best = null;
  for (const mul of [1, 1.35, 1.8, 2.4]) { const r = segment(D, thr0 * mul); if (!best || (r.length && Math.max(...r.map(b => b.a)) < N * 0.45)) { best = r; if (r.length && Math.max(...r.map(b => b.a)) < N * 0.45) break; } }
  const rowH = H * 0.18;
  return best.sort((a, b) => Math.round((a.y0 + a.y1) / 2 / rowH) - Math.round((b.y0 + b.y1) / 2 / rowH) || a.x0 - b.x0).slice(0, 24).map(b => { const pw = (b.x1 - b.x0) * 0.06 + 2, ph = (b.y1 - b.y0) * 0.06 + 2; return { x: Math.max(0, (b.x0 - pw) / W), y: Math.max(0, (b.y0 - ph) / H), w: Math.min(1, (b.x1 - b.x0 + pw * 2) / W), h: Math.min(1, (b.y1 - b.y0 + ph * 2) / H), on: true }; }).map(b => ({ ...b, w: Math.min(b.w, 1 - b.x), h: Math.min(b.h, 1 - b.y) }));
  function segment(D, thr) {
  let m = new Uint8Array(N); for (let p = 0; p < N; p++) m[p] = D[p] > thr ? 1 : 0;
  // かたちを整える（小さな穴を埋め、細かい点を消す）
  const morph = (src, grow, r) => { const out = new Uint8Array(N); for (let y = 0; y < H; y++) for (let xx = 0; xx < W; xx++) { let v = grow ? 0 : 1; for (let dy = -r; dy <= r && (grow ? !v : v); dy++) for (let dx = -r; dx <= r; dx++) { const X = xx + dx, Y = y + dy; const s = X < 0 || Y < 0 || X >= W || Y >= H ? 0 : src[Y * W + X]; if (grow && s) { v = 1; break; } if (!grow && !s) { v = 0; break; } } out[y * W + xx] = v; } return out; };
  m = morph(morph(m, true, 2), false, 2); m = morph(morph(m, false, 1), true, 1);
  // 袖などでくっついた服を分けるため、少し細らせてから数え、あとで広げる
  const ER = 3; m = morph(m, false, ER);
  // つながったかたまりを数える
  const lab = new Int32Array(N).fill(-1), boxes = [], q = new Int32Array(N);
  for (let s = 0; s < N; s++) {
    if (!m[s] || lab[s] >= 0) continue;
    let h = 0, tl = 0; q[tl++] = s; lab[s] = boxes.length; let x0 = W, y0 = H, x1 = 0, y1 = 0, a = 0;
    while (h < tl) { const p = q[h++], px = p % W, py = (p / W) | 0; a++; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
      for (const n of [p - 1, p + 1, p - W, p + W]) { if (n < 0 || n >= N || lab[n] >= 0 || !m[n]) continue; if ((n === p - 1 && px === 0) || (n === p + 1 && px === W - 1)) continue; lab[n] = boxes.length; q[tl++] = n; } }
    boxes.push({ x0: Math.max(0, x0 - ER), y0: Math.max(0, y0 - ER), x1: Math.min(W - 1, x1 + ER), y1: Math.min(H - 1, y1 + ER), a });
  }
  const minA = N * 0.012;
  let bs = boxes.filter(b => b.a >= minA && (b.x1 - b.x0) > W * 0.06 && (b.y1 - b.y0) > H * 0.06 && b.a < N * 0.85);
  // 重なっている四角はひとつにする
  let merged = true;
  while (merged) { merged = false;
    outer: for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) { const A = bs[i], B = bs[j], ix = Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0), iy = Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0); if (ix <= 0 || iy <= 0) continue; const inter = ix * iy, sm = Math.min((A.x1 - A.x0) * (A.y1 - A.y0), (B.x1 - B.x0) * (B.y1 - B.y0)); if (inter / sm > 0.45) { bs[i] = { x0: Math.min(A.x0, B.x0), y0: Math.min(A.y0, B.y0), x1: Math.max(A.x1, B.x1), y1: Math.max(A.y1, B.y1), a: A.a + B.a }; bs.splice(j, 1); merged = true; break outer; } } }
  return bs;
  }
}
function cropTo(img, b) {
  const sx = b.x * img.naturalWidth, sy = b.y * img.naturalHeight, sw = b.w * img.naturalWidth, sh = b.h * img.naturalHeight, k = Math.min(1, 420 / Math.max(sw, sh));
  const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(sw * k)); c.height = Math.max(1, Math.round(sh * k));
  c.getContext("2d").drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
  return { data: c.toDataURL("image/jpeg", 0.82), color: dominant(c) };
}
let bulk = null;
async function openBulk(file) {
  const url = URL.createObjectURL(file), img = new Image(); img.src = url;
  try { await img.decode(); } catch (e) { URL.revokeObjectURL(url); status(t("aiFail")); return; }
  const found = findClothes(img);
  bulk = { img, url, boxes: found };
  const ov = document.createElement("div"); ov.id = "bulk"; ov.className = "bulkov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", t("bkT"));
  document.body.append(ov); document.documentElement.classList.add("noscroll");
  renderBulk();
  ov.addEventListener("click", e => {
    const b = e.target.closest("[data-bx]"); if (b) { const bx = bulk.boxes[+b.dataset.bx]; bx.on = !bx.on; renderBulk(); return; }
    const a = e.target.closest("[data-bk]"); if (!a) return;
    if (a.dataset.bk === "x") closeBulk(); else if (a.dataset.bk === "go") runBulk();
  });
}
function renderBulk() {
  const ov = $("bulk"); if (!ov || !bulk) return;
  const n = bulk.boxes.filter(b => b.on).length, r = bulk.img.naturalWidth / bulk.img.naturalHeight;
  ov.innerHTML = `<div class="bkcard"><div class="bkhead"><b>${t("bkT")}</b><button class="x" type="button" data-bk="x" aria-label="${t("close")}">×</button></div>
  <p class="bkp">${bulk.boxes.length ? t("bkFound").replace("{n}", bulk.boxes.length) : t("bkNone")}</p>
  <div class="bkpic" style="aspect-ratio:${r}"><img src="${bulk.url}" alt="">${bulk.boxes.map((b, i) => `<button type="button" class="bkbox${b.on ? " on" : ""}" data-bx="${i}" style="left:${b.x * 100}%;top:${b.y * 100}%;width:${b.w * 100}%;height:${b.h * 100}%;--d:${i * 70}ms" aria-pressed="${b.on}" aria-label="${i + 1}"><span>${b.on ? i + 1 : "×"}</span></button>`).join("")}<i class="bkscan"></i></div>
  ${bulk.boxes.length ? `<p class="bkhint">${t("bkTap")}</p>` : ""}
  <p class="bktip">${t("bkTip")}</p>
  <div class="row"><button class="btn go" type="button" data-bk="go"${n ? "" : " disabled"}>${t("bkGo").replace("{n}", n)}</button><button class="btn" type="button" data-bk="x">${t("close")}</button></div></div>`;
}
function closeBulk() { const ov = $("bulk"); if (ov) ov.remove(); if (bulk) URL.revokeObjectURL(bulk.url); bulk = null; document.documentElement.classList.remove("noscroll"); }
async function runBulk() {
  const B = bulk; if (!B) return;
  const onB = B.boxes.filter(b => b.on), picks = onB.map(b => cropTo(B.img, b)), card = $("bulk") && $("bulk").querySelector(".bkcard");
  if (card) { card.querySelectorAll("button").forEach(b => { b.disabled = true; }); await flyCrops(card, onB, picks); }
  closeBulk(); $("rack").scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
  const items = picks.map((sm, i) => ({ id: "u" + Date.now().toString(36) + i + Math.random().toString(36).slice(2, 5), cat: "top", kind: "tshirt", img: sm.data, color: sm.color, busy: true, _sm: sm }));
  st.items.unshift(...items); st.filter = "all"; renderCloset();
  let c; try { c = await loadAI(); } catch (e) { st.items = st.items.filter(i => !items.includes(i)); save(); renderCloset(); status(t("aiFail")); return; }
  const keys = Object.keys(KINDS), labels = [...keys.map(k => KINDS[k][5]), ...NOT];
  let ok = 0, ng = 0;
  for (const [n, item] of items.entries()) {
    status(t("bkNow").replace("{i}", n + 1).replace("{n}", items.length));
    try {
      const out = await c(item._sm.data, labels, { hypothesis_template: "a product photo of {}" }), k = keys.find(k => KINDS[k][5] === out[0].label);
      if (!k) { st.items = st.items.filter(i => i !== item); ng++; }
      else { Object.assign(item, { kind: k, cat: KINDS[k][0], name: autoName(k, item.color), busy: false }); fresh.add(item.id); setTimeout(() => fresh.delete(item.id), 5000); ok++; vib(10); }
    } catch (e) { st.items = st.items.filter(i => i !== item); ng++; }
    delete item._sm; renderCloset();
  }
  save(); renderCloset();
  status(t("bkDone").replace("{n}", ok) + (ng ? t("bkSkip").replace("{n}", ng) : ""));
  if (ok) { const r = $("river"); if (r && !r.hidden) { r.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "center" }); setTimeout(() => confetti(r), 500); } if (ownCount() >= 10 && !st.cel10) { st.cel10 = dayStr(); save(); } }
}
$("fbulk").addEventListener("change", e => { const f = e.target.files[0]; e.target.value = ""; if (f) openBulk(f); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && bulk) closeBulk(); });

/* ---------- 30日着回し：手持ちの服だけで、30日ぶん「同じコーデなし」の予定を組む ---------- */
function monthPlan(days = 30) {
  const pool = riverItems(), tp = +$("temp").value, ctx = makeCtx({ occ: st.occ, tp, rain: false });
  const seen = new Set(), all = [];
  for (const c of combos(pool)) { const key = c.map(i => i.id).sort().join(); if (seen.has(key)) continue; seen.add(key); all.push({ c, s: scoreCombo(c, ctx) - Math.random() * 0.6, key }); }
  all.sort((a, b) => b.s - a.s);
  const used = new Set(), plan = [], base = c => c.find(i => i.cat === "top" || i.cat === "onepiece");
  for (let d = 0; d < days && used.size < all.length; d++) {
    const prev = plan[d - 1], pb = prev && base(prev);
    let pick = all.find(x => !used.has(x.key) && (!pb || base(x.c) !== pb)) || all.find(x => !used.has(x.key));
    if (!pick) break; used.add(pick.key); plan.push(pick.c);
  }
  return { plan, total: all.length };
}
const miniLook = c => c.slice().sort((p, q) => ORDER[p.cat] - ORDER[q.cat]).filter(i => i.cat !== "acc").slice(0, 3).map(i => `<div class="ph${phc(i)}">${art(i)}</div>`).join("");
async function runMonth(fr, run, alive) {
  const its = riverItems(), { plan, total } = monthPlan(30), D = plan.length;
  if (D < 3) { closeShow(); status(t("need")); return; }
  const scene = (cls, html) => { const s = document.createElement("div"); s.className = "shs " + cls; s.innerHTML = html; s.querySelectorAll("img").forEach(im => { im.loading = "eager"; }); fr.append(s); requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add("in"))); return s; };
  const out = s => { s.classList.add("out"); showTimers.push(setTimeout(() => s.remove(), 650)); };
  // 1. 問いかけ：自分の服が並び、「30日、同じコーデなし？」
  let s = scene("mo1", `<div class="mogrid">${its.slice(0, 12).map((i, k) => `<div class="mocell" style="--k:${k}"><div class="ph${phc(i)}">${art(i)}</div></div>`).join("")}</div><p class="mohook"><span>${t("moH1").replace("{n}", `<b>${its.length}</b>`)}</span><span>${t("moH2").replace("{d}", `<b>${D}</b>`)}</span><span class="moq">${t("moH3")}</span></p>`);
  await shWait(2600); if (!alive()) return; out(s);
  // 2. カレンダーが1日目から埋まっていく（だんだん速く）
  s = scene("mo2", `<div class="mohead"><span>${t("moDay")}</span><b class="moday">1</b><em>/ ${D}</em></div><div class="mocal">${plan.map((c, k) => `<div class="moc" data-k="${k}"><i>${k + 1}</i><div class="mol">${miniLook(c)}</div></div>`).join("")}</div>`);
  const cells = [...s.querySelectorAll(".moc")], dayEl = s.querySelector(".moday");
  await shWait(450); if (!alive()) return;
  let tt = 0;
  for (let k = 0; k < D; k++) { const gap = Math.max(70, 420 * Math.pow(0.86, k)); tt += gap; showTimers.push(setTimeout(() => { cells[k].classList.add("on"); dayEl.textContent = k + 1; if (k % 3 === 0) vib(6); }, tt)); }
  await shWait(tt + 500); if (!alive()) return;
  // 3. オチ：「同じコーデ 0回」のハンコ
  s.classList.add("dim");
  s.insertAdjacentHTML("beforeend", `<div class="mostamp"><b>${t("moStamp")}</b><small>${t("moLeft").replace("{c}", Math.max(0, total - D).toLocaleString())}</small></div>`);
  vib(30); showTimers.push(setTimeout(() => confetti(fr), 250));
  await shWait(2600); if (!alive()) return; out(s);
  // 4. しくみ：1枚撮るだけ・天気と似合う色・スマホの中だけ
  s = scene("mo3", `<p class="shcap">${t("moHow")}</p><ul class="mohow"><li style="--k:0"><b>📸</b>${t("moHow1")}</li><li style="--k:1"><b>🌤️</b>${t("moHow2")}</li><li style="--k:2"><b>🔒</b>${t("moHow3")}</li></ul>`);
  await shWait(2900); if (!alive()) return; out(s);
  // 5. 最後
  s = scene("sh5", `<p class="shlogo big">CLOSET.AI</p><p class="shtag">${t("shEnd1")}</p><span class="shfree">${t("shFree")}</span><p class="shsearch">${t("moEnd")}</p>`);
  await shWait(3000); if (!alive()) return;
  s.insertAdjacentHTML("beforeend", `<div class="row shend"><button class="btn go" type="button" data-sh="go">${t("showAgain")}</button><button class="btn" type="button" data-sh="x">${t("close")}</button></div>`);
}

// まとめて登録：切り抜いた服が、写真の上から一覧へ飛んでいく
function flyCrops(card, boxes, picks) {
  return new Promise(res => {
    const pic = card.querySelector(".bkpic"); if (!pic || calm()) { res(); return; }
    pic.classList.add("flying");
    const n = picks.length, cols = Math.ceil(Math.sqrt(n * 0.8)), rows = Math.ceil(n / cols), W = pic.clientWidth, H = pic.clientHeight, gap = 8;
    const cw = (W - gap * (cols + 1)) / cols, ch = Math.min(cw, (H - gap * (rows + 1)) / rows), sz = Math.min(cw, ch), ox = (W - (sz * cols + gap * (cols - 1))) / 2, oy = (H - (sz * rows + gap * (rows - 1))) / 2;
    picks.forEach((p, k) => {
      const b = boxes[k], el = document.createElement("img"); el.src = p.data; el.className = "bkfly"; el.alt = "";
      Object.assign(el.style, { left: b.x * W + "px", top: b.y * H + "px", width: b.w * W + "px", height: b.h * H + "px" });
      pic.append(el);
      setTimeout(() => { const c = k % cols, r = Math.floor(k / cols); Object.assign(el.style, { left: ox + c * (sz + gap) + "px", top: oy + r * (sz + gap) + "px", width: sz + "px", height: sz + "px" }); el.classList.add("go"); vib(8); }, 250 + k * 110);
    });
    setTimeout(res, 250 + n * 110 + 1100);
  });
}

/* ---------- 言葉・タブ ---------- */
function renderText() {
  document.documentElement.lang = st.lang;
  document.querySelectorAll("[data-t]").forEach(e => { const v = t(e.dataset.t); if (e.hasAttribute("data-html")) e.innerHTML = v; else e.textContent = v; });
  document.querySelectorAll("[data-ph]").forEach(e => e.placeholder = t(e.dataset.ph));
  document.querySelectorAll('[data-t="hWx"]').forEach(e => { e.textContent = e.textContent.replace(/16°C/, deg(16)); });
  document.title = ja() ? "CLOSET.AI｜手持ちの服でAIコーデ" : "CLOSET.AI | AI outfits from your own closet";
  if ($("unit")) { $("unit").textContent = useF() ? "°F" : "°C"; $("unit").setAttribute("aria-label", t("unitA")); }
  if ($("tv") && $("temp")) $("tv").textContent = deg(+$("temp").value);
  $("l-ja").setAttribute("aria-pressed", ja()); $("l-en").setAttribute("aria-pressed", !ja());
  $("occ").innerHTML = t("occs").map((o, n) => `<button type="button" class="chip" data-o="${n}" aria-pressed="${n === st.occ}">${o}</button>`).join("");
  ["wkd", "wke"].forEach((id, n) => { $(id).innerHTML = t("occs").map((o, k) => `<option value="${k}"${st.wkOcc[n] === k ? " selected" : ""}>${o}</option>`).join(""); });
  $("ak").innerHTML = CATS.map(c => `<optgroup label="${t(c)}">${Object.keys(KINDS).filter(k => KINDS[k][0] === c).map(k => `<option value="${k}">${ja() ? KINDS[k][1] : KINDS[k][2]}</option>`).join("")}</optgroup>`).join("");
  document.querySelectorAll(".cityin").forEach(i => { if (st.loc && !i.value) i.value = st.loc.name === "現在地" || st.loc.name === "Here" ? "" : st.loc.name; });
}
function setTab(tab) {
  st.tab = tab;
  document.querySelectorAll("#bnav [data-bn]").forEach(b => b.setAttribute("aria-current", b.dataset.bn === tab ? "page" : "false"));
  document.querySelectorAll("[role=tab]").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === tab));
  ["today", "chat", "buy", "week", "remix", "dx"].forEach(k => { $("tab-" + k).hidden = k !== tab; });
  if (tab === "dx") renderLog(); if (tab === "buy") renderBuy(); if (tab === "week") renderPack();
  if (tab === "chat") { renderChat(); if (st.llmOn && llmState === "off") llmLoad(); }
  if (tab === "dx") renderDx(true);
  if (tab === "remix") renderLooks();
}
function fillPk() {
  const J = ja(), o = $("pkocc"), d = $("pkdays"), ov = o.value || "3", dv = d.value || "3";
  o.innerHTML = [3, 1, 0].map(k => `<option value="${k}">${t("occs")[k]}</option>`).join(""); o.value = ov;
  d.innerHTML = [2, 3, 4, 5, 6, 7].map(k => `<option value="${k}">${J ? `${k}日間（${k - 1}泊）` : `${k} days`}</option>`).join(""); d.value = dv;
  if (!$("pkdate").value) { const x = new Date(); x.setDate(x.getDate() + 1); $("pkdate").value = dayStr(x); }
}
function all(anim) { renderPlus(); $("csearch").placeholder = t("csearchPh"); $("csort").innerHTML = ["new", "worn", "sleep", "color", "kind"].map(k => `<option value="${k}"${(st.csort || "new") === k ? " selected" : ""}>${t("so" + k[0].toUpperCase() + k.slice(1))}</option>`).join(""); renderPC(); renderStarter(); renderNudge(); renderJump(); renderStreak(); $("help").setAttribute("aria-label", t("help")); $("help").title = t("help"); renderText(); renderLook(anim); renderWeek(false); renderCloset(); renderWx(); renderCredits(); if (st.tab === "dx") renderDx(false); if (st.tab === "remix") renderLooks(); renderChat(false); renderLLM(); fillPk(); if (buyC && !buyC.busy) buyRun(false); else renderBuy(); renderLog(); renderPack(); document.dispatchEvent(new Event("ca:lang")); }
function relang(l) {
  st.lang = l;
  const re = L => { if (!L || L.sample) return; Object.assign(L, explain(lookItems(L), { tp: L.tp, occ: L.occ, rain: L.rain })); };
  re(st.look); (st.week || []).forEach(re); save(); all(false);
}

/* ---------- 操作 ---------- */
$("ctl").addEventListener("submit", e => { e.preventDefault(); gen(false); });
$("again").addEventListener("click", () => gen(true));
$("temp").addEventListener("input", e => { $("tv").textContent = deg(+e.target.value); });
$("unit").addEventListener("click", () => { st.unit = useF() ? "C" : "F"; save(); all(false); status(t(useF() ? "unitF" : "unitC")); });
$("occ").addEventListener("click", e => { const b = e.target.closest("[data-o]"); if (!b) return; st.occ = +b.dataset.o; save(); renderText(); });
$("flt").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; st.filter = st.filter === b.dataset.f && b.dataset.f !== "all" ? "all" : b.dataset.f; renderCloset(); });
$("rack").addEventListener("click", e => {
  if (e.target.closest("#addText")) { manual(null); return; }
  const it = e.target.closest("[data-item]"); if (it) { openItem(it.dataset.item); return; }
  const b = e.target.closest("[data-del]"); if (!b) return;
  const n = st.items.findIndex(i => i.id === b.dataset.del); if (n < 0) return;
  lastDel = { item: st.items[n], n }; st.items.splice(n, 1); save(); renderCloset();
  status(`${t("deleted")}：${nm(lastDel.item)}`, () => { st.items.splice(lastDel.n, 0, lastDel.item); save(); renderCloset(); status(""); });
});
$("file").addEventListener("change", async e => { const fs = [...e.target.files]; e.target.value = ""; for (const f of fs) await addPhoto(f); });
$("fcam").addEventListener("change", async e => { const fs = [...e.target.files]; e.target.value = ""; for (const f of fs) await addPhoto(f); });
["rfile", "rcam"].forEach(id => $(id).addEventListener("change", e => { const f = e.target.files[0]; e.target.value = ""; if (f) rxUpload(f); }));
$("looks").addEventListener("click", e => { const b = e.target.closest("[data-look]"); if (b) pickLook(b.dataset.look); });
$("rxphoto").addEventListener("click", e => { if (rxScanning) return; if (!rx || !rx.user) { const b = e.target.closest("[data-rm]"); return; } const rm = e.target.closest("[data-rm]"); if (rm) { rx.items.splice(+rm.dataset.rm, 1); renderRx(false); return; } const pic = e.target.closest("#rxpic"); if (!pic || rx.items.length >= 6) return; const r = pic.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; rx.items.push({ kind: guessKind(fx, fy), color: sampleAt(rx.canvas, fx, fy), x: fx * 100, y: fy * 100 }); renderRx(false); });
$("rxphoto").addEventListener("change", e => { const s = e.target.closest("select[data-k]"); if (s && rx) { rx.items[+s.dataset.k].kind = s.value; renderRx(false); } });
$("rxres").addEventListener("click", e => { if (!e.target.closest("#rxwear") || !rx?.result) return; const ids = rx.result.out.filter(o => o.best).map(o => o.best.i.id); const its = [...new Set(ids)].map(byId).filter(Boolean); st.look = { ids: its.map(i => i.id), occ: st.occ, tp: +$("temp").value, ...explain(its, makeCtx({ occ: st.occ, tp: +$("temp").value })) }; save(); setTab("today"); renderLook(true); $("stage").scrollIntoView({ behavior: "smooth", block: "start" }); });
$("acancel").addEventListener("click", () => { $("addf").hidden = true; pendingImg = null; });
$("addf").addEventListener("submit", e => { e.preventDefault(); const name = $("an").value.trim(); if (!name) return; const k = $("ak").value; st.items.unshift({ id: "u" + Date.now().toString(36), kind: k, cat: KINDS[k][0], name, color: $("acol").value, img: pendingImg || undefined }); pendingImg = null; $("an").value = ""; $("addf").hidden = true; st.filter = "all"; save(); renderCloset(); });
$("clr").addEventListener("click", () => { st.items = st.items.filter(i => !i.sample); if (st.look && !st.look.ids.every(byId)) st.look = null; st.week = null; save(); all(false); });
$("l-ja").addEventListener("click", () => relang("ja"));
$("l-en").addEventListener("click", () => relang("en"));
document.querySelectorAll("[role=tab]").forEach(b => b.addEventListener("click", () => { setTab(b.dataset.tab); save(); }));
document.querySelectorAll(".herebtn").forEach(b => b.addEventListener("click", locHere));
document.querySelectorAll(".cityform").forEach(f => { const go = () => locCity(f.querySelector(".cityin").value); f.querySelector(".citybtn").addEventListener("click", go); f.querySelector(".cityin").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); go(); } }); });
["wkd", "wke"].forEach((id, n) => $(id).addEventListener("change", e => { st.wkOcc[n] = +e.target.value; save(); }));
$("wkgo").addEventListener("click", planWeek);
$("weekgrid").addEventListener("click", e => { const b = e.target.closest("[data-day]"); if (!b) return; const d = st.week[+b.dataset.day]; st.look = { ...d, wx: { code: d.code } }; save(); setTab("today"); renderLook(true); $("stage").scrollIntoView({ behavior: "smooth", block: "start" }); });
$("dxgo").addEventListener("click", () => renderDx(true));
$("pcout").addEventListener("click", e => {
  const b = e.target.closest("[data-pc],[data-pcx]"); if (!b) return;
  if (b.dataset.pc != null) { if (pc) pcChoose(+b.dataset.pc); return; }
  const k = b.dataset.pcx;
  if (k === "selfie") $("pcself").click(); else if (k === "photo") $("pcfile").click(); else if (k === "quiz") pcStart(null);
  else if (k === "quit") { pc = null; renderPC(); } else if (k === "friend") shareFriend(); else if (k === "redo") { st.pc = null; save(); renderPC(true); renderPlus(); }
});
$("plusout").addEventListener("click", async e => {
  const v = e.target.closest("[data-plv]"); if (v) { if (px) plusChoose(+v.dataset.plv); return; }
  const b = e.target.closest("[data-pl]"); if (!b) return; const k = b.dataset.pl;
  if (k === "buy") { if (BUY_URL) open(BUY_URL, "_blank", "noopener"); else status(t("plSoonMsg")); }
  else if (k === "code") { $("plcode").hidden = false; $("plin").focus(); }
  else if (k === "redeem") { b.disabled = true; const ok = await redeem($("plin").value); b.disabled = false; if (ok) { status(t("plThanks")); renderPlus(true); renderStarter(); } else status(t("plBad")); }
  else if (k === "quit") { px = null; renderPlus(); } else if (k === "selfie") $("plself").click(); else if (k === "photo") $("plfile").click(); else if (k === "quiz") plusStart();
  else if (k === "redo") { st.pc16 = null; save(); renderPlus(true); }
});
$("plusout").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "plin") $("plusout").querySelector("[data-pl=redeem]").click(); });
["plself", "plfile"].forEach(id => $(id).addEventListener("change", e => { plusPhoto(e.target.files[0]); e.target.value = ""; }));
["pcself", "pcfile"].forEach(id => $(id).addEventListener("change", e => { pcUpload(e.target.files[0]); e.target.value = ""; }));
$("bycam").addEventListener("change", e => { const f = e.target.files[0]; e.target.value = ""; if (f) buyUpload(f); });
$("byfile").addEventListener("change", e => { const f = e.target.files[0]; e.target.value = ""; if (f) buyUpload(f); });
$("bygo").addEventListener("click", () => { if (buyC && !buyC.busy) { buyC.kind = $("bykind").value; buyC.cat = KINDS[buyC.kind][0]; buyC.color = $("bycol").value; buyRun(true); } else buyManual(); });
$("tab-buy").addEventListener("click", e => {
  if (e.target.closest("#bywish") && buyC && buyR) { st.wish = [{ kind: buyC.kind, color: buyC.color, img: buyC.img, score: buyR.score, verdict: buyR.verdict }, ...(st.wish || [])].slice(0, 12); save(); renderWish(); status(t("byWished")); }
  if (e.target.closest("#bybought") && buyC && buyR) { st.items.unshift({ id: "u" + Date.now().toString(36), kind: buyC.kind, cat: KINDS[buyC.kind][0], color: buyC.color, img: buyC.img || undefined, name: autoName(buyC.kind, buyC.color) }); st.wish = (st.wish || []).filter(w => !(w.img === buyC.img && w.kind === buyC.kind && w.color === buyC.color)); buyC = buyR = null; save(); renderCloset(); renderBuy(); status(t("byAdded")); }
  const wo = e.target.closest("[data-wopen]"); if (wo) { const w = st.wish[+wo.dataset.wopen]; buyC = { id: "cand", kind: w.kind, cat: KINDS[w.kind][0], color: w.color, img: w.img }; buyRun(true); $("tab-buy").scrollIntoView({ behavior: "smooth", block: "start" }); }
  const wd = e.target.closest("[data-wdel]"); if (wd) { st.wish.splice(+wd.dataset.wdel, 1); save(); renderWish(); }
});
$("worn").addEventListener("click", () => { if (st.look && !st.look.sample) markWorn(st.look.ids); });
$("logout").addEventListener("click", e => { const b = e.target.closest("[data-wake]"); if (!b) return; const i = byId(b.dataset.wake); if (!i) return; setTab("chat"); save(); ask(ja() ? `${nm(i)}に合うコーデは？` : `What goes with my ${nm(i).toLowerCase()}?`); $("tab-chat").scrollIntoView({ behavior: "smooth", block: "start" }); });
$("pkgo").addEventListener("click", planPack);
$("pkout").addEventListener("change", e => { const c = e.target.closest("[data-pk]"); if (!c || !st.pack) return; st.pack.done[c.dataset.pk] = c.checked; save(); const P = st.pack, total = P.items.length + P.extras.length, done = Object.values(P.done).filter(Boolean).length; $("pkout").querySelector(".pkprog b").textContent = done; });
$("chform").addEventListener("submit", e => { e.preventDefault(); ask($("chin").value); });
$("sugg").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) ask(b.textContent); });
$("chload").addEventListener("click", llmLoad);
$("choff").addEventListener("click", () => { llmState = "off"; st.llmOn = false; save(); renderLLM(); });
$("chstop").addEventListener("click", () => { if (chatW) chatW.postMessage({ type: "stop" }); });
$("chclr").addEventListener("click", () => { st.chat = []; lastQ = null; save(); renderChat(); });
$("chlog").addEventListener("click", e => {
  const b = e.target.closest("[data-ch]"); if (!b || chatBusy) return;
  const k = b.dataset.ch;
  if (k === "again") ask(ja() ? "別の案" : "Another idea");
  else if (k === "dx") { setTab("dx"); save(); }
  else if (k === "pc") { setTab("dx"); save(); setTimeout(() => $("pcout").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }), 50); }
  else if (k === "pack") { setTab("week"); save(); document.querySelector(".pack").scrollIntoView({ behavior: "smooth", block: "start" }); }
  else if (k === "bcheck") { setTab("buy"); save(); $("tab-buy").scrollIntoView({ behavior: "smooth", block: "start" }); }
  else if (k === "share") { const m = (st.chat || [])[+b.dataset.n]; if (!m || !m.look) return; st.look = { ...m.look }; save(); renderLook(false); share("look", "img"); }
  else if (k === "here") locHere().then(() => { if (st.days) ask(ja() ? "今週の天気は？" : "Weather this week?"); });
  else if (k === "open") { const m = (st.chat || [])[+b.dataset.n]; if (!m || !m.look) return; st.look = { ...m.look }; save(); setTab("today"); renderLook(true); $("stage").scrollIntoView({ behavior: "smooth", block: "start" }); }
});
document.addEventListener("click", e => { const b = e.target.closest("[data-share]"); if (b) share(b.dataset.share, b.dataset.k); });
$("help").addEventListener("click", () => { if (gi >= 0) guideEnd(false); guideWelcome(); });
const hasFriend = !!friendFromURL();
if (hasFriend) setTimeout(showFriend, 600);
else if (!st.guided && !st.items.some(i => !i.sample) && !/noguide/.test(location.search)) setTimeout(() => { if (!st.guided && gi < 0) guideWelcome(); }, 1400);
document.querySelectorAll("[data-data]").forEach(b => b.addEventListener("click", openData));
$("csearch").addEventListener("input", e => { st.csearch = e.target.value; renderCloset(); });
$("csort").addEventListener("change", e => { st.csort = e.target.value; save(); renderCloset(); });
$("cover").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; st.filter = st.filter === b.dataset.f ? "all" : b.dataset.f; save(); renderCloset(); });
$("bkfile").addEventListener("change", e => { backupLoad(e.target.files[0]); e.target.value = ""; });
$("nudge").addEventListener("click", e => { const b = e.target.closest("[data-nu]"); if (!b) return; if (b.dataset.nu === "save") backupSave(); else { st.nudgeOff = dayStr(); save(); renderNudge(); } });
$("look").addEventListener("click", e => { const b = e.target.closest("[data-lock]"); if (b) { e.stopPropagation(); toggleLock(b.dataset.lock); } });
$("bnav").addEventListener("click", e => { const b = e.target.closest("[data-bn]"); if (!b) return; const k = b.dataset.bn; if (k === "snap") { $("fcam").click(); return; } setTab(k); save(); $("studio").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }); });
$("jump").addEventListener("click", e => { e.preventDefault(); setTab("today"); save(); $("studio").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }); if (!st.guided && gi < 0 && !/noguide/.test(location.search)) setTimeout(guideWelcome, still ? 50 : 700); });
askPersist(); setTimeout(dailyAuto, st.loc ? 2500 : 900);
document.querySelectorAll("[data-go]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); const tab = a.dataset.go; if (tab) setTab(tab); $("studio").scrollIntoView({ behavior: "smooth" }); }));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("stage").addEventListener("pointermove", e => { if (still || e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5, g = $("rig"); if (g) { g.style.setProperty("--ry", (x * 14).toFixed(2) + "deg"); g.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg"); } });
$("stage").addEventListener("pointerleave", () => { const g = $("rig"); if (g) { g.style.setProperty("--ry", "0deg"); g.style.setProperty("--rx", "0deg"); } });

if (st.look && !st.look.ids.some(byId)) st.look = null;
st.items = st.items.filter(i => !i.busy);
if (st.days && st.days[0]) { const today = new Date().toISOString().slice(0, 10); wxToday = st.days.find(d => d.date === today) || null; }
setTab(st.tab || "today");
all(true);
if (st.loc) applyLocation(st.loc).catch(() => {});
}
