import React from "react";
import bgImg from "../../assets/bg-shadow.png";

const SubscribeForm = () => {
	return (
		<>
			<div className="max-w-330 h-96 mx-auto flex justify-center items-center border-2 border-white bg-[#ffffff]/15 rounded-3xl p-6 -mt-120">
				<div className="hero mx-auto h-84 bg-[#ffffff] rounded-3xl">
					<div className="rounded-3xl">
						<img
							className="rounded-3xl w-330 h-84"
							src={bgImg}
							alt="bg-shadow"
						/>
					</div>
					<div className="hero-content text-neutral-content text-center flex-col">
						<h2 className="font-bold text-[2rem] text-[#131313]">
							Subscribe to our Newsletter
						</h2>
						<p className="font-medium text-[20px] text-[#131313]/70 mb-6">
							Get the latest updates and news right in your inbox!
						</p>
						<form>
							<fieldset className="flex">
								<div className="">
									<input
										type="text"
										placeholder="Enter Your Email"
										className="input input-bordered text-[#131313]/60 rounded-xl w-100 mr-5"
									/>
									<button
										className="btn bg-[linear-gradient(to_right,#FF69B4,#FAE251,#F8DE22)]
                                                    shadow-[0_4px_20px_rgba(255,200,0,0.4)]
                                                    hover:shadow-[0_6px_25px_rgba(255,200,0,0.6)]
                                                    transition duration-300 rounded-xl font-bold text-base"
									>
										Subscribe
									</button>
								</div>
							</fieldset>
						</form>
					</div>
				</div>
			</div>
		</>
	);
};

export default SubscribeForm;
