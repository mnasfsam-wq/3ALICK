// 1. قاعدة بيانات الكوبونات (التي طلباتها مني بالترتيب)
const couponsDB = {
    "MOSSLIM-10K": 10000,
    "LIKES-FREE-2025": 5000,
    "ADMIN-SPECIAL-99": 2500,
    "GIFT-LEVEL-PRO": 1000,
    "START-UP-100": 100
};

// 2. فحص الكوبون أثناء الكتابة
const couponInput = document.getElementById('coupon');
const feedback = document.getElementById('couponFeedback');

couponInput.addEventListener('input', function() {
    const code = this.value.trim().toUpperCase(); // تحويل للأحرف الكبيرة تلقائياً
    
    if (code.length < 3) {
        feedback.classList.add('hidden');
        return;
    }

    feedback.classList.remove('hidden');
    if (couponsDB[code]) {
        this.style.borderColor = "#22c55e";
        feedback.innerHTML = `✅ كوبون صالح: سيتم إضافة ${couponsDB[code].toLocaleString()} لايك!`;
        feedback.className = "mt-2 text-xs font-medium text-green-400";
    } else {
        this.style.borderColor = "#ef4444";
        feedback.innerHTML = "❌ كود غير صحيح أو منتهي";
        feedback.className = "mt-2 text-xs font-medium text-red-400";
    }
});

// 3. معالجة إرسال الفورم
document.getElementById('likesForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('id').value;
    const code = document.getElementById('coupon').value.trim().toUpperCase();
    const resultArea = document.getElementById('resultArea');
    const statusHeader = document.getElementById('statusHeader');
    const responseText = document.getElementById('responseText');

    if (!couponsDB[code]) {
        Swal.fire('خطأ!', 'يرجى إدخال كوبون صالح أولاً', 'error');
        return;
    }

    // إظهار منطقة النتائج وبدء المحاكاة
    resultArea.classList.remove('hidden');
    statusHeader.innerHTML = "⏳ جاري فحص بيانات الحساب...";
    responseText.textContent = `Connecting to Free Fire Servers for ID: ${id}...`;

    // استخدام SweetAlert للإرسال
    Swal.fire({
        title: 'جاري الإرسال...',
        html: `يتم الآن ضخ <b>${couponsDB[code]}</b> لايك للحساب ${id}`,
        timer: 4000,
        timerProgressBar: true,
        background: '#1e293b',
        color: '#fff',
        didOpen: () => { Swal.showLoading() }
    }).then(() => {
        statusHeader.innerHTML = "✅ اكتملت العملية بنجاح";
        statusHeader.className = "text-green-400 font-bold flex items-center gap-2";
        responseText.textContent = `SUCCESS: ${couponsDB[code]} likes have been sent to account ${id}. \nServer: Middle East \nStatus: 200 OK`;
        
        Swal.fire({
            title: 'مبروك!',
            text: 'تم إرسال اللايكات بنجاح، ستظهر في حسابك قريباً',
            icon: 'success',
            background: '#1e293b',
            color: '#fff'
        });
    });
});
