const titles = {
  "add": "طلب إضافة تأمين صحي",
  "edit": "طلب تعديل بيانات التأمين الصحي",
  "cancel": "طلب إلغاء التأمين الصحي",
  "dependent-add": "طلب إضافة تابع للتأمين الصحي",
  "dependent-remove": "طلب حذف تابع من التأمين الصحي"
};

function initHealthPage(){
  const ref = document.getElementById("refNo");
  const date = document.getElementById("requestDate");
  const type = document.getElementById("requestType");
  const title = document.getElementById("letterTitle");

  if(!ref) return;

  const today = new Date();
  ref.value = "BHM-HLT-" + today.getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
  date.valueAsDate = today;

  type.addEventListener("change", () => {
    title.textContent = titles[type.value];
  });

  document.getElementById("healthForm").addEventListener("submit", e => {
    e.preventDefault();
    alert("تم إرسال الطلب إلى مسار الاعتماد الإلكتروني بنجاح.");
  });
}

function saveDraft(){
  alert("تم حفظ الطلب كمسودة داخل النظام.");
}

initHealthPage();
