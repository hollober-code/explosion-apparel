'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: 'T-Shirt'
  });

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

  const filteredProducts = products.filter(p => {
    const matchesCat = filterCategory === 'All' || p.category === filterCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const categoryColors = {
    'T-Shirt': '#3b82f6',
    'Hoodie': '#8b5cf6',
    'Outerwear': '#ec4899',
    'Pants': '#10b981',
    'Aksesoris': '#f59e0b'
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
      
      {/* Top Banner Header */}
      <header style={{ 
        background: 'linear-gradient(135deg, #111827 0%, #1f2937 100%)', 
        padding: '30px', 
        borderRadius: '16px', 
        border: '1px solid #374151',
        marginBottom: '32px',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          <div>
            <div style={{ display: 'inline-block', background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '8px', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
              PAAS VERCEL DEPLOYMENT
            </div>
            <h1 style={{ fontSize: '32px', fontWeight: '900', letterSpacing: '-0.5px', color: '#fff' }}>EXPLOSION APPAREL</h1>
            <p style={{ color: '#9ca3af', fontSize: '14px', marginTop: '4px' }}>Katalog Produk UMKM Fashion & Streetwear Pamulang</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a 
              href="/api/health" 
              target="_blank" 
              style={{ 
                background: '#10b981', 
                color: '#064e3b', 
                padding: '10px 18px', 
                borderRadius: '8px', 
                fontWeight: 'bold', 
                fontSize: '13px', 
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#047857' }}></span>
              Status API /health
            </a>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
        
        {/* Form Panel */}
        <div>
          <div style={{ 
            background: '#111827', 
            padding: '24px', 
            borderRadius: '16px', 
            border: '1px solid #1f2937',
            position: 'sticky',
            top: '20px'
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px', color: '#f9fafb' }}>Tambah Produk</h2>
            <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '20px' }}>Tersimpan otomatis di database Postgres</p>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#d1d5db', marginBottom: '6px' }}>Nama Produk *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Heavyweight Boxy Tee"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#1f2937', border: '1px solid #374151', color: '#fff', fontSize: '14px' }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#d1d5db', marginBottom: '6px' }}>Kategori</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#1f2937', border: '1px solid #374151', color: '#fff', fontSize: '14px' }}
                >
                  <option value="T-Shirt">T-Shirt</option>
                  <option value="Hoodie">Hoodie</option>
                  <option value="Outerwear">Outerwear</option>
                  <option value="Pants">Pants</option>
                  <option value="Aksesoris">Aksesoris</option>
                </select>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#d1d5db', marginBottom: '6px' }}>Harga (Rp) *</label>
                <input
                  type="number"
                  required
                  placeholder="185000"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#1f2937', border: '1px solid #374151', color: '#fff', fontSize: '14px' }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#d1d5db', marginBottom: '6px' }}>Deskripsi Produk</label>
                <textarea
                  rows={3}
                  placeholder="Spesifikasi bahan, ukuran, detail desain..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#1f2937', border: '1px solid #374151', color: '#fff', fontSize: '14px', resize: 'vertical' }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                style={{ 
                  width: '100%', 
                  padding: '12px', 
                  background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)', 
                  color: '#fff', 
                  border: 'none', 
                  borderRadius: '8px', 
                  fontWeight: 'bold', 
                  fontSize: '14px',
                  cursor: 'pointer' 
                }}
              >
                {submitting ? 'Menyimpan...' : '+ Simpan ke Database'}
              </button>
            </form>
          </div>
        </div>

        {/* Product List Panel */}
        <div>
          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '12px', flexWrap: 'wrap' }}>
            <input 
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: '8px', background: '#111827', border: '1px solid #1f2937', color: '#fff', fontSize: '13px', minWidth: '200px' }}
            />
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {['All', 'T-Shirt', 'Hoodie', 'Outerwear', 'Pants'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '600',
                    border: '1px solid #374151',
                    background: filterCategory === cat ? '#2563eb' : '#111827',
                    color: filterCategory === cat ? '#fff' : '#9ca3af',
                    cursor: 'pointer'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          {loading ? (
            <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px' }}>Memuat data produk...</p>
          ) : filteredProducts.length === 0 ? (
            <div style={{ background: '#111827', padding: '40px', borderRadius: '12px', textAlign: 'center', border: '1px solid #1f2937' }}>
              <p style={{ color: '#9ca3af', fontSize: '14px' }}>Belum ada produk dalam database.</p>
              <p style={{ color: '#6b7280', fontSize: '12px', marginTop: '6px' }}>Silakan isi form di sebelah kiri untuk menambah produk baru.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
              {filteredProducts.map((item) => (
                <div 
                  key={item.id} 
                  style={{ 
                    background: '#111827', 
                    padding: '20px', 
                    borderRadius: '12px', 
                    border: '1px solid #1f2937',
                    display: 'flex',
                    flexDirection: 'column',
                    justify: 'space-between'
                  }}
                >
                  <div>
                    <span style={{ 
                      fontSize: '10px', 
                      fontWeight: '800', 
                      letterSpacing: '0.5px',
                      padding: '3px 8px', 
                      borderRadius: '4px', 
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: categoryColors[item.category] || '#9ca3af',
                      border: `1px solid ${categoryColors[item.category] || '#374151'}`
                    }}>
                      {item.category.toUpperCase()}
                    </span>
                    <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#fff', margin: '10px 0 6px 0' }}>{item.name}</h3>
                    <p style={{ fontSize: '12px', color: '#9ca3af', lineHeight: '1.4' }}>{item.description || 'Tidak ada deskripsi.'}</p>
                  </div>
                  <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #1f2937', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '16px', fontWeight: '800', color: '#60a5fa' }}>{formatRupiah(item.price)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ 
        marginTop: '60px', 
        paddingTop: '20px', 
        borderTop: '1px solid #1f2937', 
        display: 'flex', 
        justify: 'space-between', 
        alignItems: 'center', 
        fontSize: '12px', 
        color: '#6b7280',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <div>
        Dibuat oleh: <strong style={{ color: '#d1d5db' }}>Habibi Ramadhan (241011700429)</strong> | Tugas Cloud Computing PaaS Vercel
        </div>
        <div style={{ background: '#111827', padding: '6px 12px', borderRadius: '6px', border: '1px solid #1f2937' }}>
          Database: <span style={{ color: '#10b981', fontWeight: 'bold' }}>Postgres Connected</span>
        </div>
      </footer>

    </div>
  );
}