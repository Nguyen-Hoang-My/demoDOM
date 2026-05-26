// ========================================
// DỮ LIỆU MẪU — khai báo sẵn như productList
// ========================================
const defaultStudents = [
    { id: 1, name: "Nguyễn Văn An",  major: "Công nghệ thông tin", gpa: 3.8 },
    { id: 2, name: "Trần Thị Bích",  major: "Trí tuệ nhân tạo",   gpa: 3.2 },
    { id: 3, name: "Lê Hoàng Minh",  major: "Khoa học máy tính",  gpa: 3.6 },
    { id: 4, name: "Phạm Thị Lan",   major: "Hệ thống thông tin", gpa: 2.9 },
    { id: 5, name: "Võ Quốc Hùng",   major: "An toàn thông tin",  gpa: 3.5 },
];

// Mảng lưu toàn bộ sinh viên (sẽ được fill bởi loadStudents)
const studentList = [];

let nextId = 1;
let currentFilter = "all";


// ========================================
// SLIDE 4 — Selecting Elements
// querySelector / getElementById / querySelectorAll
// ========================================
const inputName   = document.querySelector("#input-name");
const inputMajor  = document.querySelector("#input-major");
const inputGpa    = document.querySelector("#input-gpa");
const btnAdd      = document.querySelector("#btn-add");
const errorMsg    = document.querySelector("#error-msg");
const listWrapper = document.getElementById("student-list");
const emptyMsg    = document.getElementById("empty-msg");
const filterBtns  = document.querySelectorAll(".filter-btn");


// ========================================
// LOAD HÀNG LOẠT — giống loadProduct() bên lib8.js
// Dùng for để gọi addStudentCard() từng người
// ========================================
function loadStudents(students) {
    for (let i = 0; i < students.length; i++) {
        studentList.push(students[i]);

        // Cập nhật nextId để tránh trùng khi add thêm sau
        if (students[i].id >= nextId) {
            nextId = students[i].id + 1;
        }
    }
    renderStudents(getFilteredList());
}


// ========================================
// RENDER — dùng for gọi addStudentCard()
// SLIDE 5: innerHTML clear danh sách cũ
// ========================================
function renderStudents(students) {

    // SLIDE 5: innerHTML — clear danh sách cũ
    listWrapper.innerHTML = "";

    if (students.length === 0) {
        emptyMsg.classList.add("show");
        return;
    }

    emptyMsg.classList.remove("show");

    // Dùng for gọi addStudentCard — giống loadProduct gọi addProduct_v2
    for (let i = 0; i < students.length; i++) {
        addStudentCard(students[i]);
    }
}


// ========================================
// TẠO 1 CARD — giống addProduct_v2() bên lib8.js
// SLIDE 10: createElement / createTextNode / appendChild
// SLIDE 5: setAttribute / innerHTML
// SLIDE 8: addEventListener
// SLIDE 9: parentNode
// ========================================
function addStudentCard(sv) {

    const isGood = sv.gpa >= 3.5;

    // SLIDE 10: createElement
    const card = document.createElement("div");
    card.setAttribute("class", "student-card " + (isGood ? "good" : "normal"));
    card.setAttribute("data-id", sv.id);

    // Tên sinh viên
    const nameEl = document.createElement("p");
    nameEl.setAttribute("class", "student-name");
    // SLIDE 10: createTextNode
    nameEl.appendChild(document.createTextNode(sv.name));

    // Chuyên ngành
    const majorEl = document.createElement("p");
    majorEl.setAttribute("class", "student-major");
    majorEl.appendChild(document.createTextNode("📚 " + sv.major));

    // GPA
    const gpaEl = document.createElement("p");
    gpaEl.setAttribute("class", "student-gpa " + (isGood ? "gpa-good" : "gpa-normal"));
    gpaEl.appendChild(document.createTextNode("GPA: " + sv.gpa.toFixed(1)));

    // Badge xếp loại
    const badge = document.createElement("span");
    badge.setAttribute("class", "badge " + (isGood ? "badge-good" : "badge-normal"));
    badge.appendChild(document.createTextNode(isGood ? "🏆 Giỏi" : "📘 Khá / TB"));

    // Nút xóa
    const btnDel = document.createElement("button");
    btnDel.setAttribute("class", "btn-delete");
    // SLIDE 5: innerHTML
    btnDel.innerHTML = "✕";

    // SLIDE 8: addEventListener
    btnDel.addEventListener("click", function () {
        // SLIDE 9: parentNode — leo lên lấy card cha
        const parentCard = btnDel.parentNode;
        const cardId = parseInt(parentCard.getAttribute("data-id"));
        deleteStudent(cardId);
    });

    // SLIDE 10: appendChild — lắp ráp card
    card.appendChild(nameEl);
    card.appendChild(majorEl);
    card.appendChild(gpaEl);
    card.appendChild(badge);
    card.appendChild(btnDel);

    // Gắn card vào danh sách — giống appendChild vào product-list
    listWrapper.appendChild(card);
}


// ========================================
// LỌC DANH SÁCH
// ========================================
function getFilteredList() {
    if (currentFilter === "good")   return studentList.filter(sv => sv.gpa >= 3.5);
    if (currentFilter === "normal") return studentList.filter(sv => sv.gpa < 3.5);
    return studentList;
}


// ========================================
// THÊM 1 SINH VIÊN từ form
// SLIDE 5: innerText — hiện lỗi
// SLIDE 6: style.property — highlight viền đỏ
// ========================================
function addStudent() {

    const name  = inputName.value.trim();
    const major = inputMajor.value.trim();
    const gpa   = parseFloat(inputGpa.value);

    // Validate
    if (!name || !major || isNaN(gpa) || gpa < 0 || gpa > 4) {
        // SLIDE 5: innerText
        errorMsg.innerText = "⚠️ Vui lòng nhập đầy đủ và GPA hợp lệ (0 – 4.0)!";
        // SLIDE 6: style.property
        if (!name)                             inputName.style.borderColor  = "#e53935";
        if (!major)                            inputMajor.style.borderColor = "#e53935";
        if (isNaN(gpa) || gpa < 0 || gpa > 4) inputGpa.style.borderColor   = "#e53935";
        return;
    }

    // Reset style
    errorMsg.innerText           = "";
    inputName.style.borderColor  = "#ddd";
    inputMajor.style.borderColor = "#ddd";
    inputGpa.style.borderColor   = "#ddd";

    // Thêm vào mảng rồi render lại
    studentList.push({ id: nextId++, name, major, gpa });

    // Clear input
    inputName.value  = "";
    inputMajor.value = "";
    inputGpa.value   = "";

    renderStudents(getFilteredList());
}


// ========================================
// XÓA SINH VIÊN
// SLIDE 10: splice xóa khỏi mảng → render lại
// ========================================
function deleteStudent(id) {
    const index = studentList.findIndex(sv => sv.id === id);
    if (index === -1) return;
    studentList.splice(index, 1);
    renderStudents(getFilteredList());
}


// ========================================
// SLIDE 7 + 8 — Events & addEventListener
// ========================================

// Nút thêm
btnAdd.addEventListener("click", addStudent);

// Nhấn Enter trong ô input
inputName.addEventListener("keydown",  function (e) { if (e.key === "Enter") addStudent(); });
inputMajor.addEventListener("keydown", function (e) { if (e.key === "Enter") addStudent(); });
inputGpa.addEventListener("keydown",   function (e) { if (e.key === "Enter") addStudent(); });

// Filter tabs — classList.add / remove "active"
filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        currentFilter = btn.getAttribute("data-filter");
        renderStudents(getFilteredList());
    });
});


// ========================================
// KHỞI ĐỘNG — gọi loadStudents như loadProduct(productList)
// ========================================
loadStudents(defaultStudents);
