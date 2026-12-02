// ① ゴリラの仲間の言葉リスト(配列)。自由に足してOK
const gorillaWords = ["ゴリラ", "バナナ", "森", "ジャングル", "動物", "猿", "筋肉", "胸", "群れ", "力"];

// ② 単語を分ける係(tokenizer)を入れておく箱
let tokenizer = null;

// ③ ページを開いたら、辞書を準備する(インタビューアプリと同じ)
kuromoji.builder({ dicPath: "https://cdn.jsdelivr.net/npm/kuromoji@0.1.2/dict/" })
  .build(function (err, t) {
    if (err) {
      $("#status").text("辞書の読みこみに失敗しました");
      return;
    }
    tokenizer = t;
    $("#status").text("準備OK!");
  });

// ④ 送信ボタンを押したら動く
function sendMessage() {
  if (tokenizer === null) {
    $("#status").text("まだ準備中です");
    return;
  }

  // 1. 入力された文を取り出す
  const text = $("#message").val();

  // 2. 自分の吹き出しをチャットに出す
  $("#chat_log").append('<p class="me">' + text + '</p>');


  // 3. 文を単語に分けて、名詞だけ集める
  const tokens = tokenizer.tokenize(text);
  const nouns = [];
  $.each(tokens, function (i, token) {
    if (token.pos === "名詞") {
      nouns.push(token.surface_form);
    }
  });

  // 4. 名詞のうち、ゴリラの仲間だけ集める ← ここが「近さ」の部分
  const hits = [];
  $.each(nouns, function (i, noun) {
    if (gorillaWords.includes(noun)) {
      hits.push(noun);
    }
  });

  // 5. 返事を作ってチャットに出す(.length = 個数)
  const reply = "ゴリラ度は " + hits.length + "個です!(" + hits.join("、") + ")";
  $("#chat_log").append('<p class="bot">' + reply + '</p>');
  saveChat(text, reply);
  
  // 6. 入力欄を空にする
  $("#message").val("");
}