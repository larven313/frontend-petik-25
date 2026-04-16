import { Route, Routes } from "react-router-dom";
import "./App.css";
import Kategori from "./pages/Kategori/Kategori";
import DashboardLayout from "./pages/DashboardLayout/DashboardLayout";
import AddKategori from "./pages/Kategori/AddKategori";
import Produk from "./pages/Produk/Produk";
import EditKategori from "./pages/Kategori/EditKategori";
import AddProduk from "./pages/Produk/AddProduk";
import Dashboard from "./pages/Dashboard/Dashboard";
import Users from "./pages/Users/Users";
import AddUser from "./pages/Users/AddUser";
import Login from "./pages/Login/Login";
import LandingPage from "./pages/LandingPage/LandingPage";
import Checkout from "./pages/Checkout/Checkout";
import CheckoutSelesai from "./pages/Checkout/CheckoutSelesai";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/checkout/:uuid" element={<Checkout />} />
        <Route path="/checkout/selesai" element={<CheckoutSelesai />} />
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          {/* Pesanan */}
          <Route path="/dashboard/pesanan" element={<h1>pesanan</h1>} />

          {/* Produk */}
          <Route path="/dashboard/produk" element={<Produk />} />
          <Route path="/dashboard/produk/add" element={<AddProduk />} />
          <Route path="/dashboard/produk/edit" element={<h1>Edit Produk</h1>} />

          {/* Jenis Produk */}
          <Route path="/dashboard/kategori" element={<Kategori />} />
          <Route path="/dashboard/kategori/add" element={<AddKategori />} />
          <Route
            path="/dashboard/kategori/edit/:uuid"
            element={<EditKategori />}
          />

          {/* Pelanggan */}
          <Route path="/dashboard/pelanggan" element={<h1>pelanggan</h1>} />

          {/* Kartu */}
          <Route path="/dashboard/kartu" element={<h1>kartu</h1>} />

          {/* Users */}
          <Route path="/dashboard/users" element={<Users />} />
          <Route path="/dashboard/users/add" element={<AddUser />} />

          {/* History */}
          <Route path="/dashboard/history" element={<h1>history</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
