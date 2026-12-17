// Tempel di Google Sheets > Ekstensi > Apps Script
const KOLOM = {
  "Kue Custom": ["Nama Lengkap", "Jenis Kue", "Tanggal Pengambilan", "Jumlah Pesanan", "Nomor WhatsApp"],
  "Pesanan Online": ["Nama Lengkap", "Pilihan Produk", "Jumlah", "Metode Pengambilan", "Nomor WhatsApp"]
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const nama = e.parameter.sheet;
    if (!KOLOM[nama]) throw new Error("Sheet tidak dikenal");

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(nama) || ss.insertSheet(nama);
    if (sheet.getLastRow() === 0) sheet.appendRow(["Waktu"].concat(KOLOM[nama]));

    const baris = KOLOM[nama].map(k => {
      const v = String(e.parameter[k] || "");
      // tanda petik: nol di depan nomor WA tidak hilang, input tidak jadi rumus
      return k === "Nomor WhatsApp" || /^[=+\-@]/.test(v) ? "'" + v : v;
    });
    sheet.appendRow([new Date()].concat(baris));
    return balas({ result: "success" });
  } catch (err) {
    return balas({ result: "error", message: err.message });
  } finally {
    lock.releaseLock();
  }
}

function balas(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
