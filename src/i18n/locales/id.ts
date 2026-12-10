import type { Dictionary } from './zh-TW';

const id: Dictionary = {
  shop: { title: 'Toko Butik' },
  cart: {
    button: 'Keranjang',
    title: 'Keranjang Belanja',
    close: 'Tutup keranjang',
    empty: 'Keranjang masih kosong',
    total: 'Total',
    checkout: 'Bayar',
    processing: 'Memproses...',
    checkoutSuccess: 'Pembayaran berhasil! Terima kasih atas pembelian Anda.',
    checkoutError: 'Pembayaran gagal. Silakan coba lagi nanti.',
    decrease: 'Kurangi jumlah',
    increase: 'Tambah jumlah',
    remove: 'Hapus barang',
    removeTitle: 'Hapus barang?',
    removeMessage: 'Hapus “{name}” dari keranjang?',
    checkoutTitle: 'Konfirmasi pembayaran',
    checkoutMessage: '{count} barang, total {total}. Lanjutkan pembayaran?',
    added: '{quantity} × {name} ditambahkan ke keranjang',
    viewCart: 'Lihat keranjang',
    totalQuantity: 'Jumlah barang',
    subtotal: 'Subtotal',
    quantity: 'Jumlah',
  },
  products: {
    loading: 'Memuat...',
    loadError: 'Gagal memuat produk.',
    retry: 'Coba lagi',
    addToCart: 'Tambah ke Keranjang',
    image: 'Gambar',
    earphones: 'Earphone Bluetooth Nirkabel',
    smartwatch: 'Jam Tangan Pintar',
    powerbank: 'Power Bank Portabel',
    mouse: 'Mouse Nirkabel',
    keyboard: 'Keyboard Mekanik',
    webcam: 'Webcam',
    usb: 'Flashdisk USB',
    speaker: 'Speaker Meja',
  },
  language: { label: 'Bahasa' },
  dialog: {
    confirm: 'Ya, lanjutkan',
    cancel: 'Batal',
  },
  notification: {
    dismiss: 'Tutup notifikasi',
  },
};

export default id;
