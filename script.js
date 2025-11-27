const form = document.getElementById("orderForm");
const tabelPesanan = document.querySelector("#tabelPesanan tbody");
const ringkasanDiv = document.getElementById("ringkasanPesanan");
const totalKeseluruhan = document.getElementById("totalKeseluruhan");

const infoNama = document.getElementById("infoNama");
const infoNoHp = document.getElementById("infoNoHp");
const infoAlamat = document.getElementById("infoAlamat");

let totalHargaSemua = 0;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const nohp = document.getElementById("nohp").value;
  const alamat = document.getElementById("alamat").value;
  const produkValue = document.getElementById("produk").value;
  const jumlah = parseInt(document.getElementById("jumlah").value);

  const [produk, hargaStr] = produkValue.split("|");
  const harga = parseInt(hargaStr);
  const total = harga * jumlah;

  // Tambahkan data ke tabel
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${produk}</td>
    <td>Rp${harga.toLocaleString()}</td>
    <td>${jumlah}</td>
    <td>Rp${total.toLocaleString()}</td>
  `;
  tabelPesanan.appendChild(row);

  // Update total keseluruhan
  totalHargaSemua += total;
  totalKeseluruhan.textContent = `Total Keseluruhan: Rp${totalHargaSemua.toLocaleString()}`;

  // Tampilkan info user
  infoNama.textContent = nama;
  infoNoHp.textContent = nohp;
  infoAlamat.textContent = alamat;

  // Tampilkan ringkasan
  ringkasanDiv.style.display = "block";

  // Reset form sebagian
  document.getElementById("produk").selectedIndex = 0;
  document.getElementById("jumlah").value = 1;
});
