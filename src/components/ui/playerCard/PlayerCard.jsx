import React from "react";
import { MdDelete } from "react-icons/md";
import { FaUser } from "react-icons/fa";

const PlayerCard = ({ player, handleDelete }) => {
	return (
		<>
			<div
				key={player.playerId}
				className="flex justify-between border border-[#131313]/10 p-6 rounded-2xl"
			>
				<div className="flex items-center gap-5">
					<img
						className="w-18 h-20 rounded-2xl"
						src={player.image}
						alt={player.name}
					/>
					<div className="space-y-3">
						<h2 className="font-semibold text-2xl flex items-center gap-2.5">
							<FaUser />
							{player.name}
						</h2>
						<p className="font-normal text-base text-[#131313]/60">
							{player.role}
						</p>
					</div>
				</div>
				<button
					className="text-[#F14749] cursor-pointer"
					onClick={() => handleDelete(player)}
				>
					<MdDelete />
				</button>
			</div>
		</>
	);
};

export default PlayerCard;
