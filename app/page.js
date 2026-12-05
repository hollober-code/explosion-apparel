'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: 'T-Shirt'
  });

  // Fetch produk dari backend
  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const json = await res.json();
      if (json.success) {
        setProducts(json.data);
      }
    } catch (err) {
      console.error('Gagal mengambil data produk:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const json = await res.json();
      if (json.success) {
        setFormData({ name: '', price: '', description: '', category: 'T-Shirt' });
        fetchProducts();
      } else {
        alert('Gagal menambah produk: ' + json.error);
      }
    } catch (err) {
      alert('Terjadi kesalahan saat menyimpan data.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(number);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '30px 20px', fontFamily: 'system-ui, sans-serif', color: '#1a1a1a' }}>
      
      {/* Header */}
      <header style={{ borderBottom: '2px solid #eaeaea', paddingBottom: '20px', marginBottom: '30px' }}>
        <span style={{ fontSize: '12px', letterSpacing: '2px', fontWeight: 'bold', color: '#666', textTransform: 'uppercase' }}>KATALOG UMKM</span>
        <h1 style={{ margin: '5px 0 0 0', fontSize: '32px', fontWeight: '800' }}>Explosion Apparel</h1>
        <p style={{ margin: '5px 0 0 0', color: '#666' }}>Streetwear & Casual Apparel dari Pamulang, Tangerang Selatan.</p>
      </header>

      {/* Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        
        {/* Form Tambah Produk */}
        <div style={{ background: '#f9f9f9', padding: '24px', borderRadius: '12px', border: '1px solid #e5e5e5', height: 'fit-content' }}>
          <h2 style={{ marginTop: 0, fontSize: '18px' }}>Tambah Produk</h2>
          <p style={{ fontSize: '12px', color: '#666', marginTop: '-8px', marginBottom: '16px' }}>Data tersimpan langsung di database Postgres.</p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>Nama Produk *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Acid Wash Oversized Hoodie"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>Kategori</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              >
                <option value="T-Shirt">T-Shirt</option>
                <option value="Hoodie">Hoodie</option>
                <option value="Outerwear">Outerwear</option>
                <option value="Pants">Pants</option>
                <option value="Aksesoris">Aksesoris</option>
              </select>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>Harga (Rp) *</label>
              <input
                type="number"
                required
                placeholder="150000"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>Deskripsi Produk</label>
              <textarea
                rows={3}
                placeholder="Keterangan bahan, spesifikasi ukuran..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              style={{ width: '100%', padding: '12px', background: '#000', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              {submitting ? 'Menyimpan...' : 'Simpan Produk'}
            </button>
          </form>
        </div>

        {/* Daftar Produk */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ margin: 0, fontSize: '20px' }}>Daftar Produk</h2>
            <span style={{ fontSize: '13px', background: '#eee', padding: '4px 10px', borderRadius: '20px', fontWeight: '600' }}>
              {products.length} produk
            </span>
          </div>

          {loading ? (
            <p>Memuat data produk...</p>
          ) : products.length === 0 ? (
            <p style={{ color: '#888' }}>Belum ada produk tersimpan di database.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {products.map((item) => (
                <div key={item.id} style={{ border: '1px solid #e0e0e0', padding: '16px', borderRadius: '8px', background: '#fff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span style={{ fontSize: '11px', background: '#f0f0f0', padding: '2px 8px', borderRadius: '4px', fontWeight: '600' }}>
                        {item.category}
                      </span>
                      <h3 style={{ margin: '6px 0 4px 0', fontSize: '16px' }}>{item.name}</h3>
                      <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>{item.description || 'Tidak ada deskripsi.'}</p>
                    </div>
                    <span style={{ fontWeight: 'bold', fontSize: '15px' }}>{formatRupiah(item.price)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Mahasiswa & Quick Health Test */}
      <footer style={{ marginTop: '50px', paddingTop: '20px', borderTop: '1px solid #eaeaea', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: '#666' }}>
        <div>
          Dibuat oleh: <strong>Habibi Ramadhan</strong> | Tugas Cloud Computing PaaS Vercel
        </div>
        <div>
          <a href="/api/health" target="_blank" style={{ color: '#0070f3', textDecoration: 'none', fontWeight: '600' }}>
            Tes API /health &rarr;
          </a>
        </div>
      </footer>
    </div>
  );
}