import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

// GET: Mengambil daftar produk dari database
export async function GET() {
  try {
    const result = await query('SELECT * FROM products ORDER BY id DESC');
    return NextResponse.json({ success: true, data: result.rows });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST: Menambah produk baru ke database
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, price, description, category } = body;

    if (!name || !price) {
      return NextResponse.json(
        { success: false, error: 'Nama produk dan harga wajib diisi.' },
        { status: 400 }
      );
    }

    const result = await query(
      'INSERT INTO products (name, price, description, category) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, parseFloat(price), description || '', category || 'T-Shirt']
    );

    return NextResponse.json({ success: true, data: result.rows[0] }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}