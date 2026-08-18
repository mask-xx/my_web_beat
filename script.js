// ===== 打字机效果：让名字一个字一个字出现 =====
const names = ["张三", "李四", "我的名字"];
let nameIndex = 0;
let charIndex = 0;
const typedEl = document.getElementById("typed-name");

function typeName() {
  const current = names[nameIndex];
  charIndex++;
  typedEl.textContent = current.slice(0, charIndex);

  if (charIndex < current.length) {
    setTimeout(typeName, 180);
  } else {
    setTimeout(eraseName, 1500);
  }
}

function eraseName() {
  charIndex--;
  typedEl.textContent = names[nameIndex].slice(0, charIndex);

  if (charIndex > 0) {
    setTimeout(eraseName, 80);
  } else {
    nameIndex = (nameIndex + 1) % names.length;
    setTimeout(typeName, 400);
  }
}

typeName();

// ===== 打招呼按钮 =====
const helloBtn = document.getElementById("hello-btn");
const helloMsg = document.getElementById("hello-msg");
let clickCount = 0;

helloBtn.addEventListener("click", () => {
  clickCount++;
  const messages = [
    "你好呀！很高兴认识你 😊",
    "又被点了一次，感谢你的热情！",
    "第 " + clickCount + " 次了，咱们已经算老朋友啦！",
  ];
  const text = clickCount <= messages.length ? messages[clickCount - 1] : "第 " + clickCount + " 次打招呼，停不下来啦 🎉";
  helloMsg.textContent = text;
});

// ===== 导航栏滚动时加深阴影 =====
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.style.boxShadow = "0 4px 16px rgba(0, 0, 0, 0.12)";
  } else {
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.06)";
  }
});

// ===== 页脚年份 =====
document.getElementById("year").textContent = new Date().getFullYear();
