function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if(user === "" || pass === "") {
        alert("يرجى إدخال اسم المستخدم وكلمة المرور!");
    } else {
        alert("تم تسجيل الدخول بنجاح 🎉 (نسخة تجريبية)");
    }
}