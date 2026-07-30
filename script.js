// Password sesuai tanggal jadian
const PASSWORD = "06042026";

// Fungsi cek password
function checkPassword() {
  const input = document.getElementById("password").value.trim();

  if (input === PASSWORD) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("mainBox").classList.remove("hidden");
  } else {
    alert("Password salah 🥺");
  }
}

// Fungsi cek quiz
function checkQuiz() {

  // Mengambil jawaban yang dipilih
  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');
  const q3 = document.querySelector('input[name="q3"]:checked');

  // Pastikan semua pertanyaan dijawab
  if (!q1 || !q2 || !q3) {
    alert("Jawab semua pertanyaan dulu ya 🌷");
    return;
  }

  // Semua jawaban harus benar
  if (
    q1.value === "true" &&
    q2.value === "true" &&
    q3.value === "true"
  ) {
    alert("🥺❤️ Selamat Sayang Semua Jawaban Benar. Love you🤍");
  } else {
    alert("Yah ada yang salah 😆 Coba lagi ya sayang 🌷");
  }
}