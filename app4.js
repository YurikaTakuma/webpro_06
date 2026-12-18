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

app.listen(8080, () => console.log("Example app listening on port 8080!"));
