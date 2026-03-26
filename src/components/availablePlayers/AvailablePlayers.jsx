import React from "react";
import Card from "../ui/card/Card";

const AvailablePlayers = ({
	players,
	setCoin,
	coin,
	selectedPlayers,
	setSelectedPlayers,
}) => {
	return (
		<>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{players.map((player) => {
					return (
						<Card
							key={player.playerId}
							player={player}
							setCoin={setCoin}
							coin={coin}
							selectedPlayers={selectedPlayers}
							setSelectedPlayers={setSelectedPlayers}
						/>
					);
				})}
			</div>
		</>
	);
};

export default AvailablePlayers;
