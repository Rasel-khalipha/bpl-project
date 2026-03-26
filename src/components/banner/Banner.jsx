import React from "react";
import bgImg from "../../assets/bg-shadow.png";
import bannerMain from "../../assets/banner-main.png";

const Banner = () => {
	return (
		<>
			<div className="hero max-w-330 mx-auto bg-[#131313] mt-6 rounded-3xl">
				<div className="rounded-3xl">
					<img className="rounded-3xl" src={bgImg} alt="bg-shadow" />
				</div>
				<div className="hero-content text-neutral-content text-center">
					<div className="">
						<img className="mx-auto mb-6" src={bannerMain} alt="banner-main" />
						<h1 className="mb-5 text-[2.5rem] font-bold">
							Assemble Your Ultimate Dream 11 Cricket Team
						</h1>
						<p className="mb-5 font-medium text-[rgba(255,255,255)]/70">
							Beyond Boundaries Beyond Limits
						</p>
						<div className="border-2 border-[#E2F701] bg-[#e2f701]/10 w-48 py-2 mx-auto rounded-xl">
							<button className="btn bg-[#E2F701] text-black hover:bg-[#c6d801] outline-none shadow-[inset_4px_4px_20px_0px_rgba(rgba(19,19,19,.3) px-8 rounded-xl font-bold">
								Claim Free Credit
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Banner;
