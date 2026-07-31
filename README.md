# bri-technical-test

Repository ini berisi automation test dan performance test untuk project **Myougi/bri-technical-test**:

- **Playwright** untuk automation test
- **K6** untuk performance test

Repository GitHub:

`https://github.com/Myougi/bri-technical-test.git`

## Ringkasan

Project ini mencakup pengujian untuk skenario seperti:

- Login
- Validasi form
- Tambah candidate
- Performance test login

## Prasyarat

Pastikan sudah terpasang:

- **Node.js** versi LTS
- **npm**
- **K6**

Playwright dan browser-nya juga harus tersedia di project ini.

## Clone Project

```bash
git clone https://github.com/Myougi/bri-technical-test.git
cd bri-technical-test
```

## Instalasi Dependency

Install dependency Node.js:

```bash
npm install
```

Install browser Playwright:

```bash
npx playwright install --with-deps
```

Jika tidak butuh dependency sistem tambahan, gunakan:

```bash
npx playwright install
```

## Instalasi K6

K6 adalah tool terpisah dari Node.js dan harus diinstall di sistem.

### Windows

Unduh installer MSI resmi K6:

- [k6-latest-amd64.msi](https://dl.k6.io/msi/k6-latest-amd64.msi)

Lalu jalankan file installer tersebut.

### macOS

Gunakan package manager yang tersedia di macOS atau paket resmi dari Grafana K6.

### Linux

Gunakan package manager distro masing-masing atau paket resmi yang disediakan Grafana K6.

## Menjalankan Playwright Test

Semua test Playwright berada di folder `tests/`.

Jalankan semua test:

```bash
npx playwright test
```

Jalankan file test tertentu:

```bash
npx playwright test tests/OrangeHRM/login.spec.ts
```

Jalankan dengan browser terlihat:

```bash
npx playwright test --headed
```

Menampilkan HTML report:

```bash
npx playwright show-report
```

Lokasi output Playwright:

- `playwright-report/`
- `test-results/`
- `screenshots/`

## Menjalankan K6 Test

Performance test berada di:

- `tests/Performance-test/login.js`

Jalankan test:

```bash
k6 run tests/Performance-test/login.js
```

Hasil summary HTML akan dibuat di:

- `tests/Performance-test/summary.html`

Catatan:

- Script K6 pada project ini memuat report HTML dari URL eksternal, jadi koneksi internet dibutuhkan saat test dijalankan jika cache belum tersedia.

## Struktur Folder

- `tests/OrangeHRM/` - automation test Playwright
- `tests/Performance-test/` - performance test K6
- `test-data/` - data pendukung test
- `screenshots/` - hasil screenshot

## Ringkasan Perintah

```bash
git clone https://github.com/Myougi/bri-technical-test.git
cd bri-technical-test
npm install
npx playwright install --with-deps
npx playwright test
npx playwright show-report
k6 run tests/Performance-test/login.js
```
