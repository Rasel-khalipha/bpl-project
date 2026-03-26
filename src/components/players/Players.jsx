import { use, useState } from "react";
import AvailablePlayers from "../availablePlayers/AvailablePlayers";
import SelectedPlayers from "../selectedPlayers/SelectedPlayers";

const Players = ({ playersPromise, setCoin, coin }) => {
	const players = use(playersPromise);
	const [selectedType, setSelectedType] = useState("available");
	const [selectedPlayers, setSelectedPlayers] = useState([]);

	return (
		<>
			<div className="max-w-330 mx-auto mt-10 mb-94.5">
				<div className="flex justify-between items-center mb-5">
					{selectedType === "available" ? (
						<h2 className="font-bold text-[1.75rem] text-[#131313]">
							Available Players({players.length})
						</h2>
					) : (
						<h2 className="font-bold text-[1.75rem] text-[#131313]">
							Selected Players({selectedPlayers.length}/ {players.length})
						</h2>
					)}
					<div className="flex">
						<button
							onClick={() => setSelectedType("available")}
							className={`btn ${selectedType === "available" ? "bg-[#E7FE29]" : "btn-default"} rounded-r-none rounded-l-xl`}
						>
							Available ({players.length})
						</button>
						<button
							onClick={() => setSelectedType("selected")}
							className={`btn ${selectedType === "selected" ? "bg-[#E7FE29]" : "btn-default"} rounded-l-none rounded-r-xl`}
						>
							Selected ({selectedPlayers.length})
						</button>
					</div>
				</div>
				{selectedType === "available" ? (
					<AvailablePlayers
						players={players}
						setCoin={setCoin}
						coin={coin}
						selectedPlayers={selectedPlayers}
						setSelectedPlayers={setSelectedPlayers}
					/>
				) : (
					<SelectedPlayers
						selectedPlayers={selectedPlayers}
						setSelectedPlayers={setSelectedPlayers}
						coin={coin}
						setCoin={setCoin}
					/>
				)}
			</div>
		</>
	);
};

export default Players;
