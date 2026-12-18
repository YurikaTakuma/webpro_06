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
    mood: "ポップ",
    isFavorite: true,
    memo: "明るく元気な曲"
  },
  {
    id: 2,
    title: "ロックスター様",
    artist: "≒joy",
    releaseYear: 2026,
    mood: "エモい",
    isFavorite: false,
    memo: "切ない雰囲気の曲"
  },
  {
    id: 3,
    title: "愛くださいませ",
    artist: "≠ME",
    releaseYear: 2026,
    mood: "かっこいい",
    isFavorite: true,
    memo: "ダンスが印象的な曲"
  },
  {
    id: 4,
    title: "かわいいだけじゃだめですか？",
    artist: "CUTIE STREET",
    releaseYear: 2025,
    mood: "かわいい",
    isFavorite: false,
    memo: "かわいらしい曲"
  },
  {
    id: 5,
    title: "わたしの一番かわいいところ",
    artist: "FRUITS ZIPPER",
    releaseYear: 2022,
    mood: "落ち着く",
    isFavorite: false,
    memo: "ゆったり聴ける曲"
  }
{
    id: 6,
    title: "Yes!東京",
    artist: "Ebidan",
    releaseYear: 2026,
    mood: "ポップ",
    isFavorite: true,
    memo: "明るく元気な曲"
  },
  {
    id: 7,
    title: "3XL",
    artist: "Number_i",
    releaseYear: 2026,
    mood: "エモい",
    isFavorite: false,
    memo: "切ない雰囲気の曲"
  },
  {
    id: 8,
    title: "#ラブコード",
    artist: "iLife!",
    releaseYear: 2025,
    mood: "かっこいい",
    isFavorite: true,
    memo: "ダンスが印象的な曲"
  },
  {
    id: 9,
    title: "倍々FIGHT!",
    artist: "CANDY TUNE",
    releaseYear: 2025,
    mood: "かわいい",
    isFavorite: false,
    memo: "かわいらしい曲"
  },
  {
    id: 10,
    title: "愛のかたまり",
    artist: "DOMOTO",
    releaseYear: 2001,
    mood: "落ち着く",
    isFavorite: false,
    memo: "ゆったり聴ける曲"
  }
  {
    id: 11,
    title: "ダイヤモンドスマイル",
    artist: "なにわ男子",
    releaseYear: 2022,
    mood: "ポップ",
    isFavorite: true,
    memo: "明るく元気な曲"
  },
  {
    id: 12,
    title: "RUN",
    artist: "Sexy Zone",
    releaseYear: 2020,
    mood: "エモい",
    isFavorite: false,
    memo: "切ない雰囲気の曲"
  },
  {
    id: 13,
    title: "シンデレラガール",
    artist: "king & prince",
    releaseYear: 2029,
    mood: "かっこいい",
    isFavorite: true,
    memo: "ダンスが印象的な曲"
  },
  {
    id: 14,
    title: "DEAR MY LOVER",
    artist: "Hey! Say! JUMP",
    releaseYear: 2023,
    mood: "かわいい",
    isFavorite: false,
    memo: "かわいらしい曲"
  },
  {
    id: 15,
    title: "ラブリーズン",
    artist: "原因は自分にある．",
    releaseYear: 2026,
    mood: "落ち着く",
    isFavorite: false,
    memo: "ゆったり聴ける曲"
  },
  {
    id: 16,
    title: "アイドルパワー",
    artist: "M!LK",
    releaseYear: 2026,
    mood: "ポップ",
    isFavorite: true,
    memo: "明るく元気な曲"
  },
  {
    id: 17,
    title: "初恋サイダー",
    artist: "Buono!",
    releaseYear: 2012,
    mood: "エモい",
    isFavorite: false,
    memo: "切ない雰囲気の曲"
  },
  {
    id: 18,
    title: "ミチシルベ",
    artist: "IMP.",
    releaseYear: 2024,
    mood: "かっこいい",
    isFavorite: true,
    memo: "ダンスが印象的な曲"
  },
  {
    id: 19,
    title: "One Love",
    artist: "嵐",
    releaseYear: 2025,
    mood: "かわいい",
    isFavorite: false,
    memo: "かわいらしい曲"
  },
  {
    id: 20,
    title: "青春アミーゴ",
    artist: "修二と彰",
    releaseYear: 2005,
    mood: "落ち着く",
    isFavorite: false,
    memo: "ゆったり聴ける曲"
  },
    {
    id: 21,
    title: "ブラザービート",
    artist: "Snow Man",
    releaseYear: 2022,
    mood: "ポップ",
    isFavorite: true,
    memo: "明るく元気な曲"
  },
  {
    id: 22,
    title: "仮契約のシンデレラ",
    artist: "私立恵比寿中学",
    releaseYear: 2013,
    mood: "エモい",
    isFavorite: false,
    memo: "切ない雰囲気の曲"
  },
  {
    id: 23,
    title: "ビリビリラブゲーム",
    artist: "のんふぃく！",
    releaseYear: 2026,
    mood: "かっこいい",
    isFavorite: true,
    memo: "ダンスが印象的な曲"
  },
  {
    id: 24,
    title: "愛MUST BE",
    artist: "櫻坂46",
    releaseYear: 2026,
    mood: "かわいい",
    isFavorite: false,
    memo: "かわいらしい曲"
  },
  {
    id: 25,
    title: "Golden Sun",
    artist: "ONE N' ONLY",
    releaseYear: 2026,
    mood: "落ち着く",
    isFavorite: false,
    memo: "ゆったり聴ける曲"
  }
];

let nextSongId = 26;

app.get("/songs", (req, res) => {
  res.render("songs/index", { songs: songs });
});

app.get("/songs/create", (req, res) => {
  res.render("songs/create");
});

app.post("/songs", (req, res) => {
  const song = {
    id: nextSongId++,
    title: req.body.title,
    artist: req.body.artist,
    genre: req.body.genre,
    releaseYear: Number(req.body.releaseYear),
    mood: req.body.mood,
    isFavorite: req.body.isFavorite === "true",
    memo: req.body.memo
  };

  songs.push(song);
  res.redirect("/songs");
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
  song.genre = req.body.genre;
  song.releaseYear = Number(req.body.releaseYear);
  song.mood = req.body.mood;
  song.isFavorite = req.body.isFavorite === "true";
  song.memo = req.body.memo;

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

app.get("/songs/delete/:id", (req, res) => {
  songs = songs.filter(s => s.id !== Number(req.params.id));
  res.redirect("/songs");
});

app.listen(8080, () => {
  console.log("サーバーが起動しました");
});
