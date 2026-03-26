import React from "react";
import logoImg from "../../assets/logo.png";
import dollarImg from "../../assets/dollar.png";

const Navbar = ({ coin }) => {
	return (
		<>
			<div className="navbar max-w-330 mx-auto">
				<div className="navbar-start">
					<a className="">
						<img className="w-15 h-15" src={logoImg} alt="logo" />
					</a>
				</div>
				<div className="navbar-end hidden lg:flex">
					<ul className="menu menu-horizontal font-semibold px-1 gap-5">
						<li>
							<a>Home</a>
						</li>
						<li>
							<a>Fixtures</a>
						</li>
						<li>
							<a>Teams</a>
						</li>
						<li>
							<a>Schedules</a>
						</li>
					</ul>

					<a className="btn">
						<span className="font-bold text-xl">{coin} Coin</span>
						<img src={dollarImg} alt="dollar" />
					</a>
				</div>
			</div>
		</>
	);
};

export default Navbar;
