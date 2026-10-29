PHẾ LIỆU THUẦN TUẤT — LANDING PAGE CHUYÊN NGHIỆP
===================================================
Website thu mua phế liệu tại Sóc Sơn, Hà Nội.
Thiết kế công nghiệp nền đen - vàng theo mockup tham chiếu.

1. CẤU TRÚC FILE DỰ ÁN:
- index.html   : Cấu trúc HTML, bố cục 2 cột, hero banner, các section và cụm nút nổi.
- style.css    : Giao diện nền đen than (#0D1113), điểm nhấn vàng (#FFB91F), responsive toàn diện.
- script.js    : Cấu hình tập trung liên kết Gọi điện, Zalo, Google Maps và xử lý biểu mẫu.
- images/      : Thư mục chứa hình ảnh thực tế và logo:
    * logo.jpg            : Logo chính thức của website
    * hero-scrap.jpg      : Hình nền bãi phế liệu khu vực Hero
    * scrap-iron.jpg      : Ảnh thực tế sắt thép
    * scrap-copper.jpg    : Ảnh thực tế đồng & dây điện
    * scrap-aluminum.jpg  : Ảnh thực tế nhôm
    * scrap-inox.jpg      : Ảnh thực tế inox
    * scrap-machinery.jpg : Ảnh thực tế máy móc cũ
    * scrap-worker.jpg    : Ảnh kiểm tra/phân loại phế liệu
    * scrap-truck.jpg     : Ảnh xe tải vận chuyển phế liệu
    * socson-landscape.jpg: Ảnh khu vực Sóc Sơn

2. VỊ TRÍ CẤU HÌNH THÔNG TIN CỬA HÀNG (script.js):
Mở file `script.js` ở các dòng đầu tiên (dòng 13 - 22):

const STORE = {
  // 1) SỐ ĐIỆN THOẠI CỬA HÀNG (Dùng cho tất cả nút gọi và liên kết tel:)
  phone: "0356150182",

  // 2) ĐƯỜNG DẪN ZALO CỦA CỬA HÀNG (Dùng cho tất cả nút Zalo)
  zaloUrl: "https://zalo.me/0356150182",

  // 3) ĐƯỜNG DẪN GOOGLE MAPS CHÍNH THỨC (Đã cài đặt theo yêu cầu)
  mapUrl: "https://maps.app.goo.gl/WYiojhVx3SYwrc7X6?g_st=ic"
};

* Nếu để trống hoặc đặt chuỗi mẫu (chưa cấu hình), website sẽ tự động bật hộp thoại thông báo hướng dẫn thay vì mở liên kết lỗi.

3. CỤM NÚT NỔI CỐ ĐỊNH BÊN PHẢI MÀN HÌNH (Vị trí khoanh đỏ):
- Gồm 3 nút đồng bộ:
  1. Liên hệ ngay (Nền vàng, chữ đen, icon điện thoại) -> Gọi điện thoại
  2. Nhắn tin (Nền xanh Zalo, chữ trắng, icon Zalo)     -> Mở Zalo cửa hàng
  3. Google Maps (Nền trắng, chữ tối, icon Maps)         -> Mở Google Maps chỉ đường
- Trên điện thoại (màn hình nhỏ), tự động chuyển đổi thành thanh liên hệ cố định dưới đáy màn hình để không che khuất biểu mẫu và nội dung.
