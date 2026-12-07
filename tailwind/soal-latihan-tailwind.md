# Soal Latihan Tailwind CSS (Tingkat Sedang)

Materi diambil dari proyek dan latihan di repository ini (setup Tailwind v4, SVG & icons, Flexbox, Grid, arbitrary values, responsive design, serta interaksi JavaScript).

---

## Bagian A: Pilihan Ganda (15 Soal)

**1. Pada file `1-tailwind-offline/tailwind-offline.html`, tag `<link rel="stylesheet" href="./src/output.css">` digunakan untuk...**
a. Menghubungkan file HTML dengan CDN Tailwind CSS secara online
b. Menghubungkan file HTML dengan hasil kompilasi CSS Tailwind secara offline
c. Mengimpor font dari Google Fonts
d. Menjalankan script JavaScript untuk animasi Tailwind

**2. Pada `2-tailwind-icons/index.html`, mengapa styling `fill-green-600` dan `stroke-red-500` diterapkan langsung pada tag `<svg>` dan bukan pada tag `<img>`?**
a. Karena tag `<img>` tidak mendukung atribut `class` sama sekali
b. Karena utility `fill-*` dan `stroke-*` hanya bisa memanipulasi elemen SVG inline, bukan file gambar eksternal di `<img>`
c. Karena `<img>` otomatis mengubah warna SVG menjadi hitam
d. Karena Tailwind v4 melarang penggunaan `<img>` untuk ikon

**3. Class `size-10` pada Tailwind CSS merupakan shorthand untuk mengatur...**
a. `font-size` dan `line-height` sebesar `2.5rem`
b. `padding` dan `margin` sebesar `10px`
c. `width` dan `height` secara bersamaan (`w-10 h-10`)
d. `border-width` dan `border-radius` sebesar `10px`

**4. Pada `6-card-post-grid-intro/index.html`, kombinasi class `grid h-screen place-items-center` pada `<body>` berfungsi untuk...**
a. Membuat seluruh isi `<body>` berada tepat di tengah layar secara horizontal dan vertikal
b. Membagi layar menjadi 3 kolom yang sama besar
c. Membuat background gambar bergerak saat di-scroll
d. Mengatur tinggi elemen menjadi `100px` dan rata kiri

**5. Apa fungsi dari class `whitespace-pre-line` yang digunakan pada paragraf di `6-card-post-grid-intro/index.html`?**
a. Menghapus semua spasi di dalam teks
b. Membuat teks tidak pernah turun baris (single line)
c. Mempertahankan baris baru (newline) dari kode HTML tanpa perlu menggunakan tag `<br>`
d. Mengubah semua huruf menjadi huruf kapital

**6. Perhatikan potongan class berikut: `shadow-[5px_7px_24px_black]`. Penulisan dengan tanda kurung siku `[...]` di Tailwind CSS disebut...**
a. Responsive modifier
b. Arbitrary value (nilai kustom langsung)
c. Pseudo-class variant
d. Theme variable

**7. Pada `7-flex-split/index.html`, terdapat elemen dengan class `flex-1`. Apa arti dari `flex-1` dalam tata letak Flexbox?**
a. Elemen akan disembunyikan pada layar mobile
b. Elemen akan mengambil 1 bagian proporsional dari sisa ruang yang tersedia
c. Elemen memiliki `z-index: 1`
d. Elemen hanya boleh memiliki maksimal 1 child

**8. Class `-mb-1` dan `-space-y-1` menggunakan tanda minus (`-`) di depannya. Apa efek dari tanda minus tersebut?**
a. Menonaktifkan class tersebut pada mode gelap
b. Memberikan nilai negatif pada margin-bottom dan jarak vertikal antar elemen
c. Mengurangi ukuran font sebesar 1px
d. Menghapus border pada elemen pertama

**9. Pada `10-latihan-responsive/punya-pak-arya.html`, terdapat class `flex-col md:flex-row`. Bagaimana perilaku layout elemen tersebut?**
a. Selalu horizontal di semua ukuran layar
b. Selalu vertikal di semua ukuran layar
c. Vertikal di layar kecil (mobile), lalu berubah menjadi horizontal mulai ukuran layar `md` ke atas
d. Horizontal di layar kecil, lalu berubah menjadi vertikal mulai ukuran layar `md` ke atas

**10. Apa fungsi dari class `shrink-0` pada container avatar (`w-14 h-14 shrink-0 rounded-full`) di `10-latihan-responsive/punya-pak-arya.html`?**
a. Membuat gambar avatar menjadi transparan
b. Mencegah elemen avatar menyusut/gepeng ketika ruang di dalam flex container sempit
c. Membuat ukuran avatar mengecil menjadi `0px` saat di-hover
d. Memotong gambar agar berbentuk persegi panjang

**11. Class `object-cover` pada tag `<img>` di dalam container lingkaran (`rounded-full overflow-hidden`) berguna untuk...**
a. Mengubah warna gambar menjadi abu-abu
b. Memastikan gambar mengisi penuh area container tanpa distorsi (aspek rasio tetap terjaga, bagian berlebih terpotong rapi)
c. Menambahkan bayangan di belakang gambar
d. Membuat gambar berputar 360 derajat

**12. Pada `11-latihan-responsive-hero-2/index.html`, terdapat blok `<style type="text/tailwindcss">` dengan isi `@theme { --font-sans: "Inter", sans-serif; }`. Apa tujuan kode tersebut?**
a. Menginstal Tailwind CSS versi 3 ke dalam proyek
b. Menimpa atau mendefinisikan font default `font-sans` di Tailwind v4 agar menggunakan font `"Inter"`
c. Membuat animasi transisi pada navbar
d. Menghapus semua font bawaan browser

**13. Pada fungsi `closeMenu()` di `11-latihan-responsive-hero-2/index.html`, class `opacity-0`, `pointer-events-none`, dan `translate-x-full` ditambahkan ke `#mobileMenu`. Mengapa `pointer-events-none` perlu ditambahkan?**
a. Agar menu bisa diklik meskipun sedang tersembunyi
b. Agar elemen yang tidak terlihat (`opacity-0`) tidak menghalangi klik pada elemen lain di belakangnya
c. Agar animasi geser berjalan lebih cepat
d. Agar teks di dalam menu berubah warna menjadi putih

**14. Kombinasi class `bg-no-repeat bg-cover bg-center bg-fixed` pada `<body>` di `6-card-post-grid-intro/index.html` menghasilkan efek...**
a. Gambar background diulang-ulang seperti ubin
b. Gambar background menutupi seluruh layar, berada di tengah, tidak diulang, dan tetap diam saat halaman di-scroll
c. Gambar background hanya muncul di pojok kiri atas
d. Gambar background berubah warna setiap 5 detik

**15. Pada `10-latihan-responsive/punya-pak-arya.html`, penulisan `text-3xl md:text-4xl lg:text-5xl` pada tag `<h1>` menerapkan prinsip...**
a. Desktop-first design
b. Mobile-first responsive typography (ukuran teks membesar seiring bertambahnya lebar layar)
c. Fixed-width typography
d. Dark mode styling

---

## Bagian B: Esai (5 Soal)

**1. Jelaskan perbedaan antara menggunakan Tailwind CSS via CDN (`@tailwindcss/browser@4`) seperti pada folder `2-tailwind-icons` dengan menggunakan Tailwind CSS secara offline (`./src/output.css`) seperti pada folder `1-tailwind-offline`!**

**2. Pada `6-card-post-grid-intro/index.html` dan `7-flex-split/index.html`, terdapat dua pendekatan berbeda untuk membuat bagian statistik (`READ`, `VIEWS`, `COMMENTS`) terbagi menjadi 3 kolom sama besar, yaitu menggunakan `grid grid-cols-3` dan menggunakan `flex` dengan `flex-1` di tiap item. Jelaskan cara kerja keduanya dan kapan sebaiknya memilih salah satu!**

**3. Perhatikan potongan kode dari `10-latihan-responsive/punya-pak-arya.html` berikut:**
```html
<div class="w-full max-w-[1200px] mx-auto bg-white rounded-2xl p-6 md:p-10">
```
**Jelaskan fungsi dari masing-masing class: `w-full`, `max-w-[1200px]`, `mx-auto`, dan `p-6 md:p-10`!**

**4. Pada `11-latihan-responsive-hero-2/index.html`, JavaScript digunakan untuk membuka dan menutup `#mobileMenu` dengan menambah/menghapus class Tailwind (`opacity-0`, `pointer-events-none`, `translate-x-full`). Jelaskan bagaimana ketiga class tersebut bekerja sama menciptakan efek drawer menu yang muncul dari kanan!**

**5. Mengapa pada `6-card-post-grid-intro/index.html` digunakan `overflow-hidden` pada elemen `.card` yang memiliki `rounded-xl` dan berisi gambar (`<img>`) serta footer berwarna (`bg-[#FF076E]`)? Apa yang akan terjadi jika `overflow-hidden` dihapus?**

---

## Kunci Jawaban

### Bagian A: Pilihan Ganda
1. **b**
2. **b**
3. **c**
4. **a**
5. **c**
6. **b**
7. **b**
8. **b**
9. **c**
10. **b**
11. **b**
12. **b**
13. **b**
14. **b**
15. **b**

### Bagian B: Esai (Poin Utama)
1. **CDN (`@tailwindcss/browser@4`)**: Praktis untuk prototyping/latihan cepat tanpa proses build, langsung memproses class di browser, namun butuh koneksi internet dan tidak optimal untuk produksi. **Offline (`output.css`)**: Menggunakan Tailwind CLI/build tool untuk mengompilasi hanya class yang dipakai menjadi file CSS statis, lebih cepat di produksi dan bisa berjalan tanpa internet.
2. **`grid grid-cols-3`**: Mendefinisikan pembagian kolom langsung di parent container menjadi 3 kolom sama lebar. **`flex` + `flex-1`**: Parent menjadi flex container, lalu setiap child diberi `flex-1` agar membagi sisa ruang secara merata. `grid-cols-3` lebih ringkas jika jumlah kolomnya pasti sama, sedangkan `flex-1` lebih fleksibel jika rasio antar kolom ingin dibedakan (misal `flex-1` dan `flex-2`).
3. `w-full`: lebar 100% mengikuti parent; `max-w-[1200px]`: membatasi lebar maksimal agar tidak lebih dari 1200px di layar besar; `mx-auto`: menengahkan container secara horizontal; `p-6 md:p-10`: padding `1.5rem` di layar kecil dan meningkat menjadi `2.5rem` mulai breakpoint `md`.
4. Saat tertutup, `translate-x-full` menggeser menu keluar ke arah kanan sejauh 100% lebarnya, `opacity-0` membuatnya transparan, dan `pointer-events-none` mencegahnya menangkap klik. Saat dibuka, ketiga class tersebut dihapus sehingga menu bergeser masuk ke posisi semula, terlihat penuh, dan bisa diklik.
5. `overflow-hidden` memotong bagian child (seperti sudut gambar di atas dan sudut footer berwarna di bawah) yang keluar dari batas `rounded-xl` milik `.card`. Jika dihapus, sudut gambar dan footer akan tetap lancip/kotak dan menutupi lengkungan `rounded-xl`.
