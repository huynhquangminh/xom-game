# XómGem – landing page

Trang web tĩnh (HTML + CSS + một chút JS, không cần build, không cần server) để giới thiệu app XómGem và phục vụ việc nộp lên App Store.

| Trang | Đường dẫn | Dùng cho ô nào trên App Store Connect |
|---|---|---|
| Trang chủ | `/` | Marketing URL (không bắt buộc) |
| Hỗ trợ | `/support/` | **Support URL** (bắt buộc) |
| Chính sách quyền riêng tư | `/privacy/` | **Privacy Policy URL** (bắt buộc) + link trong Cài đặt của app |
| app-ads.txt | `/app-ads.txt` | AdMob (xem bước 3) |

Mỗi trang có đủ tiếng Việt và tiếng Anh. Ngôn ngữ được chọn theo thứ tự: `?lang=vi|en` trên URL → lựa chọn đã lưu → ngôn ngữ trình duyệt (máy tiếng Việt → VI, còn lại → EN). Nút VI/EN ở menu để đổi.

## Cấu trúc

```
index.html            trang chủ
privacy/index.html    chính sách quyền riêng tư
support/index.html    hỗ trợ + câu hỏi thường gặp
404.html
app-ads.txt
.nojekyll             để GitHub Pages không xử lý file bằng Jekyll
assets/css/style.css  giao diện (phong cách Core: viền đen đậm, màu phẳng, cạnh dưới dày)
assets/css/fonts.css  khai báo font
assets/js/main.js     đổi ngôn ngữ + menu điện thoại
assets/fonts/         Baloo 2 ExtraBold + Nunito 400/700/800 (woff2, chỉ bộ latin/latin-ext/vietnamese) + giấy phép SIL OFL
assets/img/           icon app, favicon, ảnh chia sẻ (og-image.jpg), games/ = ảnh bìa 20 game (webp 600×400)
```

Ảnh lấy từ project app: `app/assets/resources/catalog/game-XX/cover.png` và `store-assets/icons/ios/AppStore-1024.png`. Có game mới thì thêm ảnh vào `assets/img/games/` và thêm một thẻ `<li class="game">` trong `index.html`, rồi sửa chữ "20 game" và số cột `grid-column: span …` của thẻ `.game.soon` trong `style.css` cho hàng cuối vừa khít.

**Sửa chữ:** mỗi câu có 2 bản nằm cạnh nhau: `<span class="vi">…</span><span class="en">…</span>` (hoặc `<p class="vi">` / `<p class="en">`). Sửa câu nào thì sửa cả hai bản.

## Xem thử trên máy

```bash
cd landing-page-supper-game
python3 -m http.server 8000
# mở http://localhost:8000
```

## Việc cần làm trước khi dùng

1. **Email liên hệ**: đã điền `huynhtony08@gmail.com` (chân trang, trang Quyền riêng tư, trang Hỗ trợ). Muốn đổi email khác thì thay chuỗi này ở mọi file `.html`.

2. **Host trên Cloudflare (Workers)**: repo có `wrangler.jsonc` (phục vụ cả thư mục như trang tĩnh, không cần build) và `.assetsignore` (những file không đưa lên web: README, cấu hình…). Trong Cloudflare, Worker `landing-page-supper-game` phải **nối với repo GitHub này** (Settings › Build › Git repository), build command để trống, deploy command `npx wrangler deploy`. Mỗi lần push lên nhánh `master` là trang tự cập nhật.
   - Tên trong `wrangler.jsonc` (`"name"`) phải trùng tên Worker. Đổi tên Worker thì sửa cả ở đây.
   - Địa chỉ: `https://landing-page-supper-game.minhhuynh.workers.dev` (+ `/privacy/`, `/support/`). Gắn tên miền riêng sau ở Settings › Domains & Routes.
   - Trang nằm ở gốc tên miền, nên `404.html` dùng đường dẫn tuyệt đối (`/assets/...`); các trang khác dùng đường dẫn tương đối.

3. **app-ads.txt**: AdMob đọc file ở gốc tên miền của Marketing URL trên App Store, tức `https://<địa chỉ trang>/app-ads.txt`. Host ở gốc tên miền như trên là đọc được. Sau khi điền Marketing URL, đợi khoảng 24 giờ rồi xem trạng thái app-ads.txt trong AdMob.
   Nội dung file: `google.com, pub-7529693328536425, DIRECT, f08c47fec0942fa0` (mã nhà xuất bản lấy từ mã app AdMob trong `Info.plist`).

4. **Khi app đã lên App Store**: trong `index.html` có 2 nút "Sắp có trên App Store" (`data-appstore`, `aria-disabled="true"`). Thay bằng huy hiệu chính thức "Download on the App Store" của Apple (tải ở trang Apple Marketing Resources, không tự vẽ) và link `https://apps.apple.com/app/id…`. Sửa luôn câu "Đang hoàn thiện…, sắp mở cửa" ở khối cuối trang.

5. **Nối với app**: dòng "Chính sách quyền riêng tư" trong Cài đặt (`SettingsModal.ts`, hiện là "sẽ có sau") cần mở URL `/privacy/` (Apple yêu cầu có link trong app). Việc này làm trong project app.

6. **App Store Connect**: điền Privacy Policy URL, Support URL, Marketing URL. Nhãn *App Privacy* phải khớp mục 3 của chính sách. Khi khai, đối chiếu với tài liệu "Data disclosure" của Google Mobile Ads SDK; thường gồm: Identifiers › Device ID (dùng để theo dõi), Usage Data › Advertising Data / Product Interaction, Diagnostics, Location › Coarse Location (suy ra từ IP).

7. **Khi chính sách thay đổi**: sửa nội dung trong `privacy/index.html` (cả bản VI và EN) và ngày "Cập nhật lần cuối / Last updated".

## Giấy phép font

Baloo 2 và Nunito dùng giấy phép SIL Open Font License 1.1 (`assets/fonts/OFL-*.txt`).
