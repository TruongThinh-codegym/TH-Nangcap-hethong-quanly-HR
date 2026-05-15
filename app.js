// Khởi tạo mảng lưu trữ nhân viên ban đầu
let employees = [];

// Các phần tử DOM cần thiết
const employeeForm = document.getElementById('employeeForm');
const empNameInput = document.getElementById('empName');
const empSalaryInput = document.getElementById('empSalary');
const employeeList = document.getElementById('employeeList');
const searchInput = document.getElementById('searchInput');
const totalSalaryDisplay = document.getElementById('totalSalary');

// --- CHỨC NĂNG 2: RENDER DỮ LIỆU ---
// Hàm hiển thị danh sách ra màn hình (Nhận vào 1 mảng để tái sử dụng cho Tìm kiếm)
function renderEmployees(data = employees) {
    // Nếu mảng trống, hiển thị thông báo mặc định
    if (data.length === 0) {
        employeeList.innerHTML = `<li class="employee-item" style="color: gray; font-style: italic;">Không tìm thấy nhân sự nào...</li>`;
        updateTotalSalary(0);
        return;
    }

    // Dùng .map() để tạo danh sách các thẻ <li>
    const htmlStrings = data.map((emp, index) => `
        <li class="employee-item">
            <span>
                <strong>${emp.name}</strong> - 
                ${emp.salary.toLocaleString()} VNĐ
            </span>
            <button class="delete-btn" onclick="deleteEmployee(${index})">Xóa</button>
        </li>
    `);

    // Gán vào DOM
    employeeList.innerHTML = htmlStrings.join('');
    
    // Luôn tính lại tổng lương dựa trên mảng đang hiển thị
    const currentTotal = data.reduce((sum, emp) => sum + emp.salary, 0);
    updateTotalSalary(currentTotal);
}

// --- CHỨC NĂNG 4: TÍNH TỔNG LƯƠNG ---
function updateTotalSalary(amount) {
    totalSalaryDisplay.innerText = amount.toLocaleString();
}

// --- CHỨC NĂNG 1: THÊM NHÂN VIÊN ---
employeeForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Chặn reload trang

    const name = empNameInput.value.trim();
    const salary = Number(empSalaryInput.value);

    if (name && salary >= 0) {
        // .push() thêm nhân viên mới vào mảng
        employees.push({ name, salary });
        
        // Reset form và render lại
        employeeForm.reset();
        renderEmployees();
    }
});

// --- CHỨC NĂNG 3: TÌM KIẾM NHANH ---
searchInput.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();
    
    // Dùng .filter() để tìm kiếm theo tên
    const filteredEmployees = employees.filter(emp => 
        emp.name.toLowerCase().includes(keyword)
    );
    
    // Render mảng đã lọc
    renderEmployees(filteredEmployees);
});

// --- CHỨC NĂNG PHỤ: XÓA NHÂN VIÊN ---
window.deleteEmployee = (index) => {
    employees.splice(index, 1);
    renderEmployees();
};