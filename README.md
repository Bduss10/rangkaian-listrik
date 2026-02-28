# 💡 Simulasi Rangkaian Listrik (Seri & Paralel)

Project ini merupakan simulasi sederhana rangkaian listrik menggunakan HTML, CSS, dan JavaScript.  
Sistem ini mensimulasikan perilaku lampu pada rangkaian **seri** dan **paralel** dalam bentuk visual interaktif.

---

## 📚 Konsep Dasar Rangkaian Listrik

Dalam teori kelistrikan terdapat dua jenis rangkaian utama:

### 1️⃣ Rangkaian Seri
Rangkaian seri adalah rangkaian yang disusun secara berurutan dalam satu jalur arus listrik.  
Karakteristik utama:
- Arus mengalir melalui satu jalur
- Jika satu komponen mati, komponen lain ikut terpengaruh
- Pada simulasi ini direpresentasikan dengan tombol yang menyalakan lampu satu per satu

### 2️⃣ Rangkaian Paralel
Rangkaian paralel memiliki lebih dari satu jalur arus listrik.  
Karakteristik utama:
- Setiap komponen memiliki jalur sendiri
- Jika satu lampu mati, lampu lain tetap menyala
- Pada simulasi ini direpresentasikan dengan tombol yang menyalakan semua lampu sekaligus

---

# ⚙️ Fitur Program

## 🔹 Rangkaian 1 (3 Lampu)

Terdapat:
- 3 lampu
- 2 tombol kontrol

### Button 1 (Seri)
Menyalakan dan mematikan lampu satu per satu secara bergantian.

### Button 2 (Paralel)
Menyalakan dan mematikan seluruh lampu secara bersamaan.

---

## 🔹 Rangkaian 2 (4 Lampu: A, B, C, D)

Terdapat:
- 4 lampu
- 3 tombol kontrol

### Button 1 (Seri)
Lampu menyala satu per satu secara bergantian.

### Button 2 (Paralel)
Semua lampu menyala atau mati secara bersamaan.

### Button 3 (Siklus Kelompok)
Memiliki siklus:
1. Semua mati
2. Lampu A & B menyala
3. Lampu C & D menyala
4. Kembali ke semua mati

---

# 🧠 Cara Kerja Program (Penjelasan Singkat Kode)

Program menggunakan JavaScript untuk mengubah atribut `src` pada elemen `<img>`.

Setiap lampu memiliki dua kondisi:
- `on.jpeg`
- `off.jpeg`

Logika dasar yang digunakan:

- Menggunakan array untuk menyimpan status lampu (`true` / `false`)
- Menggunakan variabel state untuk mengatur siklus
- Menggunakan `getElementById()` untuk mengakses elemen
- Menggunakan perulangan `for` untuk mengontrol banyak lampu sekaligus
- Mengubah atribut `src` sesuai kondisi

Contoh konsep logika:
Jika status = true → tampilkan gambar ON
Jika status = false → tampilkan gambar OFF


---

# 🎨 Desain UI

Tampilan dibuat menggunakan:
- CSS Flexbox untuk tata letak lampu
- Card layout untuk memisahkan rangkaian
- Hover effect pada tombol
- Background gradient untuk tampilan modern

---

```
# 📂 Struktur Project
rangkaian-listrik/
│
├── index.html
├── style.css
├── script.js
└── img/
├── on.jpeg
└── off.jpeg
```

# 🎯 Tujuan Pembelajaran

Project ini bertujuan untuk:
- Memahami konsep dasar rangkaian listrik
- Memahami manipulasi DOM menggunakan JavaScript
- Mengimplementasikan logika kondisi dan state
- Menghubungkan teori listrik dengan simulasi visual

# 👨‍💻 Author

Dibuat untuk keperluan praktikum pemrograman web dengan Asdos :
```
  - Ammar Siraj Ananda (G1A023021)
  - Rayhan Muhammad Adha (G1A023051)
```
