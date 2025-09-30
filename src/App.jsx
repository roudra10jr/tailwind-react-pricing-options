import { Suspense } from "react";
import "./App.css";
import DaisyNav from "./components/DaisyNav/DaisyNav";
import NavBar from "./NavBar/NavBar";
import PricingOptions from "./components/PricingOptions/PricingOptions";
import ResultChart from "./components/ResultChart/ResultChart";
import MarksChart from "./components/MarksChart/MarksChart";
import axios from "axios";

const pricingPromise = fetch("/pricingData.json").then((res) => res.json());

// using axios:
const marksPromise = axios("/marksData.json");

function App() {
	return (
		<>
			<header>
				<NavBar></NavBar>
				{/* <DaisyNav></DaisyNav> */}
			</header>

			<main>
				<Suspense
					fallback={
						<span className="loading loading-dots loading-lg"></span>
					}
				>
					<PricingOptions
						pricingPromise={pricingPromise}
					></PricingOptions>
				</Suspense>

				<Suspense
					fallback={
						<span className="loading loading-dots loading-lg"></span>
					}
				>
					<MarksChart marksPromise={marksPromise}></MarksChart>
				</Suspense>

				<ResultChart></ResultChart>
			</main>
		</>
	);
}

export default App;
