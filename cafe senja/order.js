// Ambil semua input jumlah menu
const menuInputs = document.querySelectorAll(".menu-item input");
const totalHargaEl = document.getElementById("totalHarga");
const orderForm = document.getElementById("orderForm");

function hitungTotal() {
  let total = 0;
  menuInputs.forEach((input) => {
    const qty = parseInt(input.value) || 0;
    const price = parseInt(input.dataset.price);
    total += qty * price;
  });
  totalHargaEl.textContent = "Rp" + total.toLocaleString("id-ID");
}

menuInputs.forEach((input) => {
  input.addEventListener("input", hitungTotal);
});

orderForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const meja = document.getElementById("meja").value;
  alert(`Terima kasih, ${nama}! Pesanan Anda akan diantar ke meja ${meja}.`);
  orderForm.reset();
  hitungTotal();
});

hitungTotal();
