import React from "react";
import { FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#0b1d3a] text-white px-10 py-12 ">
      <div className="grid md:grid-cols-5 gap-8 border-b border-gray-700 pb-10">
        {/* Links Column 1 */}
        <div className="space-y-2">
          <p>Desktop app</p>
          <p>Mobile apps</p>
          <p>Plans</p>
          <p>Security</p>
          <p>Features</p>
        </div>

        {/* Links Column 2 */}
        <div className="space-y-2">
          <p>Pricing</p>
          <p>Blogs</p>
          <p>Case Studies</p>
          <p>Compliance</p>
        </div>

        {/* Links Column 3 */}
        <div className="space-y-2">
          <p>About</p>
          <p>FAQs</p>
          <p>Press Releases</p>
          <p>Media Kit</p>
          <p>Events</p>
        </div>

        {/* Links Column 4 */}
        <div className="space-y-2">
          <p>Developers</p>
          <p>Referrals</p>
          <p>Forum</p>
        </div>

        {/* Right Side Box */}
        <div className="bg-[#0f274f] p-5 rounded-lg">
          <h2 className="bg-red-600 text-white text-center py-2 rounded-md mb-4">
            Let’s Talk
          </h2>

          <div className="text-sm space-y-4">
            <div>
              <p className="font-semibold">Business Inquiries</p>
              <p className="text-gray-300">aramnvay962@gmail.com</p>
            </div>

            <div>
              <p className="font-semibold">PR or Media</p>
              <p className="text-gray-300">aramnvay962@gmail.com</p>
            </div>

            {/* Input */}
            <div className="flex mt-4">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="px-3 py-2 w-full rounded-l-md  text-white"
              />
              <button className="bg-red-600 px-4 rounded-r-md">SIGNUP</button>
            </div>
          </div>
        </div>
      </div>

      {/* Countries */}
      <div className="flex gap-10 py-6 border-b border-gray-700 text-center justify-center">
        <div>
         
          <p>Iran</p>
        </div>
        <div>
         
          <p>Bangladesh</p>
        </div>
        <div>
         
          <p>Germany</p>
        </div>
        <div>
          
          <p>Pakistan</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="flex flex-col md:flex-row justify-between items-center pt-6 text-sm">
        <p>2021 Copyright</p>

        <p className="my-3 md:my-0">Terms and Conditions | Privacy Policy</p>

        <div className="flex gap-4 text-lg">
          <FaFacebookF />
          <FaTwitter />
          <FaYoutube />
        </div>
      </div>
    </div>
  );
};

export default Footer;
