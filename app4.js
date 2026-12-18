"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});


// タスク管理システム

app.use(express.urlencoded({ extended: true }));

let tasks = [
  {
    id: 1,
    title: "レポートを提出する",
    description: "Webプログラミングのレポートを作成する",
    dueDate: "2026-12-20",
    priority: "高",
    status: "進行中"
  },
  {
    id: 2,
    title: "授業の復習",
    description: "今日の授業内容を復習する",
    dueDate: "2026-12-22",
    priority: "中",
    status: "未着手"
  },
  {
    id: 3,
    title: "数学の試験勉強",
    description: "試験用対策プリントを解く",
    dueDate: "2026-12-23",
    priority: "高",
    status: "進行中"
  },
  {
    id: 4,
    title: "Webプロの課題を完成させる",
    description: "スライドを読んで，プログラムを作る",
    dueDate: "2026-12-26",
    priority: "高",
    status: "未着手"
  },
  {
    id: 5,
    title: "アルバイトのシフト確認",
    description: "カレンダーに予定を登録する",
    dueDate: "2026-12-25",
    priority: "中",
    status: "完了"
  },
  {
    id: 7,
    title: "友人との予定の確認",
    description: "カレンダーに登録する",
    dueDate: "2026-12-27",
    priority: "低",
    status: "完了"
  },
  {
    id: 8,
    title: "部屋の掃除",
    description: "年末に向けていらないものを捨てる",
    dueDate: "2026-12-28",
    priority: "低",
    status: "未着手"
  },
  {
    id: 9,
    title: "提出課題の最終確認",
    description: "倫理の最終レポートを提出する",
    dueDate: "2026-12-29",
    priority: "高",
    status: "進行中"
  },
  {
    id: 10,
    title: "来週の予定の整理",
    description: "予定が間違ってカレンダーに入っていないか確認する",
    dueDate: "2026-12-30",
    priority: "中",
    status: "未着手"
  }
  
];

let nextId = 11;

app.get("/tasks", (req, res) => {
  res.render("tasks/index", { tasks: tasks });
});

app.get("/tasks/create", (req, res) => {
  res.render("tasks/create");
});

app.post("/tasks", (req, res) => {
  const task = {
    id: nextId++,
    title: req.body.title,
    description: req.body.description,
    dueDate: req.body.dueDate,
    priority: req.body.priority,
    status: req.body.status
  };

  tasks.push(task);
  res.redirect("/tasks");
});

app.get("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).send("タスクが見つかりません");
  }

  res.render("tasks/detail", { task: task });
});

app.get("/tasks/edit/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).send("タスクが見つかりません");
  }

  res.render("tasks/edit", { task: task });
});

app.post("/tasks/update/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).send("タスクが見つかりません");
  }

  task.title = req.body.title;
  task.description = req.body.description;
  task.dueDate = req.body.dueDate;
  task.priority = req.body.priority;
  task.status = req.body.status;

  res.redirect("/tasks");
});

app.get("/tasks/delete/:id", (req, res) => {
  tasks = tasks.filter(t => t.id !== Number(req.params.id));
  res.redirect("/tasks");
});

let songs = [
  {
    id: 1,
    title: "あの子コンプレックス",
    artist: "＝LOVE",
    releaseYear: 2022,
    mood: "エモい",
    isFavorite: true,
    memo: "イコラブといえばキラキラソングが定番ですが，切ない失恋ソングもいいんですよ．"
  },
  {
    id: 2,
    title: "ロックスター様",
    artist: "≒joy",
    releaseYear: 2026,
    mood: "かっこいい",
    isFavorite: false,
    memo: "イコラブの妹分のニアジョイの最新シングルです．過去最高売り上げを記録しており，勢いがあるアイドル．"
  },
  {
    id: 3,
    title: "愛くださいませ",
    artist: "≠ME",
    releaseYear: 2026,
    mood: "かっこいい",
    isFavorite: true,
    memo: "イコラブの妹分ノイミーの楽曲．グループで一番バズった曲でしょう．"
  },
  {
    id: 4,
    title: "かわいいだけじゃだめですか？",
    artist: "CUTIE STREET",
    releaseYear: 2025,
    mood: "かわいい",
    isFavorite: false,
    memo: "キューストの記念すべきデビュー曲！振り付けも真似しやすくて耳に残るサウンドが印象的です．"
  },
  {
    id: 5,
    title: "わたしの一番かわいいところ",
    artist: "FRUITS ZIPPER",
    releaseYear: 2022,
    mood: "かわいい",
    isFavorite: false,
    memo: "フルーツジッパーの記念すべきデビュー曲！事務所に光を与えた曲ですね．"
  },
{
    id: 6,
    title: "Yes!東京",
    artist: "Ebidan",
    releaseYear: 2026,
    mood: "ポップ",
    isFavorite: true,
    memo: "Ebidanの15周年記念ソングとして制作されたにも関わらず，ミリオンヒット．紅白見てください．"
  },
  {
    id: 7,
    title: "3XL",
    artist: "Number_i",
    releaseYear: 2026,
    mood: "かわいい",
    isFavorite: false,
    memo: "癖強い曲しか出してないイメージだけど，そんなことないよ．"
  },
  {
    id: 8,
    title: "#ラブコード",
    artist: "iLife!",
    releaseYear: 2025,
    mood: "かっこいい",
    isFavorite: true,
    memo: "煽りも含めて，ライブ受けがいい曲．もはや地下アイドルではありません．"
  },
  {
    id: 9,
    title: "倍々FIGHT!",
    artist: "CANDY TUNE",
    releaseYear: 2025,
    mood: "かわいい",
    isFavorite: false,
    memo: "カラオケで盛り上がる曲☝️早口パートが癖になります．"
  },
  {
    id: 10,
    title: "愛のかたまり",
    artist: "DOMOTO",
    releaseYear: 2001,
    mood: "落ち着く",
    isFavorite: false,
    memo: "メンヘラクリスマスソング"
  },
  {
    id: 11,
    title: "ダイヤモンドスマイル",
    artist: "なにわ男子",
    releaseYear: 2022,
    mood: "エモい",
    isFavorite: true,
    memo: "ジャニーズの血を存分に味わえる楽曲．キラキラしすぎて眩しい．"
  },
  {
    id: 12,
    title: "RUN",
    artist: "Sexy Zone",
    releaseYear: 2020,
    mood: "エモい",
    isFavorite: false,
    memo: "疾走感があってドラマの主題歌にしてはできすぎてますね．"
  },
  {
    id: 13,
    title: "シンデレラガール",
    artist: "king & prince",
    releaseYear: 2018,
    mood: "落ち着く",
    isFavorite: true,
    memo: "キンプリのデビュー曲．これ以上のデビュー曲はないです．"
  },
  {
    id: 14,
    title: "DEAR MY LOVER",
    artist: "Hey! Say! JUMP",
    releaseYear: 2023,
    mood: "エモい",
    isFavorite: false,
    memo: "何年経ってもキラキラを与えてくれてありがとう．"
  },
  {
    id: 15,
    title: "ラブリーズン",
    artist: "原因は自分にある．",
    releaseYear: 2026,
    mood: "かっこいい",
    isFavorite: false,
    memo: "今来てるげんじぶ！いまだに何故大衆受けしてるのかわかりません．"
  },
  {
    id: 16,
    title: "アイドルパワー",
    artist: "M!LK",
    releaseYear: 2026,
    mood: "ポップ",
    isFavorite: true,
    memo: "M!LKといえば流行った曲しかないやろみたいなイメージだと思いますが，王道キラキラもできるんですよ．"
  },
  {
    id: 17,
    title: "初恋サイダー",
    artist: "Buono!",
    releaseYear: 2012,
    mood: "かわいい",
    isFavorite: false,
    memo: "リバイラルヒットとはこのこと．当時に知りたかったです．"
  },
  {
    id: 18,
    title: "PERIOD.",
    artist: "IMP.",
    releaseYear: 2026,
    mood: "落ち着く",
    isFavorite: true,
    memo: "IMP.初のバラード曲．これからの冬にぴったりです．"
  },
  {
    id: 19,
    title: "One Love",
    artist: "嵐",
    releaseYear: 2025,
    mood: "エモい",
    isFavorite: false,
    memo: "王道キラキラを与えてくれてたのって嵐なんですね．今までありがとう．"
  },
  {
    id: 20,
    title: "わたし",
    artist: "SixTONES",
    releaseYear: 2022,
    mood: "落ち着く",
    isFavorite: false,
    memo: "SixTONESって暴れてるイメージしかないけど，実は落ち着いている曲もある．"
  },
    {
    id: 21,
    title: "ブラザービート",
    artist: "Snow Man",
    releaseYear: 2022,
    mood: "ポップ",
    isFavorite: true,
    memo: "運動会とかで使われてるイメージ！ダンスがキャッチーです．"
  },
  {
    id: 22,
    title: "仮契約のシンデレラ",
    artist: "私立恵比寿中学",
    releaseYear: 2013,
    mood: "ポップ",
    isFavorite: false,
    memo: "Tiktokで使われて再流行．スターダストってすごい．"
  },
  {
    id: 23,
    title: "ビリビリラブゲーム",
    artist: "のんふぃく！",
    releaseYear: 2026,
    mood: "かっこいい",
    isFavorite: true,
    memo: "日本武道館決定しましたね．歌い出しで毎回感動します．"
  },
  {
    id: 24,
    title: "YOU",
    artist: "KAT-TUN",
    releaseYear: 2026,
    mood: "落ち着く",
    isFavorite: false,
    memo: "解散しちゃったけどいい曲ですね．"
  },
  {
    id: 25,
    title: "Golden Sun",
    artist: "ONE N' ONLY",
    releaseYear: 2026,
    mood: "ポップ",
    isFavorite: false,
    memo: "いつ聞いても気分が上がる曲です！落ち込んだら聴きましょう！"
  }
];

let nextSongId = 26;

app.get("/songs", (req, res) => {
  res.redirect("/songs/recommend");
});

app.get("/songs/create", (req, res) => {
  res.render("songs/create");
});

app.post("/songs", (req, res) => {
  const song = {
    id: nextSongId++,
    title: req.body.title,
    artist: req.body.artist,
    releaseYear: Number(req.body.releaseYear),
    mood: req.body.mood,
    isFavorite: req.body.isFavorite === "true",
    memo: req.body.memo
  };

  songs.push(song);
  res.redirect("/songs");
});

app.get("/songs/recommend", (req, res) => {
  const selectedMood = req.query.mood;

  let recommendedSongs = [];

  if (selectedMood) {
    recommendedSongs = songs
      .filter(s => s.mood === selectedMood)
      .slice(0, 5);
  }

  res.render("songs/recommend", {
    selectedMood: selectedMood,
    recommendedSongs: recommendedSongs
  });
});

app.get("/songs/:id", (req, res) => {
  const song = songs.find(s => s.id === Number(req.params.id));

  if (!song) {
    return res.status(404).send("楽曲が見つかりません");
  }

  res.render("songs/detail", { song: song });
});


app.get("/songs/edit/:id", (req, res) => {
  const song = songs.find(s => s.id === Number(req.params.id));

  if (!song) {
    return res.status(404).send("楽曲が見つかりません");
  }

  res.render("songs/edit", { song: song });
});

app.post("/songs/update/:id", (req, res) => {
  const song = songs.find(s => s.id === Number(req.params.id));

  if (!song) {
    return res.status(404).send("楽曲が見つかりません");
  }

  song.title = req.body.title;
  song.artist = req.body.artist;
  song.releaseYear = Number(req.body.releaseYear);
  song.mood = req.body.mood;
  song.isFavorite = req.body.isFavorite === "true";
  song.memo = req.body.memo;

  res.redirect("/songs");
});

app.get("/songs/delete/:id", (req, res) => {
  songs = songs.filter(s => s.id !== Number(req.params.id));
  res.redirect("/songs");
});

// アイドル管理システム

let idols = [
  {
    id: 1,
    group: "＝LOVE",
    name: "佐々木舞香",
    birthday: "2000-01-21",
    profile: "＝LOVEのメンバー",
    isFavorite: true,
    memo: "歌声が魅力的"
  },
  {
    id: 2,
    group: "≠ME",
    name: "鈴木瞳美",
    birthday: "2001-04-13",
    profile: "≠MEのメンバー",
    isFavorite: true,
    memo: "表情が魅力的"
  },
  {
    id: 3,
    group: "≒JOY",
    name: "江角怜音",
    birthday: "2005-04-26",
    profile: "≒JOYのメンバー",
    isFavorite: false,
    memo: "パフォーマンスが魅力的"
  }
];

let nextIdolId = 4;

// アイドル一覧
app.get("/idols", (req, res) => {
  res.render("idols/index", {
    idols: idols
  });
});

// アイドル新規登録
app.get("/idols/create", (req, res) => {
  res.render("idols/create");
});

app.post("/idols", (req, res) => {
  const newIdol = {
    id: nextIdolId,
    group: req.body.group,
    name: req.body.name,
    birthday: req.body.birthday,
    profile: req.body.profile,
    isFavorite: req.body.isFavorite === "true",
    memo: req.body.memo
  };

  idols.push(newIdol);
  nextIdolId++;

  res.redirect("/idols");
});

// アイドル詳細
app.get("/idols/:id", (req, res) => {
  const idol = idols.find(i => i.id === Number(req.params.id));

  if (!idol) {
    return res.status(404).send("アイドルが見つかりません");
  }

  res.render("idols/detail", {
    idol: idol
  });
});

app.listen(8080, () => {
  console.log("サーバーが起動しました");
});
