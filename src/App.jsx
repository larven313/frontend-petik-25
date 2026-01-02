import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Profile from "./components/Profile/Profile";

function App() {
  const a = 10;
  const b = 20;
  console.log(a + b);

  return (
    <>
      <Header />
      <h1>To-do List :</h1>
      <ol>
        <li>Mengerjakan tugas front end</li>
        <li>Mempelajari tutorial react js</li>
        <li>Murojaah</li>
      </ol>
      <Profile nama="Ucup" alamat={"Bandung"} umur={17} />
      <Profile nama="Bambang" alamat={"Depok"} umur={18} />
      <img src="https://picsum.photos/200/300" alt="gambar" />
      <Footer nama="Bambang" />
    </>
  );
}

export default App;
