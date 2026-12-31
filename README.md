# 集章卡

家長替小朋友蓋章的網頁，家人用同一個連結就看到同一張卡。別的家庭打開網站，可以自己開一家，彼此看不到。

- `index.html`、`app.js`：整個網頁，沒有建置步驟。
- 改了 `app.js` 要順手把 `index.html` 裡的 `app.js?v=` 加 1，家人的手機才會馬上拿到新版。
- `config.js`：資料庫位址和公開金鑰，兩個都是可以公開的值。
- `db/001_stampcard.sql`：資料庫的資料表和函式；`db/001_undo.sql` 是整個拿掉。
- `db/002_new_family.sql`：讓別的家庭自己開一家，還有數量上限；`db/002_undo.sql` 是收回，已開好的家庭會留著。

## 開新家庭的上限

現在是一天 30 家（台灣時間）、總共 200 家，由資料庫擋。要改就在 Supabase 的 SQL Editor 跑：

```sql
update stampcard.limits set per_day=30, total=200;
```

`per_day=0` 就是暫停開新的，已經有的家庭照常使用。

這個 repo 只有程式碼。小朋友的名字、章和家庭連結都不在這裡，請不要把家庭連結貼進 repo 或 issue。
