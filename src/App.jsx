import { Route, Routes } from "react-router-dom";
import "./App.css";
import Kategori from "./pages/Kategori/Kategori";
import DashboardLayout from "./pages/DashboardLayout/DashboardLayout";
import AddKategori from "./pages/Kategori/AddKategori";
import Produk from "./pages/Produk/Produk";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<h1>Hello World</h1>} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route element={<h1>Dashboard</h1>} />
          {/* Pesanan */}
          <Route path="/dashboard/pesanan" element={<h1>pesanan</h1>} />

          {/* Produk */}
          <Route path="/dashboard/produk" element={<Produk />} />
          <Route
            path="/dashboard/produk/add"
            element={<h1>Tambah Produk</h1>}
          />
          <Route path="/dashboard/produk/edit" element={<h1>Edit Produk</h1>} />

          {/* Jenis Produk */}
          <Route path="/dashboard/kategori" element={<Kategori />} />
          <Route path="/dashboard/kategori/add" element={<AddKategori />} />

          {/* Pelanggan */}
          <Route path="/dashboard/pelanggan" element={<h1>pelanggan</h1>} />

          {/* Kartu */}
          <Route path="/dashboard/kartu" element={<h1>kartu</h1>} />

          {/* Users */}
          <Route path="/dashboard/users" element={<h1>users</h1>} />

          {/* History */}
          <Route path="/dashboard/history" element={<h1>history</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
