// ===== LOGIN PANEL =====
const CORRECT_USERNAME = "admin";
const CORRECT_PASSWORD = "sensorika2024";

function handleLogin() {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const errorEl = document.getElementById("loginError");

    if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
        errorEl.classList.remove("show");
        const overlay = document.getElementById("loginOverlay");
        overlay.classList.add("hidden");
        setTimeout(() => overlay.remove(), 500);
    } else {
        errorEl.classList.remove("show");
        void errorEl.offsetWidth; // restart animation
        errorEl.classList.add("show");
    }
}

function togglePassword() {
    const pw = document.getElementById("loginPassword");
    pw.type = pw.type === "password" ? "text" : "password";
}

// Allow pressing Enter to login
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("loginPassword").addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleLogin();
    });
    document.getElementById("loginUsername").addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleLogin();
    });
});

// Sensorika Academy original sayt dizayniga mos tarzda ishlangan JS dom yordamida ro'yxatni chizish

let currentCategory = 'Front-End dasturlash';

document.addEventListener("DOMContentLoaded", () => {
    renderStudents(currentCategory);
});

function renderStudents(category) {
    const gridContainer = document.getElementById("students-grid");
    if (!gridContainer || typeof studentsData === "undefined") return;

    const filteredStudents = studentsData.filter(s => s.category === category);
    
    let cardsHTML = "";
    filteredStudents.forEach(student => {
        cardsHTML += `
            <div class="student-card">
                <div class="student-img-wrapper">
                    <img src="${student.image}" alt="${student.name}" class="student-img" />
                </div>
                <div class="student-info">
                    <div class="student-category">${student.category}</div>
                    <h3 class="student-name">${student.name}</h3>
                    <p class="student-group">${student.group}</p>
                    <a href="#" class="student-link" onclick="openStudentModal(${student.id}); return false;">
                        O'quvchi haqida <span>&rarr;</span>
                    </a>
                </div>
            </div>
        `;
    });

    gridContainer.innerHTML = cardsHTML || "<p style='grid-column: 1/-1; text-align: center; color: #64748b; padding: 40px;'>Bu yo'nalishda bitiruvchilar hozircha yo'q.</p>";
}

function switchCategory(category, el) {
    currentCategory = category;
    
    // Update tabs UI
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    el.classList.add('active');
    
    // Update Header and Breadcrumbs
    document.getElementById('pageTitle').textContent = category;
    document.getElementById('breadcrumbCategory').textContent = category;
    
    renderStudents(category);
}

// ===== ADMIN SEARCH =====
function openAdminSearch() {
    const overlay = document.getElementById('adminSearchOverlay');
    overlay.classList.add('active');
    document.getElementById('adminSearchInput').focus();
    document.body.style.overflow = 'hidden';
}

function closeAdminSearch() {
    document.getElementById('adminSearchOverlay').classList.remove('active');
    document.getElementById('adminSearchInput').value = '';
    document.getElementById('adminSearchResults').innerHTML = '';
    document.body.style.overflow = '';
}

function handleAdminSearch(query) {
    const resultsContainer = document.getElementById('adminSearchResults');
    if (!query.trim()) {
        resultsContainer.innerHTML = '';
        return;
    }

    const matches = studentsData.filter(s => 
        s.name.toLowerCase().includes(query.toLowerCase())
    );

    let resultsHTML = "";
    matches.forEach(student => {
        resultsHTML += `
            <div class="search-result-item" onclick="selectSearchResult(${student.id})">
                <img src="${student.image}" class="search-result-img" alt="">
                <div class="search-result-info">
                    <h4>${student.name}</h4>
                    <p>${student.category} | ${student.group}</p>
                </div>
            </div>
        `;
    });

    resultsContainer.innerHTML = resultsHTML || "<p style='padding: 10px; font-size: 13px; color: #64748b;'>Hech kim topilmadi.</p>";
}

function selectSearchResult(id) {
    closeAdminSearch();
    openStudentModal(id);
}

// ===== STUDENT DETAIL MODAL =====
function openStudentModal(id) {
    const student = studentsData.find(s => s.id === id);
    if (!student) return;

    document.getElementById("modalName").textContent = student.name;
    document.getElementById("modalGroup").textContent = student.group;

    // Photos
    const photosEl = document.getElementById("modalPhotos");
    if (student.photos && student.photos.length > 0) {
        photosEl.innerHTML = student.photos.map(p =>
            `<img src="${p}" alt="${student.name}">`
        ).join("");
    } else {
        photosEl.innerHTML = `<img src="${student.image}" alt="${student.name}">`;
    }

    // Certificate
    const certEl = document.getElementById("modalCertificate");
    if (student.certificate) {
        certEl.innerHTML = `<img src="${student.certificate}" alt="Sertifikat" class="cert-img">`;
        certEl.style.display = "block";
    } else {
        certEl.innerHTML = "";
        certEl.style.display = "none";
    }

    const modal = document.getElementById("studentModal");
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeStudentModal() {
    document.getElementById("studentModal").classList.remove("active");
    document.body.style.overflow = "";
}

// Close on backdrop click
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("studentModal").addEventListener("click", function(e) {
        if (e.target === this) closeStudentModal();
    });
    document.getElementById("adminSearchOverlay").addEventListener("click", function(e) {
        if (e.target === this) closeAdminSearch();
    });
    // Close on Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeStudentModal();
            closeAdminSearch();
        }
    });
});
