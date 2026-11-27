const STORE = {
  // 1) SỐ ĐIỆN THOẠI CỬA HÀNG
  phone: "0356150182",

  // 2) ĐƯỜNG DẪN ZALO LIÊN HỆ CỦA CỬA HÀNG
  zaloUrl: "https://zalo.me/0356150182",

  // 3) ĐƯỜNG DẪN GOOGLE MAPS CHÍNH THỨC (THEO YÊU CẦU)
  mapUrl: "https://maps.app.goo.gl/WYiojhVx3SYwrc7X6?g_st=ic"
};

const phonePattern = /^(?:0|\+84)(?:[35789][0-9]{8}|2[0-9]{9})$/;
const phoneError = "Nhập số di động hoặc số bàn Việt Nam, bắt đầu bằng 0 hoặc +84, không có khoảng trắng.";
const contactConfig = {
  phone: { value: STORE.phone, label: "Gọi điện" },
  zalo: { value: STORE.zaloUrl, label: "Zalo" },
  map: { value: STORE.mapUrl, label: "Google Maps" }
};

function isConfigured(channel) {
  const value = contactConfig[channel].value;
  if (typeof value !== "string" || !value.trim()) return false;

  const trimmed = value.trim();
  if (/thay_bang|so_dien_thoai|xxxxxxxx|link_zalo|example|your_phone/i.test(trimmed)) return false;
  if (channel === "phone") return phonePattern.test(trimmed);

  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

const noticeDialog = document.getElementById("noticeDialog");
const dialogDesc = document.getElementById("dialogDesc");

function showNotice(message) {
  dialogDesc.textContent = message;
  if (typeof noticeDialog.showModal === "function") {
    if (!noticeDialog.open) noticeDialog.showModal();
  } else {
    window.alert(message);
  }
}

document.getElementById("closeDialog").addEventListener("click", () => noticeDialog.close());

function setupContactLinks() {
  document.querySelectorAll("[data-contact]").forEach((link) => {
    const channel = link.dataset.contact;
    if (!isConfigured(channel)) {
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.href = "#lien-he";
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showNotice(`Kênh ${contactConfig[channel].label} chưa sẵn sàng. Vui lòng thử kênh liên hệ khác.`);
      });
      return;
    }

    const value = contactConfig[channel].value.trim();
    link.href = channel === "phone" ? `tel:${value}` : value;
    if (channel === "phone" && link.hasAttribute("data-phone-label")) {
      link.textContent = value;
    }
    if (channel !== "phone") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
}

const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("customerName");
const phoneInput = document.getElementById("customerPhone");
const materialSelect = document.getElementById("material");
const quantityInput = document.getElementById("quantity");
const messagePreview = document.getElementById("messagePreview");
const formStatus = document.getElementById("formStatus");
const openZalo = document.getElementById("openZalo");
const copyMessage = document.getElementById("copyMessage");
const manualZalo = document.getElementById("manualZalo");

function generateMessageText() {
  return [
    "Xin chào Phế Liệu Thuần Tuất, tôi muốn hỏi giá thu mua phế liệu.",
    `Họ và tên: ${nameInput.value.trim() || "..."}`,
    `Số điện thoại: ${phoneInput.value.trim() || "..."}`,
    `Loại phế liệu: ${materialSelect.value || "..."}`,
    `Số lượng và địa điểm: ${quantityInput.value.trim() || "..."}`
  ].join("\n");
}

function updateMessagePreview() {
  messagePreview.value = generateMessageText();
}

function updateFieldValidity() {
  const blankName = nameInput.value && !nameInput.value.trim();
  nameInput.setCustomValidity(blankName ? "Vui lòng nhập họ và tên." : "");

  const invalidPhone = phoneInput.value && !phonePattern.test(phoneInput.value);
  phoneInput.setCustomValidity(invalidPhone ? phoneError : "");
}

contactForm.addEventListener("input", () => {
  updateFieldValidity();
  updateMessagePreview();
  formStatus.textContent = "";
});

document.querySelectorAll("[data-material]").forEach((link) => {
  link.addEventListener("click", () => {
    materialSelect.value = link.dataset.material;
    updateMessagePreview();
    formStatus.textContent = "";
    const nextField = nameInput.value.trim()
      ? (phonePattern.test(phoneInput.value) ? quantityInput : phoneInput)
      : nameInput;
    window.requestAnimationFrame(() => nextField.focus({ preventScroll: true }));
  });
});

async function copyToClipboard(message) {
  try {
    await navigator.clipboard.writeText(message);
    return true;
  } catch {
    return false;
  }
}

function openZaloWindow() {
  let popup;
  try {
    // Kiểm tra được tab bị chặn, rồi ngắt opener trước khi chuyển sang Zalo.
    popup = window.open("about:blank", "_blank");
    if (!popup || popup.closed) return false;
    popup.opener = null;
    popup.location.replace(contactConfig.zalo.value.trim());
    return true;
  } catch {
    popup?.close();
    return false;
  }
}

async function handleMessageAction(shouldOpenZalo) {
  updateFieldValidity();
  if (!contactForm.reportValidity()) return;

  updateMessagePreview();
  openZalo.disabled = true;
  copyMessage.disabled = true;
  formStatus.textContent = "Đang sao chép nội dung…";

  // Khởi động cả hai thao tác trước khi chờ Clipboard API để giữ quyền từ lần bấm.
  const copyResult = copyToClipboard(messagePreview.value);
  const zaloConfigured = isConfigured("zalo");
  const opened = shouldOpenZalo && zaloConfigured && openZaloWindow();
  if (shouldOpenZalo) manualZalo.hidden = !zaloConfigured || opened;

  const copied = await copyResult;
  const copyStatus = copied
    ? "Đã sao chép nội dung."
    : "Không thể sao chép tự động. Hãy chọn và sao chép nội dung trong ô tin nhắn.";

  let zaloStatus = "";
  if (shouldOpenZalo) {
    if (opened) zaloStatus = " Đã mở tab Zalo. Hãy dán nội dung vào cuộc trò chuyện và gửi.";
    else if (zaloConfigured) zaloStatus = " Không thể mở tab Zalo. Hãy chọn “Mở Zalo thủ công”.";
    else zaloStatus = " Liên kết Zalo chưa được cấu hình. Bạn có thể gọi cửa hàng.";
  }

  formStatus.textContent = copyStatus + zaloStatus;
  openZalo.disabled = false;
  copyMessage.disabled = false;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  void handleMessageAction(true);
});

copyMessage.addEventListener("click", () => void handleMessageAction(false));

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = Array.from(navLinks.querySelectorAll("a"));
const sections = navItems.map((link) => document.getElementById(link.hash.slice(1)));
const header = document.querySelector(".site-header");
const contactSection = document.getElementById("lien-he");

function setMenu(open) {
  navLinks.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "Đóng menu" : "Menu";
}

menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("is-open")));
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

function updateScrollState() {
  const threshold = header.getBoundingClientRect().bottom + 36;
  const positions = sections.map((section) => section.getBoundingClientRect());
  let current = 0;
  let closestTop = -Infinity;
  positions.forEach((position, index) => {
    if (position.top <= threshold && position.top >= closestTop) {
      current = index;
      closestTop = position.top;
    }
  });

  const contactPosition = positions[sections.indexOf(contactSection)];
  if (contactPosition.top < window.innerHeight && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections.length - 1;
  }

  navItems.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  document.body.classList.toggle("contact-in-view", contactPosition.top < window.innerHeight && contactPosition.bottom > threshold);
}

let scrollTimer;
function scheduleScrollUpdate() {
  if (scrollTimer !== undefined) return;
  scrollTimer = window.setTimeout(() => {
    scrollTimer = undefined;
    updateScrollState();
  }, 80);
}

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);

setupContactLinks();
updateFieldValidity();
updateMessagePreview();
document.body.classList.add("has-js");
document.documentElement.classList.add("has-js");
menuToggle.hidden = false;
document.getElementById("contactFields").disabled = false;
updateScrollState();
