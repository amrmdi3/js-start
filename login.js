document.addEventListener("DOMContentLoaded", async () => {
  const form = document.querySelector(".login-form");
  const notification = document.getElementById("notification");

  try {
    // گرفتن لیست کاربران
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    // چاپ کل لیست در کنسول برای تست
    console.log("📦 لیست کامل کاربران:", users);

    // ذخیره در window برای استفاده بعدی
    window.userList = users;
  } catch (error) {
    console.error("خطا در دریافت لیست کاربران:", error);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();

    // پیدا کردن کاربر با نام و ایمیل (Case-insensitive)
    const userFound = window.userList.find(
      (user) =>
        user.username.toLowerCase() === username.toLowerCase() &&
        user.email.toLowerCase() === email.toLowerCase()
    );

    if (userFound) {
      showNotification(`✅ ورود موفق! خوش آمدی ${userFound.name}`, "success");
      console.log("کاربر وارد شد:", userFound);
    } else {
      showNotification("❌ نام یا ایمیل اشتباه است!", "error");
    }
  });

  function showNotification(message, type) {
    notification.textContent = message;
    notification.className = `notification show ${type}`;
    setTimeout(() => {
      notification.className = "notification";
    }, 3000);
  }
});
