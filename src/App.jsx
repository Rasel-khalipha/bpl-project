import { Suspense, useState } from "react";
import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Banner from "./components/banner/Banner";
import Players from "./components/players/Players";
import { ToastContainer } from "react-toastify";
import Footer from "./components/footer/Footer";

const fetchPlayer = async () => {
	const res = await fetch("/players.json");
	return res.json();
};

function App() {
	const playersPromise = fetchPlayer();
	const [coin, setCoin] = useState(20000000);
	return (
		<>
			<Navbar coin={coin} />
			<Banner />

			<Suspense
				fallback={<span className="loading loading-dots loading-xl"></span>}
			>
				<Players
					playersPromise={playersPromise}
					setCoin={setCoin}
					coin={coin}
				/>
			</Suspense>

			<Footer />

			<ToastContainer />
		</>
	);
}

export default App;
