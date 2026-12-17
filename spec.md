# 1. システムの概要

## 1-1. タスク管理システム

### 目的
日常生活や学校生活で発生する課題や予定を整理し，期限や進捗状況を管理することで，タスクのやり忘れを防ぐことを目的とする．

### 対象ユーザー
学生や社会人など，日常生活や学校生活，仕事におけるタスクを管理したい人を対象とする．

### 主な機能
- タスクの一覧表示
- タスクの詳細表示
- タスクの新規追加
- タスク内容の編集
- タスクの削除

### データ構造

| 項目名 | データ型 | 内容 |
|---|---|---|
| id | Number | タスクを識別する番号 |
| title | String | タスク名 |
| description | String | タスクの説明 |
| dueDate | String | 期限 |
| priority | String | 優先度 |
| status | String | 進捗状況 |

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> taskList: GET /tasks

    taskList : /tasks タスク一覧
    taskDetail : /tasks/:id タスク詳細
    createForm : /tasks/create 新規登録フォーム
    createProcess : POST /tasks 新規登録処理
    editForm : /tasks/edit/:id 編集フォーム
    updateProcess : POST /tasks/update/:id 更新処理
    deleteProcess : GET /tasks/delete/:id 削除処理

    taskList --> taskDetail: タスク名をクリック
    taskList --> createForm: 新規追加
    createForm --> createProcess: 登録
    createProcess --> taskList: 登録後

    taskDetail --> editForm: 編集
    editForm --> updateProcess: 更新
    updateProcess --> taskList: 更新後

    taskDetail --> deleteProcess: 削除
    deleteProcess --> taskList: 削除後
```

## 1-2. アイドル管理システム

### 目的
好きなアイドルグループやメンバーの情報を登録・管理し，自分のお気に入りのメンバーを整理して確認できるようにすることを目的とする．

### 対象ユーザー
好きなアイドルや推しメンバーの情報を整理して管理したい人を対象とする．

### 主な機能
- アイドルの一覧表示
- アイドルの詳細表示
- アイドル情報の新規追加
- アイドル情報の編集
- アイドル情報の削除

### データ構造

| 項目名 | データ型 | 内容 |
|---|---|---|
| id | Number | アイドルを識別する番号 |
| group | String | 所属グループ名 |
| name | String | アイドルの名前 |
| birthday | String | 誕生日 |
| profile | String | プロフィール |
| isFavorite | Boolean | お気に入りかどうか |
| memo | String | 自由記入メモ |

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> idolList: GET /idols

    idolList : /idols アイドル一覧
    idolDetail : /idols/:id アイドル詳細
    createForm : /idols/create 新規登録フォーム
    createProcess : POST /idols 新規登録処理
    editForm : /idols/edit/:id 編集フォーム
    updateProcess : POST /idols/update/:id 更新処理
    deleteProcess : GET /idols/delete/:id 削除処理

    idolList --> idolDetail: アイドル名をクリック
    idolList --> createForm: 新規追加
    createForm --> createProcess: 登録
    createProcess --> idolList: 登録後

    idolDetail --> editForm: 編集
    editForm --> updateProcess: 更新
    updateProcess --> idolList: 更新後

    idolDetail --> deleteProcess: 削除
    deleteProcess --> idolList: 削除後
```

## 1-3. 音楽管理システム

### 目的
好きな楽曲やアーティストの情報を登録・管理し，自分のお気に入りの音楽を一覧で確認できるようにすることを目的とする．

### 対象ユーザー
好きな音楽や楽曲の情報を整理して管理したい人を対象とする．

### 主な機能
- 楽曲の一覧表示
- 楽曲の詳細表示
- 楽曲情報の新規追加
- 楽曲情報の編集
- 楽曲情報の削除

### データ構造

| 項目名 | データ型 | 内容 |
|---|---|---|
| id | Number | 楽曲を識別する番号 |
| title | String | 曲名 |
| artist | String | アーティスト名 |
| genre | String | ジャンル |
| releaseYear | Number | 発売年 |
| isFavorite | Boolean | お気に入りかどうか |
| memo | String | 自由記入メモ |

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> songList: GET /songs

    songList : /songs 楽曲一覧
    songDetail : /songs/:id 楽曲詳細
    createForm : /songs/create 新規登録フォーム
    createProcess : POST /songs 新規登録処理
    editForm : /songs/edit/:id 編集フォーム
    updateProcess : POST /songs/update/:id 更新処理
    deleteProcess : GET /songs/delete/:id 削除処理

    songList --> songDetail: 楽曲名をクリック
    songList --> createForm: 新規追加
    createForm --> createProcess: 登録
    createProcess --> songList: 登録後

    songDetail --> editForm: 編集
    editForm --> updateProcess: 更新
    updateProcess --> songList: 更新後

    songDetail --> deleteProcess: 削除
    deleteProcess --> songList: 削除後
```