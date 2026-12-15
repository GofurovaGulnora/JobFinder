
const jobs = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "IT Solutions",
        category: "IT",
        city: "Toshkent",
        salary: "8 - 12 mln so'm",
        type: "To'liq ish kuni",
        experience: "1-2 yil",
        description: "HTML, CSS va JavaScript bilimiga ega frontend dasturchi kerak."
    },
    {
        id: 2,
        title: "Logistika menejeri",
        company: "Global Logistics",
        category: "Logistika",
        city: "Andijon",
        salary: "5 - 8 mln so'm",
        type: "To'liq ish kuni",
        experience: "Tajribali",
        description: "Yuk tashish va logistika jarayonlarini boshqarish."
    },
    {
        id: 3,
        title: "SMM Manager",
        company: "Media Group",
        category: "Marketing",
        city: "Toshkent",
        salary: "4 - 7 mln so'm",
        type: "Masofaviy",
        experience: "1 yil",
        description: "Instagram va Telegram sahifalarini yuritish."
    },
    {
        id: 4,
        title: "Grafik dizayner",
        company: "Creative Studio",
        category: "Dizayn",
        city: "Farg'ona",
        salary: "5 - 9 mln so'm",
        type: "To'liq ish kuni",
        experience: "6 oy",
        description: "Banner, reklama va dizayn materiallarini tayyorlash."
    },
    {
        id: 5,
        title: "Ingliz tili o'qituvchisi",
        company: "Education Center",
        category: "Ta'lim",
        city: "Namangan",
        salary: "4 - 6 mln so'm",
        type: "Yarim stavka",
        experience: "1 yil",
        description: "O'quvchilarga ingliz tilidan dars berish."
    },
    {
        id: 6,
        title: "Backend Developer",
        company: "Digital Tech",
        category: "IT",
        city: "Samarqand",
        salary: "9 - 14 mln so'm",
        type: "Masofaviy",
        experience: "2 yil",
        description: "Server va ma'lumotlar bazasi bilan ishlash."
    }
];

let savedJobs = [];

const jobList = document.getElementById("jobList");

function renderJobs(data) {
    jobList.innerHTML = "";

    document.getElementById("jobCount").textContent = data.length;

    if (data.length === 0) {
        jobList.innerHTML =
            '<div class="empty">Afsuski, vakansiya topilmadi.</div>';
        return;
    }

    data.forEach(job => {
        const isSaved = savedJobs.includes(job.id);

        jobList.innerHTML += `
            <div class="job-card">
                <button class="save-btn" onclick="saveJob(${job.id})">
                    ${isSaved ? "♥" : "♡"}
                </button>

                <span class="tag">${job.category}</span>

                <h3>${job.title}</h3>

                <p class="company">${job.company}</p>

                <p class="salary">${job.salary}</p>

                <div class="job-info">
                    📍 ${job.city}<br>
                    💼 ${job.type}<br>
                    ⭐ Tajriba: ${job.experience}
                </div>

                <button class="details-btn"
                    onclick="showDetails(${job.id})">
                    Batafsil ko'rish
                </button>
            </div>
        `;
    });
}

function searchJobs() {
    const search = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const city = document.getElementById("cityFilter").value;

    const category = document.getElementById("categoryFilter").value;

    const filtered = jobs.filter(job => {
        return (
            (job.title.toLowerCase().includes(search) ||
             job.company.toLowerCase().includes(search)) &&
            (city === "" || job.city === city) &&
            (category === "" || job.category === category)
        );
    });

    renderJobs(filtered);
}

function saveJob(id) {
    if (savedJobs.includes(id)) {
        savedJobs = savedJobs.filter(item => item !== id);
    } else {
        savedJobs.push(id);
    }

    searchJobs();
}

function showDetails(id) {
    const job = jobs.find(item => item.id === id);

    document.getElementById("modalBody").innerHTML = `
        <h2>${job.title}</h2>
        <p><b>Kompaniya:</b> ${job.company}</p>
        <p><b>Soha:</b> ${job.category}</p>
        <p><b>Shahar:</b> ${job.city}</p>
        <p><b>Maosh:</b> ${job.salary}</p>
        <p><b>Ish turi:</b> ${job.type}</p>
        <p><b>Tajriba:</b> ${job.experience}</p>
        <br>
        <p>${job.description}</p>
        <br>
        <button class="details-btn" onclick="alert('Ariza yuborish uchun ish beruvchi bilan bog‘laning!')">
            Ishga ariza berish
        </button>
    `;

    document.getElementById("jobModal").style.display = "flex";
}

function showEmployer() {
    document.getElementById("modalBody").innerHTML = `
        <h2>Ish joyi qo'shish</h2>
        <p>Yangi vakansiya joylashtirish uchun administrator bilan bog'laning.</p>
        <p>JobFinder — ish beruvchilar uchun platforma.</p>
    `;

    document.getElementById("jobModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("jobModal").style.display = "none";
}

document.getElementById("searchInput")
    .addEventListener("input", searchJobs);

renderJobs(jobs);
