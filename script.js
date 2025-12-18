// script.js
// 这个文件只做两件事：
// 1. 让导航点击时平滑滚动到对应区域
// 2. 简单高亮当前点击的导航链接

// 等整个页面加载完成后再执行脚本
document.addEventListener("DOMContentLoaded", function () {
  // 选中所有导航链接
  const navLinks = document.querySelectorAll(".nav a");

  // 为每个导航链接绑定点击事件
  navLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      // 阻止默认的“瞬间跳转”行为
      event.preventDefault();

      // 获取要滚动到的目标区域 ID（比如 "#about"）
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        // 平滑滚动到目标区域
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      // 更新导航高亮状态
      navLinks.forEach((item) => item.classList.remove("is-active"));
      this.classList.add("is-active");
    });
  });

  // 处理 Hero 区域里的按钮（“走进我的宇宙”）
  const heroButton = document.querySelector("[data-scroll-to]");
  if (heroButton) {
    heroButton.addEventListener("click", function () {
      const targetId = this.getAttribute("data-scroll-to");
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }
});



