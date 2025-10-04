// Function to update the welcome message based on the time of day
function updateWelcomeMessage() {
    const hours = new Date().getHours();
    let greeting;

    // تحديد رسالة الترحيب
    if (hours < 12) {
        greeting = "Good Morning!"; // صباح الخير
    } else if (hours < 18) {
        greeting = "Good Afternoon!"; // مساء الخير
    } else {
        greeting = "Good Evening!"; // مساء الخير متأخر
    }

    // إيجاد العنصر وتحديث محتواه
    const welcomeElement = document.getElementById('welcome-message');
    if (welcomeElement) {
        welcomeElement.textContent = greeting + " Welcome to E1 Academy!";
    }
}

// تشغيل الدالة عند تحميل الصفحة
updateWelcomeMessage();

// رسالة اختيارية للتأكد من عمل ملف JavaScript
console.log("E1 Academy page scripts loaded successfully!");