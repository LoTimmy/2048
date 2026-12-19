> 本專案是 [gabrielecirulli/2048](https://github.com/gabrielecirulli/2048) 的台灣繁體中文 Fork。

# 2048
這是 [1024](https://play.google.com/store/apps/details?id=com.veewo.a1024) 的小型仿作，以 [Saming's 2048](http://saming.fr/p/2048/)（也是一款仿作）為基礎。2048 間接受到 [Threes](https://asherv.com/threes/) 的啟發。

純粹做好玩的。[來這裡玩！](http://gabrielecirulli.github.io/2048/)

官方 App 也可以在 [Play Store](https://play.google.com/store/apps/details?id=com.gabrielecirulli.app2048) 和 [App Store](https://itunes.apple.com/us/app/2048-by-gabriele-cirulli/id868076805) 找到！

### 貢獻者

[Anna Harren](https://github.com/iirelu/) 和 [sigod](https://github.com/sigod) 是這個儲存庫的維護者。

其他重要的貢獻者：

 - [TimPetricola](https://github.com/TimPetricola) 加入了最高分紀錄的儲存功能
 - [chrisprice](https://github.com/chrisprice) 為手機的滑動操作寫了自訂程式碼
 - [marcingajda](https://github.com/marcingajda) 讓滑動操作能在 Windows Phone 上運作
 - [mgarciaisaia](https://github.com/mgarciaisaia) 加入了對 Android 2.3 的支援

非常感謝 [rayhaanj](https://github.com/rayhaanj)、[Mechazawa](https://github.com/Mechazawa)、[grant](https://github.com/grant)、[remram44](https://github.com/remram44) 和 [ghoullier](https://github.com/ghoullier) 的許多其他優秀貢獻。

### 截圖

<p align="center">
  <img src="https://cloud.githubusercontent.com/assets/1175750/8614312/280e5dc2-26f1-11e5-9f1f-5891c3ca8b26.png" alt="Screenshot"/>
</p>

順帶一提，那張截圖是假的。我從來沒玩到 2048 :smile:

## 參與貢獻
非常歡迎各種修改和改進！歡迎 Fork 後發 Pull Request。請在專屬的 branch 上修改，並請求合併到 `master`！可以的話，送出 PR 前請先確認遊戲完全正常運作，這樣能幫忙加快流程。

[貢獻指南](https://github.com/gabrielecirulli/2048/blob/master/CONTRIBUTING.md)裡也有相同的資訊。

## 授權條款
2048 採用 [MIT 授權條款](https://github.com/gabrielecirulli/2048/blob/master/LICENSE.txt)。

## 贊助
這是我利用空閒時間做的，而且放在 GitHub 上（也就是說我不用付任何主機費用），但如果你喜歡這個遊戲，想請我喝杯咖啡，可以捐款到我的 BTC 地址：`1Ec6onfsQmoP9kkL3zkpB6c5sA4PVcXU2i`。非常感謝！

## 離線快取（service worker）
`sw.js` 會在安裝時預先快取遊戲需要的檔案，讓遊戲離線也能玩。**每次改版（改到 `js/`、`style/`、`meta/` 或任何預先快取的檔案）都要手動把 `sw.js` 裡的 `CACHE` 版本號加一**（例如 `2048-v1` → `2048-v2`），舊快取才會被清掉、玩家才會拿到新檔案。新增或刪除檔案時也要同步更新 `PRECACHE` 清單，清單裡有不存在的檔案會讓安裝失敗。

只改 `index.html` 不加版本號也會生效（首頁是 network-first），但加一下比較保險。改版後玩家第一次重新整理拿到新首頁，第二次重新整理才會拿到新的 JS／CSS。
