import React from "react";
import footerLogo from "../../assets/logo-footer.png";
import { BsDot } from "react-icons/bs";
import SubscribeForm from "../subscribeForm/SubscribeForm";

const Footer = () => {
	return (
		<>
			<div className="bg-[#06091A] pt-60">
				<SubscribeForm />
				<div className="max-w-330 mx-auto pb-18 mt-10">
					<div className="flex justify-center items-center mb-16">
						<img src={footerLogo} alt="footer-logo" />
					</div>
					<div className="text-white">
						<footer className="footer sm:footer-horizontal place-items-center justify-between">
							<div className="w-62">
								<h3 className="mb-4 font-semibold text-lg">About Us</h3>
								<p>
									We are a passionate team dedicated to providing the best
									services to our customers.
								</p>
							</div>
							<nav>
								<h6 className="text-white mb-4">Quick Links</h6>
								<a className="link link-hover flex gap-2.5 items-center justify-center">
									<BsDot />
									Home
								</a>
								<a className="link link-hover flex gap-2.5 items-center justify-center">
									<BsDot />
									Services
								</a>
								<a className="link link-hover flex gap-2.5 items-center justify-center">
									<BsDot />
									About
								</a>
								<a className="link link-hover flex gap-2.5 items-center justify-center">
									<BsDot />
									Contact
								</a>
							</nav>

							<form className="self-end w-70">
								<h6 className="text-white mb-4">Subscribe</h6>
								<p className="font-normal text-base text-[#ffffff]/60 w-70 mb-5.25">
									Subscribe to our newsletter for the latest updates.
								</p>
								<fieldset className="w-80">
									<div className="join">
										<input
											type="text"
											placeholder="Enter Your Email"
											className="input input-bordered text-[#131313]/60 rounded-l-xl"
										/>
										<button
											className="btn bg-[linear-gradient(to_left,#FF69B4,#FAE251,#F8DE22)]
                                                    shadow-[0_4px_20px_rgba(255,200,0,0.4)]
                                                    hover:shadow-[0_6px_25px_rgba(255,200,0,0.6)]
                                                    transition duration-300 join-item rounded-r-xl"
										>
											Subscribe
										</button>
									</div>
								</fieldset>
							</form>
						</footer>
					</div>
				</div>
				<hr className="h-px border-[#ffffff]/15" />
				<div className="pt-8 pb-8 text-white">
					<p className="font-normal text-base text-center">
						&copy;2024 Your Company All Rights Reserved.
					</p>
				</div>
			</div>
		</>
	);
};

export default Footer;
