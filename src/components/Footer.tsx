import Image from "next/image";

function Footer() {
  return (
    <footer className=" flex flex-col items-center justify-center bg-gradient-to-r from-gray-50 via-white to-gray-50">
      {/* Upper side */}
      <div className="grid md:grid-cols-4 gap-8 px-10 py-14 w-full max-w-7xl">
        {/* Brand */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Panto Logo"
              width={50}
              height={50}
              className="object-contain"
            />
            <h2 className="text-2xl font-bold text-gray-800">Panto</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            The advantages of hiring a workspace with us is that it gives you
            comfortable service and all-around facilities.
          </p>
        </div>

        {/* Service */}
        <div>
          <h3 className="text-lg font-semibold text-[#F6973F] mb-3">Service</h3>
          <ul className="flex flex-col gap-2 text-gray-700">
            <li className="cursor-pointer hover:text-[#F6973F]">
              Email Marketing
            </li>
            <li className="cursor-pointer hover:text-[#F6973F]">Campaigns</li>
            <li className="cursor-pointer hover:text-[#F6973F]">Branding</li>
          </ul>
        </div>

        {/* Furniture */}
        <div>
          <h3 className="text-lg font-semibold text-[#F6973F] mb-3">
            Furniture
          </h3>
          <ul className="flex flex-col gap-2 text-gray-700">
            <li className="cursor-pointer hover:text-[#F6973F]">Beds</li>
            <li className="cursor-pointer hover:text-[#F6973F]">Chair</li>
            <li className="cursor-pointer hover:text-[#F6973F]">All</li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold text-[#F6973F] mb-3">
            Follow Us
          </h3>
          <ul className="flex flex-col gap-3 text-gray-700">
            {[
              { src: "/images/facebook.png", label: "Facebook" },
              { src: "/images/tiktok.png", label: "Tiktok" },
              { src: "/images/instagram.png", label: "Instagram" },
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2 cursor-pointer hover:text-[#F6973F]"
              >
                <Image src={item.src} alt={item.label} width={20} height={20} />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Lower side */}
      <div className="flex flex-col sm:flex-row items-center justify-between w-full border-t border-gray-200 shadow-inner px-10 py-5 text-sm text-gray-600 gap-3">
        <p>© 2025 Panto. All rights reserved.</p>
        <div className="flex gap-6">
          <p className="cursor-pointer hover:text-[#F6973F]">
            Terms & Conditions
          </p>
          <p className="cursor-pointer hover:text-[#F6973F]">Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
