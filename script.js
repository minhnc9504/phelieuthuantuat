/* ==========================================================================
   Phế Liệu Thuần Tuất — JavaScript
   ==========================================================================
   HƯỚNG DẪN CẤU HÌNH THÔNG TIN CỬA HÀNG:
   Thay thế các giá trị bên dưới bằng thông tin thực tế của Phế Liệu Thuần Tuất:
   - phone:   Số điện thoại gọi cửa hàng (VD: "0912345678" hoặc "0356150182")
   - zaloUrl: Đường dẫn Zalo cá nhân / OA (VD: "https://zalo.me/0356150182")
   - mapUrl:  Đường dẫn Google Maps chính thức của cửa hàng
   ========================================================================== */
const STORE = {
  // 1) SỐ ĐIỆN THOẠI CỬA HÀNG
  phone: "0356150182",

  // 2) ĐƯỜNG DẪN ZALO LIÊN HỆ CỦA CỬA HÀNG
  zaloUrl: "https://zalo.me/0356150182",

  // 3) ĐƯỜNG DẪN GOOGLE MAPS CHÍNH THỨC (THEO YÊU CẦU)
  mapUrl: "https://maps.app.goo.gl/WYiojhVx3SYwrc7X6?g_st=ic"
};

// Kiểm tra xem giá trị cấu hình có hợp lệ (không trống và không chứa placeholder ví dụ)
function isConfigured(value) {
  if (!value || typeof value !== "string") return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  const placeholders = [
    "thay_bang",
    "so_dien_thoai",
    "849xxxxxxxx",
    "xxxxxxxx",
    "link_zalo",
    "example",
    "your_phone"
  ];
  return !placeholders.some((p) => trimmed.toLowerCase().includes(p));
}

// Dialog thông báo
const noticeDialog = document.getElementById("noticeDialog");
const closeDialog = document.getElementById("closeDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogDesc = document.getElementById("dialogDesc");

function showNotice(title, desc) {
  if (dialogTitle && title) dialogTitle.textContent = title;
  if (dialogDesc && desc) dialogDesc.innerHTML = desc;

  if (noticeDialog && typeof noticeDialog.showModal === "function") {
    noticeDialog.showModal();
  } else {
    alert(title ? `${title}\n\n${desc}` : desc);
  }
}

closeDialog?.addEventListener("click", () => noticeDialog?.close());
noticeDialog?.addEventListener("click", (event) => {
  if (event.target === noticeDialog) noticeDialog.close();
});

// Đồng bộ toàn bộ liên kết Gọi điện, Zalo và Google Maps
function setupContactLinks() {
  const phoneValid = isConfigured(STORE.phone);
  const zaloValid = isConfigured(STORE.zaloUrl);
  const mapValid = isConfigured(STORE.mapUrl);

  // Danh sách tất cả nút Gọi điện trên trang
  const callButtons = [
    document.getElementById("headerCallBtn"),
    document.getElementById("heroCallBtn"),
    document.getElementById("floatCallBtn"),
    document.getElementById("bannerCallBtn"),
    document.getElementById("footerCallBtn"),
    document.getElementById("mobileCallBtn")
  ].filter(Boolean);

  callButtons.forEach((btn) => {
    if (phoneValid) {
      const cleanPhone = STORE.phone.replace(/[^\d+]/g, "");
      btn.href = `tel:${cleanPhone}`;
      btn.onclick = null;
    } else {
      btn.href = "#";
      btn.onclick = (e) => {
        e.preventDefault();
        showNotice(
          "Cần cập nhật số điện thoại",
          "Vui lòng cấu hình số điện thoại thật của cửa hàng trong file <code>script.js</code> (biến <code>STORE.phone</code>) trước khi sử dụng."
        );
      };
    }
  });

  // Danh sách tất cả nút Zalo trên trang
  const zaloButtons = [
    document.getElementById("heroZaloBtn"),
    document.getElementById("floatZaloBtn"),
    document.getElementById("footerZaloBtn"),
    document.getElementById("mobileZaloBtn")
  ].filter(Boolean);

  zaloButtons.forEach((btn) => {
    if (zaloValid) {
      btn.href = STORE.zaloUrl;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
      btn.onclick = null;
    } else {
      btn.href = "#";
      btn.onclick = (e) => {
        e.preventDefault();
        showNotice(
          "Cần cập nhật đường dẫn Zalo",
          "Vui lòng cấu hình đường dẫn Zalo thật của cửa hàng trong file <code>script.js</code> (biến <code>STORE.zaloUrl</code>) trước khi sử dụng."
        );
      };
    }
  });

  // Danh sách tất cả nút Google Maps trên trang
  const mapButtons = [
    document.getElementById("floatMapBtn"),
    document.getElementById("areaMapBtn"),
    document.getElementById("footerMapBtn"),
    document.getElementById("mobileMapBtn")
  ].filter(Boolean);

  mapButtons.forEach((btn) => {
    if (mapValid) {
      btn.href = STORE.mapUrl;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
    }
  });
}

// Quản lý Form Liên hệ & Tạo nội dung tin nhắn trực quan
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("customerName");
const phoneInput = document.getElementById("customerPhone");
const materialSelect = document.getElementById("material");
const quantityInput = document.getElementById("quantity");
const messagePreview = document.getElementById("messagePreview");
const formNote = document.getElementById("formNote");

function generateMessageText() {
  const name = nameInput?.value.trim() || "...";
  const phone = phoneInput?.value.trim() || "...";
  const material = materialSelect?.value.trim() || "...";
  const quantity = quantityInput?.value.trim() || "...";

  return [
    "Xin chào Phế Liệu Thuần Tuất, tôi muốn hỏi về dịch vụ thu mua phế liệu.",
    `Tên: ${name}`,
    `Số điện thoại: ${phone}`,
    `Loại phế liệu: ${material}`,
    `Số lượng / địa điểm: ${quantity}`
  ].join("\n");
}

function updateMessagePreview() {
  if (messagePreview) {
    messagePreview.value = generateMessageText();
  }
}

[nameInput, phoneInput, materialSelect, quantityInput].forEach((input) => {
  input?.addEventListener("input", updateMessagePreview);
  input?.addEventListener("change", updateMessagePreview);
});

// Xử lý gửi biểu mẫu báo giá
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const message = generateMessageText();
  updateMessagePreview();

  // Tự động sao chép vào clipboard nếu trình duyệt hỗ trợ
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(message).catch(() => {});
  }

  if (isConfigured(STORE.zaloUrl)) {
    // Mở đúng cuộc trò chuyện Zalo của cửa hàng
    window.open(STORE.zaloUrl, "_blank", "noopener,noreferrer");

    if (formNote) {
      formNote.style.color = "#FFB91F";
      formNote.textContent =
        "Đã chuẩn bị nội dung và mở Zalo cửa hàng. Vui lòng dán (Paste) nội dung vừa tạo vào cuộc trò chuyện để gửi cho Phế Liệu Thuần Tuất.";
    }
  } else {
    if (formNote) {
      formNote.style.color = "#FF6B6B";
      formNote.textContent =
        "Thông tin đã được chuẩn bị nhưng chưa thể mở Zalo vì cửa hàng chưa cấu hình đường dẫn. Bạn có thể sao chép nội dung bên dưới.";
    }
    showNotice(
      "Chưa cấu hình liên kết Zalo",
      "Thông tin đã được soạn sẵn trong khung bên dưới. Hãy cập nhật đường dẫn Zalo của cửa hàng trong file <code>script.js</code> để mở Zalo tự động."
    );
    if (messagePreview) {
      messagePreview.focus();
      messagePreview.select();
    }
  }
});

// Khi nhấn "Hỏi giá ngay" tại từng loại phế liệu: tự động chọn dropdown và cuộn tới form
document.querySelectorAll("[data-material]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const materialValue = link.getAttribute("data-material");
    if (!materialSelect || !materialValue) return;

    // Tìm option phù hợp
    const options = Array.from(materialSelect.options);
    const match = options.find((opt) =>
      opt.value.toLowerCase().includes(materialValue.toLowerCase()) ||
      opt.text.toLowerCase().includes(materialValue.toLowerCase())
    );

    if (match) {
      materialSelect.value = match.value;
    } else {
      materialSelect.value = materialValue;
    }

    updateMessagePreview();

    // Cuộn tới biểu mẫu và focus vào ô nhập số lượng hoặc tên
    const formSection = document.getElementById("lien-he");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        if (!nameInput.value) {
          nameInput.focus();
        } else {
          quantityInput.focus();
        }
      }, 400);
    }
  });
});

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Đánh dấu mục điều hướng active khi cuộn trang
const sections = document.querySelectorAll("main section[id], div.content-block[id]");
const navItems = document.querySelectorAll(".nav-links .nav-item");

window.addEventListener("scroll", () => {
  let currentId = "";
  const scrollPos = window.scrollY + 120;

  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      currentId = sec.getAttribute("id");
    }
  });

  if (currentId) {
    navItems.forEach((item) => {
      const href = item.getAttribute("href") || "";
      if (href === `#${currentId}`) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
  }
});

// Hiển thị năm hiện tại ở footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Khởi chạy cấu hình
setupContactLinks();
updateMessagePreview();
