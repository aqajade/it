# Latihan Soal HTML & CSS (Tingkat Sedang)

**Jumlah Soal:** 40 Soal (35 Pilihan Ganda + 5 Esai)  
**Materi:** Box Model, Background & Overlay, Typography, Positioning & Overflow, Flexbox, Card UI, dan Responsive Design (`@media`)

---

## Bagian A: Pilihan Ganda (35 Soal)

Pilihlah satu jawaban yang paling tepat (A, B, C, atau D).

1. Perhatikan potongan CSS berikut:
   ```css
   * {
     margin: 0;
     padding: 0;
     box-sizing: border-box;
   }
   ```
   Apa tujuan utama penggunaan `box-sizing: border-box;` pada CSS reset di atas?
   - A. Menghapus seluruh margin dan padding bawaan browser
   - B. Membuat `width` dan `height` elemen sudah termasuk `padding` dan `border`
   - C. Membuat elemen otomatis berada di tengah halaman
   - D. Mengubah semua elemen inline menjadi block

2. Jika sebuah elemen memiliki `width: 100px;`, `padding-inline: 10px;`, dan `box-sizing: content-box;`, berapakah total lebar elemen tersebut yang dirender di layar?
   - A. `100px`
   - B. `110px`
   - C. `120px`
   - D. `80px`

3. Properti `padding-inline: 10px;` pada CSS merupakan shorthand untuk mengatur padding pada sisi...
   - A. Atas dan bawah (`padding-top` dan `padding-bottom`)
   - B. Kiri dan kanan (`padding-left` dan `padding-right`)
   - C. Atas dan kiri (`padding-top` dan `padding-left`)
   - D. Semua sisi elemen secara bersamaan

4. Pada `body` yang menggunakan gambar latar belakang, kombinasi properti `background-size: cover;` dan `background-position: center center;` berfungsi untuk...
   - A. Mengulang gambar secara horizontal dan vertikal
   - B. Menyesuaikan ukuran gambar agar menutupi seluruh area tanpa distorsi dan terpusat
   - C. Membuat gambar tetap diam saat halaman di-scroll
   - D. Memberikan efek transparan pada gambar latar belakang

5. Properti CSS yang membuat gambar latar belakang tetap diam (tidak ikut bergerak) ketika halaman di-scroll adalah...
   - A. `background-repeat: no-repeat;`
   - B. `background-attachment: fixed;`
   - C. `position: sticky;`
   - D. `background-clip: border-box;`

6. Sebuah elemen `.overlay` diberi `position: fixed; width: 100%; height: 100%; background-color: black; opacity: .6; z-index: -1;`. Mengapa `z-index: -1;` digunakan pada `.overlay`?
   - A. Agar `.overlay` selalu berada di atas seluruh teks
   - B. Agar `.overlay` berada di belakang konten utama namun tetap di atas background `body`
   - C. Agar `.overlay` tidak terlihat oleh pengguna
   - D. Agar `.overlay` mengikuti ukuran konten di dalamnya

7. Apa perbedaan utama antara `opacity: 0.6;` pada sebuah elemen dengan `background-color: rgba(0, 0, 0, 0.6);`?
   - A. `opacity` hanya memengaruhi warna latar belakang, sedangkan `rgba` memengaruhi seluruh isi elemen
   - B. `opacity` memengaruhi seluruh elemen beserta anak-anaknya (teks/gambar di dalamnya), sedangkan `rgba` hanya memengaruhi warna latar belakangnya
   - C. `rgba` tidak mendukung transparansi
   - D. Tidak ada perbedaan sama sekali

8. Untuk membuat sebuah elemen block dengan lebar tertentu (`width: 100px;`) berada tepat di tengah secara horizontal terhadap induknya, properti yang paling tepat digunakan adalah...
   - A. `text-align: center;`
   - B. `margin-inline: auto;`
   - C. `padding-inline: auto;`
   - D. `vertical-align: middle;`

9. Bagaimana cara membuat sebuah kotak berukuran `100px x 100px` berubah menjadi lingkaran sempurna menggunakan CSS?
   - A. `border-radius: 10px;`
   - B. `border-radius: 50%;`
   - C. `box-shadow: 50%;`
   - D. `overflow: hidden;`

10. Jika sebuah elemen anak diberi `position: absolute;`, maka posisi elemen tersebut akan mengacu pada...
    - A. Elemen `<body>` secara mutlak dalam kondisi apa pun
    - B. Elemen induk terdekat yang memiliki `position` selain `static` (misalnya `relative`)
    - C. Elemen saudara (sibling) sebelumnya
    - D. Ukuran layar monitor pengguna

11. Perhatikan kode CSS berikut:
    ```css
    .elemen-absolute {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
    }
    ```
    Mengapa `transform: translate(-50%, -50%);` diperlukan setelah `left: 50%; top: 50%;`?
    - A. Untuk memutar elemen sebesar 50 derajat
    - B. Untuk menggeser elemen kembali sebesar setengah dari lebar dan tingginya sendiri agar benar-benar berada di titik tengah
    - C. Untuk memperbesar ukuran elemen menjadi 50%
    - D. Untuk menyembunyikan elemen di luar kotak induk

12. Pada kode berikut:
    ```css
    .tugas2 {
      position: absolute;
      left: 50%;
      bottom: 0;
      transform: translate(-50%, 50%);
    }
    ```
    Di manakah posisi elemen `.tugas2` terhadap elemen induknya (`.induk-relative`)?
    - A. Tepat di tengah-tengah kotak induk
    - B. Di pojok kiri atas kotak induk
    - C. Di bagian tengah bawah garis tepi induk, dengan setengah bagiannya keluar ke bawah
    - D. Di bagian tengah atas garis tepi induk, dengan setengah bagiannya keluar ke atas

13. Jika elemen induk memiliki `overflow: hidden;` dan elemen anaknya keluar sebagian dari batas kotak induk (karena `position: absolute`), apa yang akan terjadi?
    - A. Elemen induk akan otomatis membesar mengikuti ukuran anak
    - B. Bagian elemen anak yang keluar dari batas kotak induk akan terpotong (tidak terlihat)
    - C. Muncul scrollbar secara otomatis di dalam elemen induk
    - D. Elemen anak akan berpindah ke bawah elemen induk

14. Apa perbedaan utama antara `position: fixed;` dan `position: sticky;`?
    - A. `fixed` selalu menempel terhadap viewport, sedangkan `sticky` berperilaku seperti `relative` hingga mencapai batas scroll tertentu lalu menempel
    - B. `sticky` tidak membutuhkan properti `top`, `left`, `right`, atau `bottom`
    - C. `fixed` hanya bisa digunakan pada tag `<header>`
    - D. `sticky` membuat elemen hilang saat di-scroll

15. Properti CSS yang digunakan untuk mengatur jarak antar baris teks dalam sebuah paragraf adalah...
    - A. `letter-spacing`
    - B. `word-spacing`
    - C. `line-height`
    - D. `text-indent`

16. Untuk mendaftarkan font lokal (seperti file `.ttf` atau `.woff2`) ke dalam CSS agar bisa digunakan melalui `font-family`, aturan CSS yang digunakan adalah...
    - A. `@import`
    - B. `@font-face`
    - C. `@media`
    - D. `@keyframes`

17. Pada Flexbox, properti yang digunakan untuk mengaktifkan layout flex pada sebuah container adalah...
    - A. `position: flex;`
    - B. `display: flex;`
    - C. `flex-wrap: wrap;`
    - D. `align-items: flex;`

18. Secara default, ketika kita menulis `display: flex;` tanpa menentukan `flex-direction`, arah susunan elemen anak (main axis) adalah...
    - A. `column` (atas ke bawah)
    - B. `row` (kiri ke kanan)
    - C. `row-reverse` (kanan ke kiri)
    - D. `column-reverse` (bawah ke atas)

19. Perhatikan kode CSS berikut:
    ```css
    .bungkus-flex {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 150px;
    }
    ```
    Pada kode di atas, properti `justify-content: center;` mengatur perataan elemen anak pada sumbu...
    - A. Horizontal (kiri-kanan)
    - B. Vertikal (atas-bawah)
    - C. Diagonal
    - D. Z-index

20. Masih mengacu pada kode `.bungkus-flex` dengan `flex-direction: column;` di soal nomor 19, properti `align-items: center;` mengatur perataan elemen anak pada sumbu...
    - A. Vertikal (atas-bawah)
    - B. Horizontal (kiri-kanan)
    - C. Kedalaman (depan-belakang)
    - D. Tidak berpengaruh apa-apa

21. Properti `gap: 10px;` pada container Flexbox berfungsi untuk...
    - A. Memberikan jarak luar antara container dengan elemen lain
    - B. Memberikan jarak antar item/elemen anak di dalam container flex
    - C. Memberikan padding di dalam setiap item flex
    - D. Menambah ketebalan border antar item

22. Jika kita ingin item-item di dalam container Flexbox otomatis turun ke baris baru ketika ruang horizontal tidak lagi mencukupi, properti yang harus ditambahkan adalah...
    - A. `flex-direction: column;`
    - B. `flex-wrap: wrap;`
    - C. `overflow: auto;`
    - D. `justify-content: space-between;`

23. Nilai `justify-content` yang membuat item pertama menempel di awal, item terakhir menempel di akhir, dan sisa ruang dibagi rata di antara item-item tersebut adalah...
    - A. `space-around`
    - B. `space-evenly`
    - C. `space-between`
    - D. `center`

24. Dalam pembuatan komponen Card UI, tag HTML `<img src="..." alt="...">` memiliki atribut `alt`. Apa fungsi utama atribut `alt`?
    - A. Mengatur lebar gambar secara otomatis
    - B. Menyediakan teks alternatif jika gambar gagal dimuat dan membantu aksesibilitas (screen reader)
    - C. Memberikan efek bayangan pada gambar
    - D. Menghubungkan gambar dengan file CSS

25. Agar gambar di dalam sebuah card tidak terlihat gepeng (terdistorsi) saat diberi ukuran `width` dan `height` tetap, properti CSS yang sebaiknya ditambahkan pada `<img>` adalah...
    - A. `object-fit: cover;`
    - B. `background-size: cover;`
    - C. `display: block;`
    - D. `aspect-ratio: none;`

26. Perhatikan potongan CSS berikut:
    ```css
    h1 {
      color: tomato;
    }

    @media (min-width: 1024px) {
      h1 {
        color: aqua;
      }
    }
    ```
    Jika halaman dibuka pada layar dengan lebar `768px`, warna teks `h1` yang tampil adalah...
    - A. `aqua`
    - B. `tomato`
    - C. `black`
    - D. Tidak berwarna

27. Pendekatan penulisan CSS pada soal nomor 26 (menulis style bawaan untuk layar kecil terlebih dahulu, lalu menggunakan `@media (min-width: ...)`) disebut...
    - A. Desktop-first
    - B. Mobile-first
    - C. Fixed-layout
    - D. Inline-first

28. Pada `@media (min-width: 1024px)`, aturan CSS di dalamnya akan aktif ketika...
    - A. Lebar viewport tepat `1024px` saja
    - B. Lebar viewport kurang dari `1024px`
    - C. Lebar viewport `1024px` atau lebih besar
    - D. Tinggi viewport `1024px` atau lebih besar

29. Tag HTML `<meta name="viewport" content="width=device-width, initial-scale=1.0">` di dalam `<head>` sangat penting untuk...
    - A. Menghubungkan file HTML dengan JavaScript
    - B. Memastikan tampilan halaman responsif menyesuaikan lebar layar perangkat (terutama mobile)
    - C. Mengubah judul tab browser
    - D. Mempercepat loading gambar

30. Jika sebuah elemen memiliki `border-radius: 12px;` dan di dalamnya terdapat gambar yang menyentuh sudut-sudut elemen tersebut, namun sudut gambar masih terlihat lancip menembus lengkungan, properti apa yang harus ditambahkan pada elemen pembungkusnya?
    - A. `z-index: 1;`
    - B. `overflow: hidden;`
    - C. `position: relative;`
    - D. `display: inline-block;`

31. Manakah penulisan selector CSS yang benar untuk menargetkan elemen `<div class="card">` yang berada langsung di dalam `<section id="produk">`?
    - A. `.produk #card`
    - B. `#produk .card`
    - C. `produk.card`
    - D. `#produk > #card`

32. Dalam CSS, jika dua aturan menargetkan elemen yang sama dengan properti yang sama (misalnya `color`), aturan mana yang memiliki prioritas (specificity) lebih tinggi?
    - A. Selector tag (`h1`)
    - B. Selector class (`.judul`)
    - C. Selector id (`#judul-utama`)
    - D. Universal selector (`*`)

33. Properti `cursor: pointer;` biasanya diterapkan pada elemen `<button>` atau link agar...
    - A. Tombol berubah warna saat diklik
    - B. Kursor mouse berubah menjadi ikon tangan saat diarahkan ke elemen tersebut
    - C. Teks di dalam tombol menjadi tebal
    - D. Tombol tidak bisa diklik

34. Untuk memberikan efek bayangan halus di sekitar kotak card, properti CSS yang digunakan adalah...
    - A. `text-shadow`
    - B. `box-shadow`
    - C. `border-style`
    - D. `filter: blur()`

35. Mengapa kita sering menggunakan `class` daripada `id` untuk styling komponen yang berulang (seperti `.card` pada daftar produk)?
    - A. Karena `id` tidak bisa diberi warna di CSS
    - B. Karena `class` dapat digunakan berkali-kali pada banyak elemen, sedangkan `id` seharusnya unik untuk satu elemen saja
    - C. Karena `class` lebih cepat dimuat oleh browser dibandingkan `id`
    - D. Karena `id` hanya berlaku untuk tag `<div>`

---

## Bagian B: Esai (5 Soal)

Jawablah pertanyaan-pertanyaan berikut dengan jelas dan ringkas.

1. Jelaskan perbedaan antara `box-sizing: content-box` dan `box-sizing: border-box`! Sertakan contoh perhitungan total lebar jika sebuah kotak memiliki `width: 200px`, `padding: 20px`, dan `border: 5px solid black`.
2. Mengapa saat memposisikan elemen `position: absolute` di tengah induknya (`position: relative`), kita tidak cukup hanya menulis `top: 50%; left: 50%;` melainkan perlu menambahkan `transform: translate(-50%, -50%);`?
3. Jelaskan bagaimana `flex-direction` memengaruhi fungsi dari `justify-content` dan `align-items` pada Flexbox!
4. Jelaskan fungsi dari kombinasi properti `position: relative` pada induk, `position: absolute` pada anak, dan `overflow: hidden` pada induk saat membuat efek dekorasi lingkaran terpotong di sudut sebuah card.
5. Bagaimana cara kerja pendekatan *mobile-first* menggunakan `@media (min-width: ...)`? Berikan contoh singkat kode CSS untuk mengubah warna latar belakang `body` pada layar mobile dan layar desktop (`>= 1024px`).

---

## Kunci Jawaban

### Bagian A: Pilihan Ganda
1. B
2. C (`100px + 10px kiri + 10px kanan = 120px`)
3. B
4. B
5. B
6. B
7. B
8. B
9. B
10. B
11. B
12. C
13. B
14. A
15. C
16. B
17. B
18. B
19. B
20. B
21. B
22. B
23. C
24. B
25. A
26. B
27. B
28. C
29. B
30. B
31. B
32. C
33. B
34. B
35. B

### Bagian B: Esai (Panduan Penilaian)
1. **`content-box` vs `border-box`:**
   - Pada `content-box`, `width` hanya mengukur area konten, sehingga `padding` dan `border` akan menambah total lebar elemen (`200 + 40 + 10 = 250px`).
   - Pada `border-box`, `width` sudah mencakup konten, `padding`, dan `border`, sehingga total lebar elemen tetap `200px`.
2. **Alasan `transform: translate(-50%, -50%)`:**
   - `top: 50%; left: 50%;` hanya menempatkan **pojok kiri atas** elemen anak di titik tengah induknya.
   - `transform: translate(-50%, -50%);` menggeser elemen anak ke kiri dan ke atas sebesar 50% dari **ukurannya sendiri**, sehingga titik tengah elemen anak tepat berada di titik tengah induk.
3. **Pengaruh `flex-direction`:**
   - `justify-content` selalu mengatur perataan pada **main axis** (sumbu utama), sedangkan `align-items` mengatur perataan pada **cross axis** (sumbu silang).
   - Jika `flex-direction: row`, main axis adalah horizontal (`justify-content` = kiri-kanan, `align-items` = atas-bawah).
   - Jika `flex-direction: column`, main axis berubah menjadi vertikal (`justify-content` = atas-bawah, `align-items` = kiri-kanan).
4. **Kombinasi `relative`, `absolute`, dan `overflow: hidden`:**
   - `position: relative` pada induk menjadi patokan koordinat bagi elemen anak.
   - `position: absolute` pada anak memungkinkan elemen dekorasi ditempatkan bebas di sudut atau keluar sebagian dari batas induk.
   - `overflow: hidden` pada induk memotong bagian elemen anak yang keluar dari batas kotak induk sehingga terbentuk efek lingkaran terpotong yang rapi.
5. **Mobile-first dengan `@media (min-width: ...)`:**
   - Style dasar ditulis untuk layar kecil (mobile) tanpa media query, lalu aturan untuk layar yang lebih besar ditambahkan di dalam `@media (min-width: ...)`.
   - Contoh:
     ```css
     body {
       background-color: white;
     }

     @media (min-width: 1024px) {
       body {
         background-color: blue;
       }
     }
     ```
