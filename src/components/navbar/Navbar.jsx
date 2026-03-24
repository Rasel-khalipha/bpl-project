import React from "react";
import logoImg from "../../assets/logo.png";
import dollarImg from "../../assets/dollar.png";

const Navbar = () => {
	return (
		<>
			<div className="navbar max-w-330 mx-auto">
				<div className="flex-1">
					<a className="">
						<img className="w-15 h-15" src={logoImg} alt="logo" />
					</a>
				</div>
				<div className="flex place-items-center gap-2">
					<span className="font-bold text-xl">0</span>
					<span className="font-bold text-xl">Coin</span>
					<img src={dollarImg} alt="dollar" />
				</div>
			</div>
		</>
	);
};

export default Navbar;
