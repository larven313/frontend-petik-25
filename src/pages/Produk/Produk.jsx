import axiosInstance from "../../utils/axiosInstance.jsx";
import { useEffect, useState } from "react";
import { NavLink, useOutletContext } from "react-router-dom";

const Produk = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();

  useEffect(() => {
    getProducts();
    getProductCategories();
  }, []);

  const getProducts = async () => {
    try {
      const result = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/produk`,
      );
      setProducts(result.data.data);
      //   console.log(products);
    } catch (error) {
      console.log(error);
    }
  };

  const getProductCategories = async () => {
    try {
      const result = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/jenis-produk`,
      );
      setCategories(result.data.data);
      console.log(result);
    } catch (error) {
      console.log(error);
    }
  };

  const categoryName = (jenis_produk_id) => {
    const category = categories.find((c) => c.id === jenis_produk_id);
    return category ? category.nama : "-";
  };

  const filteredData = products.filter((product) => {
    return product.nama_barang?.toLowerCase().includes(search.toLowerCase());
  });

  const ITEMS_PER_PAGE = 10;
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // slice(mulai, selesai)
  const handleDelete = async (uuid) => {
    const msg = window.confirm("Yakin ingin menghapus produk ini?");
    if (!msg) return;
    try {
      await axiosInstance.delete(
        `${import.meta.env.VITE_API_URL}/produk/${uuid}`,
      );
      getProducts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="produk-header">
        <h3>Daftar produk</h3>
        <NavLink to="/dashboard/produk/add">Tambah produk</NavLink>
      </div>

      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Stok</th>
              <th>Min Stok</th>
              <th>Harga</th>
              <th>Kategori</th>
              <th>Gambar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((product, index) => (
              <tr key={index}>
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{product.nama_barang}</td>
                <td>{product.stok}</td>
                <td>{product.min_stok}</td>
                <td>Rp {product.harga.toLocaleString("id-ID")}</td>
                {/* <td>{categories[product.jenis_produk_id - 1].nama}</td> */}
                <td>{categoryName(product.jenis_produk_id)}</td>
                <td>
                  <img src={product.url} alt="gambar" width={120} />
                </td>
                <td>
                  <button>Edit</button>
                  <button onClick={() => handleDelete(product.uuid)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* PAGINATION */}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn-page"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            &laquo; Prev
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              className="btn-page"
              disabled={currentPage === i + 1}
              key={i}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="btn-page"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            &raquo; Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Produk;
