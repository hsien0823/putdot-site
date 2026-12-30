# putdot.tw

putdot（家用版）與 putdot Works（工廠版）的官方網站，以 GitHub Pages 提供。

- https://putdot.tw/ 官網首頁（英文）、 https://putdot.tw/zh/ （繁體中文）。兩頁版面相同，改內容時要一起改
- App 畫面放在 `img/`（英文）和 `img/zh/`（中文）
- 可以操作的示範（首屏的房子、使用教學的手機）在 `demo.js`、`demo.css`，兩種語言共用。改這兩個檔時，把兩個首頁裡的 `?v=` 數字加一，訪客才會拿到新版
- https://putdot.tw/privacy 、 https://putdot.tw/support （中文，App Store 上架資料有連到，網址不能改）；英文版在 /en/privacy 、 /en/support ，改內容時要一起改
- https://putdot.tw/works/privacy 、 https://putdot.tw/works/support
- `sitemap.xml`、`robots.txt`：給搜尋引擎看的網頁清單。新增或刪除頁面時要一起改 `sitemap.xml`；頁面內容大改時把該頁的 `<lastmod>` 改成當天
