import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { toast } from "react-toastify";

const Card = ({
	player,
	setCoin,
	coin,
	selectedPlayers,
	setSelectedPlayers,
}) => {
	const [isSelected, setIsSelected] = useState(false);

	const handleChoosePlayer = () => {
		const newCoin = coin - player.biddingPrice;

		if (newCoin >= 0) {
			setCoin(coin - player.biddingPrice);
		} else {
			toast.error("Not enough coin to purchase this player");
			return;
		}

		toast.success(`${player.name} is Selected`);
		setIsSelected(true);
		setSelectedPlayers([...selectedPlayers, player]);
	};

	return (
		<>
			<div className="card border border-[#131313]/10 p-6 rounded-3xl">
				<figure>
					<img
						className="rounded-3xl h-50"
						src={player.image}
						alt={player.name}
					/>
				</figure>
				<div className="card-body pt-6 px-0">
					<h2 className="card-title">
						<FaUser />
						{player.name}
					</h2>
					<div className="flex justify-between items-center">
						<p className="flex gap-2 items-center text-[#131313]/50">
							<img className="w-7 h-5" src={player.flag} alt="" />
							{player.country}
						</p>
						<button className="btn btn-default text-[#131313]/50">
							{player.role}
						</button>
					</div>
					<div className="divider mt-0 mb-0"></div>
					<h3 className="font-bold text-base text-[#131313]">
						Rating ({player.rating})
					</h3>
					<div className="grid grid-cols-2 justify-between items-center">
						<h3 className="font-bold text-base text-[#131313]">Batting Type</h3>
						<p className="text-right">{player.battingType}</p>
					</div>
					<div className="grid grid-cols-2 justify-between items-center">
						<h3 className="font-bold text-base text-[#131313]">Bowling Type</h3>
						<p className="text-right">{player.bowlingType}</p>
					</div>
					<div className="grid grid-cols-2 justify-between items-center">
						<h3 className="font-bold text-base text-[#131313]">
							Price: <span>$</span>
							<span>{player.biddingPrice}</span>
						</h3>
						<button
							className="btn btn-default text-[#131313] w-35 justify-self-end"
							onClick={handleChoosePlayer}
							disabled={isSelected}
						>
							{isSelected ? "Selected" : "Choose Player"}
						</button>
					</div>
				</div>
			</div>
		</>
	);
};

export default Card;
