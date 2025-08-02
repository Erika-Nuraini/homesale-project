import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DetailRumah.css';

function DetailRumah() {
  const { index } = useParams();
  const navigate = useNavigate();
  const dataRumah = JSON.parse(localStorage.getItem('dataRumah')) || [];
  const rumah = dataRumah[parseInt(index)];

  if (!rumah) {
    return <p>Data tidak ditemukan.</p>;
  }

  return (
    <div>
      {/* Judul dan deskripsi di luar kotak */}
      <div className="page-header">
        <h2>Detail data rumah</h2>
      </div>

      <div className=''>
        <h4>Tambahkan Data</h4>
        <p>Tambahkan data untuk menampilkan informasi rumah</p>
      </div>
      {/* Kotak utama */}
      <div className="detail-container hover-box">
        <button onClick={() => navigate('/data-tabel')}>Kembali</button>

        <div className="field-group">
          <label>Masukkan gambar card</label>
          <div className="field-card">
            {rumah.gambar && (
              <img
                src={rumah.gambar}
                alt="Card"
                style={{ width: '100%', borderRadius: '6px' }}
              />
            )}
          </div>
        </div>

        <div className="field-group">
          <label>Masukkan gambar detail</label>
          <div className="image-grid field-detail">
            {rumah.gambarDetail &&
              rumah.gambarDetail.split(',').map((src, i) => (
                <img key={i} src={src} alt={`Detail ${i}`} />
              ))}
          </div>
        </div>

        <div className="field-group">
          <label>Spesifikasi</label>
          <textarea readOnly value={rumah.spesifikasi} />
        </div>
        <div className="field-group">
          <label>Fasilitas</label>
          <textarea readOnly value={rumah.fasilitas} />
        </div>
        <div className="field-group">
          <label>Lokasi</label>
          <input type="text" readOnly value={rumah.lokasi} />
        </div>
        <div className="field-group">
          <label>Tipe rumah</label>
          <input type="text" readOnly value={rumah.tipe} />
        </div>
        <div className="field-group">
          <label>Harga</label>
          <input type="text" readOnly value={rumah.harga} />
        </div>

        <button onClick={() => navigate(`/input-data?edit=${index}`)} className="btn-edit">
          Edit
        </button>
      </div> 

    </div> 
  );
}

export default DetailRumah;
