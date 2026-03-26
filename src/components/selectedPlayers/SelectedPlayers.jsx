import React from "react";
import PlayerCard from "../ui/playerCard/PlayerCard";

const SelectedPlayers = ({
	selectedPlayers,
	setSelectedPlayers,
	coin,
	setCoin,
}) => {
	console.log(selectedPlayers, "SelectedPlayers");

	const handleDelete = (player) => {
		const filteredPlayers = selectedPlayers.filter(
			(selectedPlayers) => selectedPlayers.name !== player.name,
		);
		setSelectedPlayers(filteredPlayers);
		setCoin(coin + player.biddingPrice);
	};
	return (
		<>
			<div className="space-y-5">
				{selectedPlayers.length === 0 ? (
					<div className="pt-36 pb-36 flex justify-center items-center flex-col">
						<h2 className="font-bold text-2xl text-[#131313]/60">
							No players selected yet
						</h2>
						<p className="font-normal text-base mt-5 text-[#131313]/60">
							Go to available tab to select players
						</p>
					</div>
				) : (
					selectedPlayers.map((player) => {
						return (
							<PlayerCard player = {player} handleDelete={handleDelete}/>
						);
					})
				)}
			</div>
		</>
	);
};

export default SelectedPlayers;
