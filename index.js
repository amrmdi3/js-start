// گرفتن فرم با id
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("signupForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // جلوگیری از رفرش شدن صفحه

    // گرفتن مقادیر ورودی‌ها
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // چاپ در کنسول
    console.log("نام:", name);
    console.log("ایمیل:", email);
    console.log("رمز عبور:", password);

    // برای تست می‌تونی یک پیام هم نشون بدی
    alert("اطلاعات در کنسول چاپ شد!");
  });
});
