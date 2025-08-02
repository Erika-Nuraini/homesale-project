import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './inputData.css';
import Navbar from '../navbar/navbar';

const InputData = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editIndex = searchParams.get('edit');

  const [formData, setFormData] = useState({
    gambar: null,
    gambarDetail: null,
    spesifikasi: '',
    fasilitas: '',
    lokasi: '',
    tipe: '',
    harga: ''
  });

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (editIndex != null) {
      const semua = JSON.parse(localStorage.getItem('dataRumah')) || [];
      const curr = semua[parseInt(editIndex)];
      if (curr) {
        setFormData({
          gambar: null,
          gambarDetail: null,
          spesifikasi: curr.spesifikasi || '',
          fasilitas: curr.fasilitas || '',
          lokasi: curr.lokasi || '',
          tipe: curr.tipe || '',
          harga: curr.harga || ''
        });
      }
    }
  }, [editIndex]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSimpan = (e) => {
    e.preventDefault();
    const semua = JSON.parse(localStorage.getItem('dataRumah')) || [];

    const objBaru = {
      gambar: formData.gambar
        ? URL.createObjectURL(formData.gambar)
        : (editIndex != null && semua[editIndex]?.gambar) || '',
      gambarDetail: formData.gambarDetail
        ? URL.createObjectURL(formData.gambarDetail)
        : (editIndex != null && semua[editIndex]?.gambarDetail) || '',
      spesifikasi: formData.spesifikasi,
      fasilitas: formData.fasilitas,
      lokasi: formData.lokasi,
      tipe: formData.tipe,
      harga: formData.harga
    };

    let updated;
    if (editIndex != null) {
      updated = [...semua];
      updated[parseInt(editIndex)] = objBaru;
    } else {
      updated = [...semua, objBaru];
    }

    localStorage.setItem('dataRumah', JSON.stringify(updated));
    setShowModal(true);
  };

  return (
    <div>
      <Navbar />
      <div className="input-container">
        <h2 className="judul-form">
          {editIndex != null ? 'Edit Data Rumah' : 'Input Data Rumah'}
        </h2>
        <div className="form-box">
          <div className="form-info">
          <h3>Tambahkan Data</h3>
          <p>Tambahkan data untuk menampilkan informasi rumah</p>
          </div>
          <form id="form-rumah" onSubmit={handleSimpan}>
            {showModal && (
              <div className="overlay">
                <div className="modal">
                  <p>
                    Data berhasil {editIndex != null ? 'diupdate' : 'disimpan'}
                  </p>
                  <div className="modal-buttons">
                    <button
                      type="button"
                      onClick={() => navigate('/data-tabel')}
                      className="btn ok"
                    >
                      Ok
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="btn batal"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              </div>
            )}


            {/* Gambar Card */}
            <label>Masukkan gambar card</label>
            <div className="file-input-wrapper">
              <input type="file" name="gambar" onChange={handleChange} />
            </div>

            {/* Gambar Detail */}
            <label>Masukkan gambar detail</label>
            <div className="file-input-wrapper">
              <input
                type="file"
                name="gambarDetail"
                onChange={handleChange}
                multiple={false}
              />
            </div>

            {/* Spesifikasi */}
            <label>Spesifikasi</label>
            <div className="text-input-wrapper">
              <input
                type="text"
                name="spesifikasi"
                value={formData.spesifikasi}
                onChange={handleChange}
                placeholder="Masukkan spesifikasi"
              />
            </div>

            {/* Fasilitas */}
            <label>Fasilitas</label>
            <div className="text-input-wrapper">
              <input
                type="text"
                name="fasilitas"
                value={formData.fasilitas}
                onChange={handleChange}
                placeholder="Masukkan fasilitas"
              />
            </div>

            {/* Lokasi */}
            <label>Lokasi</label>
            <div className="text-input-wrapper">
              <input
                type="text"
                name="lokasi"
                value={formData.lokasi}
                onChange={handleChange}
                placeholder="Masukkan lokasi"
              />
            </div>

            {/* Tipe Rumah */}
            <label>Tipe rumah</label>
            <div className="text-input-wrapper">
              <select
                name="tipe"
                value={formData.tipe}
                onChange={handleChange}>
                <option value="">Masukkan tipe rumah</option>
                <option value="Modern">Rumah Minimalis</option>
                <option value="Classic">Rumah Modern</option>
                <option value="Minimalis">Rumah Klasik</option>
                <option value="Industrial">Rumah Skandinavia</option>
                <option value="Mediterania">Rumah Industrial</option>
                <option value="Skandinavia">Rumah Kontemporer</option>
                <option value="Tropis">Rumah American Style</option>
              </select>
            </div>

            {/* Harga */}
            <label>Harga</label>
            <div className="text-input-wrapper">
              <input
                type="text"
                name="harga"
                value={formData.harga}
                onChange={handleChange}
                placeholder="Masukkan harga"
              />
            </div>

            <div className="button-group">
              <button type="submit" className="btn simpan">
                {editIndex != null ? 'Update' : 'Simpan'}
              </button>
              <button
                type="button"
                className="btn lihat"
                onClick={() => navigate('/data-tabel')}
              >
                Lihat Data
              </button>
              <button
                type="button"
                className="btn reset"
                onClick={() =>
                  setFormData({
                    gambar: null,
                    gambarDetail: null,
                    spesifikasi: '',
                    fasilitas: '',
                    lokasi: '',
                    tipe: '',
                    harga: ''
                  })
                }
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default InputData;
