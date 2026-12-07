# Soal Latihan JavaScript (Materi: If-Else, DOM, & Event Listener)

**Tingkat Kesulitan:** Sedang  
**Jumlah Soal:** 20 Pilihan Ganda + 5 Esai  

---

## Bagian A: Pilihan Ganda

Pilihlah satu jawaban yang paling tepat (A, B, C, atau D)!

**1.** Perhatikan potongan kode berikut:
```js
const umur = 17;
umur = 18;
console.log(umur);
```
Apa yang akan terjadi ketika kode di atas dijalankan?
- A. Konsol akan menampilkan angka `18`
- B. Konsol akan menampilkan angka `17`
- C. Terjadi error karena variabel `const` tidak dapat diubah nilainya
- D. Tidak terjadi apa-apa karena `console.log` hanya untuk teks

**2.** Manakah perbedaan yang paling tepat antara `document.getElementById("nama")` dan `document.querySelector("#nama")`?
- A. `getElementById` tidak memerlukan tanda `#`, sedangkan `querySelector` memerlukan tanda `#` untuk memilih `id`
- B. `getElementById` hanya bisa digunakan untuk tag `<h1>`, sedangkan `querySelector` untuk semua tag
- C. `querySelector` lebih lambat dan tidak bisa mengubah `innerHTML`
- D. Tidak ada perbedaan penulisan, keduanya sama persis

**3.** Perhatikan kode berikut:
```js
let alamat = "eboni";
alamat = "amerikano";
if (alamat == "eboni") {
  console.log("kamu eboni asli");
} else {
  console.log("kamu bukan orang eboni");
}
```
Output yang muncul di console adalah...
- A. `kamu eboni asli`
- B. `kamu bukan orang eboni`
- C. `eboni`
- D. `amerikano`

**4.** Fungsi dari `console.log("halo")` dalam pengembangan web adalah...
- A. Menampilkan pop-up notifikasi di layar browser
- B. Mengubah teks di dalam elemen HTML
- C. Menampilkan pesan atau nilai di tab Console pada fitur Inspect/DevTools browser
- D. Membuat tombol menjadi bisa diklik

**5.** Jika kita ingin memunculkan kotak pesan pop-up notifikasi di browser, perintah JavaScript yang digunakan adalah...
- A. `console.log()`
- B. `alert()`
- C. `document.querySelector()`
- D. `textContent`

**6.** Penulisan nama variabel `ukuranTeksSekarang` mengikuti aturan penulisan...
- A. `snake_case`
- B. `PascalCase`
- C. `camelCase`
- D. `kebab-case`

**7.** Perhatikan kode berikut:
```js
let nilai = 75;
if (nilai > 75) {
  console.log("alhamdulillah nice");
} else if (nilai == 75) {
  console.log("alhamdulillah pas");
} else {
  console.log("semangat belajarnya");
}
```
Jika nilai diubah menjadi `74`, maka output yang muncul adalah...
- A. `alhamdulillah nice`
- B. `alhamdulillah pas`
- C. `semangat belajarnya`
- D. Tidak ada output yang muncul

**8.** Mengapa pada `<script type="module">`, fungsi yang dipanggil lewat atribut HTML `onclick="perbesarTeks()"` perlu ditulis dengan `window.perbesarTeks = function () { ... }`?
- A. Agar ukuran teks otomatis bertambah 2px
- B. Karena script bertipe `module` memiliki scope tertutup, sehingga fungsi perlu ditempelkan ke objek `window` agar terbaca oleh HTML
- C. Karena `onclick` hanya mendukung fungsi yang ada di dalam `addEventListener`
- D. Agar fungsi bisa berjalan tanpa perlu diklik

**9.** Perhatikan potongan kode berikut:
```js
let ukuranTeksSekarang = 16;
ukuranTeksSekarang += 2;
```
Berapakah nilai `ukuranTeksSekarang` setelah baris kedua dijalankan?
- A. `14`
- B. `16`
- C. `18`
- D. `32`

**10.** Operator `+=` pada JavaScript disebut juga sebagai...
- A. Decrement (pengurangan nilai)
- B. Increment (penambahan nilai)
- C. Comparison (perbandingan nilai)
- D. Selector (pemilih elemen)

**11.** Perhatikan kode berikut:
```js
teksTarget.style.fontSize = ukuranTeksSekarang + "px";
```
Mengapa kita perlu menambahkan `+ "px"` di belakang `ukuranTeksSekarang`?
- A. Karena CSS `fontSize` membutuhkan satuan ukuran (seperti `px`), bukan hanya angka
- B. Karena `ukuranTeksSekarang` bertipe string
- C. Agar teks berubah warna menjadi hitam
- D. Supaya angka tidak bisa dikurangi

**12.** Perhatikan kode berikut:
```js
pengecil.addEventListener("click", function () {
  if (ukuranTeksSekarang > 8) {
    ukuranTeksSekarang -= 1;
    teksTarget.style.fontSize = ukuranTeksSekarang + "px";
  }
});
```
Apa tujuan dari kondisi `if (ukuranTeksSekarang > 8)` pada kode di atas?
- A. Agar ukuran teks langsung melompat ke 8px saat diklik
- B. Membatasi agar ukuran teks tidak bisa diperkecil lagi jika sudah mencapai batas minimal `8px`
- C. Memperbesar teks jika ukurannya lebih dari 8px
- D. Menghapus elemen `pengecil` jika ukurannya kurang dari 8px

**13.** Jika `ukuranTeksSekarang` bernilai `8`, lalu tombol `pengecil` (pada kode soal nomor 12) diklik satu kali, berapakah nilai `ukuranTeksSekarang` sekarang?
- A. `7`
- B. `8`
- C. `9`
- D. `0`

**14.** Manakah cara yang benar untuk mengubah teks di dalam elemen `<strong id="tracker-px">16</strong>` menggunakan JavaScript?
- A. `document.getElementById("tracker-px").textContent = 20;`
- B. `document.getElementById("#tracker-px").textContent = 20;`
- C. `document.querySelector("tracker-px").textContent = 20;`
- D. `document.getElementById("tracker-px").style.fontSize = 20;`

**15.** Dalam HTML:
```html
<button id="tombol-perkecil">Perkecil Teks (-)</button>
```
Jika kita ingin menambahkan aksi klik menggunakan `addEventListener` di JavaScript, langkah pertama yang harus dilakukan adalah...
- A. Langsung menulis `addEventListener("click", ...)` tanpa memilih elemennya
- B. Memilih elemen tombol tersebut menggunakan `getElementById` atau `querySelector` dan menyimpannya ke dalam variabel
- C. Menambahkan atribut `onclick` di dalam tag `<button>`
- D. Mengubah tag `<button>` menjadi `<h1>`

**16.** Apa perbedaan utama antara memasang event klik dengan atribut `onclick="..."` di HTML dan menggunakan `addEventListener("click", ...)` di JavaScript?
- A. `addEventListener` hanya bisa digunakan untuk tombol pembesar
- B. `onclick` ditulis langsung di elemen HTML, sedangkan `addEventListener` memisahkan logika klik di dalam file/tag `<script>`
- C. `onclick` tidak bisa memanggil fungsi JavaScript
- D. `addEventListener` tidak membutuhkan elemen HTML sama sekali

**17.** Perhatikan kondisi berikut:
```js
const umur = 17;
if (umur >= 17) {
  console.log("kamu bisa bikin ktp");
} else {
  console.log("kamu belum bisa bikin ktp");
}
```
Jika `umur` bernilai `17`, pernyataan mana yang benar?
- A. Kondisi `umur >= 17` bernilai `false` karena 17 sama dengan 17, bukan lebih besar
- B. Kondisi `umur >= 17` bernilai `true` karena operator `>=` berarti lebih besar atau sama dengan
- C. Program akan error karena `const` tidak bisa dipakai di dalam `if`
- D. Outputnya adalah `"kamu belum bisa bikin ktp"`

**18.** Perhatikan kode HTML berikut:
```html
<h1 id="teksTarget">
  tulisan ini ukurannya <span id="ukuranTeks">x</span> px
</h1>
```
Jika JavaScript menjalankan `ukuranTeks.textContent = 16;`, maka tampilan teks pada `<h1>` di browser menjadi...
- A. `16`
- B. `tulisan ini ukurannya x px`
- C. `tulisan ini ukurannya 16 px`
- D. `ukuranTeks 16 px`

**19.** Manakah penulisan `addEventListener` yang sintaksnya **benar**?
- A. `tombol.addEventListener("click", function () { console.log("diklik"); });`
- B. `tombol.addEventListener(click, function () { console.log("diklik"); });`
- C. `tombol.addEventListener("click") = function () { console.log("diklik"); };`
- D. `addEventListener.tombol("click", function () { console.log("diklik"); });`

**20.** Jika kita ingin membuat program yang mengecek apakah nilai kurang dari 75, sama dengan 75, atau lebih dari 75, struktur percabangan yang paling tepat digunakan adalah...
- A. `if` saja sebanyak 1 kali
- B. `if ... else` saja
- C. `if ... else if ... else`
- D. `addEventListener`

---

## Bagian B: Esai

Jawablah pertanyaan berikut dengan jelas dan singkat!

1. Jelaskan perbedaan antara variabel `let` dan `const` dalam JavaScript, serta berikan masing-masing 1 contoh penggunaannya!
2. Mengapa pada `<script type="module">`, fungsi yang dipanggil melalui atribut `onclick` di HTML harus menggunakan `window.namaFungsi = function() { ... }`?
3. Buatlah potongan kode JavaScript menggunakan `if`, `else if`, dan `else` untuk mengecek variabel `nilai`:
   - Jika `nilai > 75`, tampilkan `"alhamdulillah nice"` di console.
   - Jika `nilai == 75`, tampilkan `"alhamdulillah pas"` di console.
   - Jika `nilai < 75`, tampilkan `"semangat belajarnya"` di console.
4. Jelaskan apa fungsi dari `teksTarget.style.fontSize = ukuranTeksSekarang + "px";` dan mengapa kita perlu menambahkan `"px"`?
5. Tuliskan kode JavaScript untuk memilih tombol dengan `id="reset"` menggunakan `querySelector`, lalu tambahkan `addEventListener("click", ...)` yang akan mengubah `ukuranTeksSekarang` kembali menjadi `16` dan memperbarui tampilan `teksTarget.style.fontSize`.

---

## Kunci Jawaban

### Bagian A (Pilihan Ganda)
1. **C**
2. **A**
3. **B**
4. **C**
5. **B**
6. **C**
7. **C**
8. **B**
9. **C**
10. **B**
11. **A**
12. **B**
13. **B**
14. **A**
15. **B**
16. **B**
17. **B**
18. **C**
19. **A**
20. **C**

### Bagian B (Esai)
1. `let` digunakan untuk variabel yang nilainya bisa diubah/di-assign ulang (contoh: `let alamat = "eboni"; alamat = "amerikano";`), sedangkan `const` digunakan untuk variabel yang nilainya tetap dan tidak bisa diubah ulang (contoh: `const umur = 17;`).
2. Karena `<script type="module">` memiliki scope tersendiri (terisolasi), sehingga fungsi di dalamnya tidak otomatis masuk ke scope global. Menempelkannya ke `window` membuatnya bisa diakses oleh atribut `onclick` di HTML.
3. Contoh jawaban:
   ```js
   let nilai = 80;
   if (nilai > 75) {
     console.log("alhamdulillah nice");
   } else if (nilai == 75) {
     console.log("alhamdulillah pas");
   } else {
     console.log("semangat belajarnya");
   }
   ```
4. Kode tersebut berfungsi mengubah ukuran font elemen `teksTarget` sesuai nilai `ukuranTeksSekarang`. Penambahan `"px"` wajib karena properti CSS `fontSize` membutuhkan satuan ukuran (pixel), bukan sekadar angka.
5. Contoh jawaban:
   ```js
   const tombolReset = document.querySelector("#reset");
   tombolReset.addEventListener("click", function () {
     ukuranTeksSekarang = 16;
     teksTarget.style.fontSize = ukuranTeksSekarang + "px";
   });
   ```
