import A_Href from "./components/A_Href";
import H1_Location from "./components/H1_Location";
import H1_Stay from "./components/H1_Stay";
import Img1 from "./components/Img1";
import Img2 from "./components/Img2";
import Img3 from "./components/Img3";
import Img_arrow from "./components/Img_arrow";

import Input from "./components/Input";
import P_Fylo from "./components/P_Fylo";
import P_Location from "./components/P_Location";
import P_Securely from "./components/P_Securely";
import Ul from "./components/Ul";
import Img4 from "./components/Img4";
import P_Fylo2 from "./components/P_Fylo2";
import Img5 from "./components/Img5";
import Strong from "./components/Strong";
import P_Ceo from "./components/P_Ceo";
import H3 from "./components/H3";
import P_Lorem from "./components/P_Lorem";
import Input2 from "./components/Input2";
import Button from "./components/Button";
import Img6 from "./components/Img6";
import Img7 from "./components/Img7";
import A_Href2 from "./components/A_Href2";
import Img8 from "./components/Img8";
import Ul2 from "./components/Ul2";

export default function Page() {
  return (
    <main className="font-sans bg-gray-300 text-center">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-12 py-4">
        <div>
          <Img1 src="\logo.svg" alt="logo" className="w-20" />
        </div>
        <Ul className="flex gap-6 list-none">
          <li><a href="#" className="text-black text-base">Features</a></li>
          <li><a href="#" className="text-black text-base">Team</a></li>
          <li><a href="#" className="text-black text-base">Sign In</a></li>
        </Ul>
      </nav>

      {/* Hero Section */}
      <section className="max-w-xl mx-auto px-5 py-12">
        <Img2 src="/illustration-1.svg" alt="illustration-1" className="w-full max-w-md mx-auto mb-6" />
        <H1_Location className="text-lg font-bold mb-3">
          all your files in one secure location, accessible anywhere.
        </H1_Location>
        <P_Fylo className="text-gray-600 text-base">
          Fylo stores your most important files in one secure location. 
          Access them wherever you need, share and collaborate with friends, 
          family, and co-workers.
        </P_Fylo>

        <div className="flex flex-col gap-3 mt-5">
          <Input type="email" placeholder="email@example.com " className="p-3 border border-gray-500 rounded-md w-full text-black " />
          <button className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
            Get Started
          </button>
        </div>
      </section>

      {/* Hero 2 */}
      <section className="max-w-xl mx-auto px-5 py-12">
        <Img3 src="/illustration-2.svg" alt="illustration-2" className="w-full max-w-md mx-auto mb-3" />
        <H1_Stay className="text-lg font-bold mb-3">
          Stay productive, wherever you are
        </H1_Stay>
        <P_Location className="text-gray-600 text-base mb-2">
          Never let location be an issue when accessing your files. Fylo
          has you covered for all of your file storage needs.
        </P_Location>
        <P_Securely className="text-gray-600 text-base">
          Securely share files and folders with friends, family and colleagues for
          live collaboration. No email required!
        </P_Securely>

        <div className="flex items-center gap-2 text-green-600 mt-4">
          <A_Href href="#" className="underline">See how Fylo works</A_Href>
          <Img_arrow src="\icon-arrow.svg" alt="arrow" className="w-5" />
        </div>
      </section>

      {/* Testimonial */}
      <section className="flex justify-center px-5 py-12">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-xl text-left">
          <Img4 src="/icon-quotes.svg" alt="quote" className="mb-4 w-8" />
          <P_Fylo2 className="text-gray-800 text-base mb-6">
            Fylo has improved our team productivity by an order of
            magnitude. Since making the switch, our team has
            become a well-oiled collaboration machine.
          </P_Fylo2>
          <div className="flex items-center gap-3">
            <Img5 src="/avatar-testimonial.jpg" alt="Kyle Burton" className="w-10 h-10 rounded-full" />
            <div>
              <Strong className="block">Kyle Burton</Strong>
              <P_Ceo className="text-gray-500 text-sm">Founder & CEO, Huddle</P_Ceo>
            </div>
          </div>
        </div>
      </section>

      {/* Get Section */}
      <section className="bg-[#585989] max-w-xl mx-auto px-8 py-12 text-white rounded-lg">
        <H3 className="text-xl font-bold mb-4">Get early access today</H3>
        <P_Lorem className="text-sm leading-relaxed">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          Soluta quasi ea dolorum ut beatae ad sunt adipisci numquam possimus inventore!
        </P_Lorem>

        <div className="flex flex-col gap-3 mt-5">
          <Input2 type="email" placeholder="email@example.com" className="p-3 border border-gray-300 rounded-md w-full text-black" />
          <Button className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
            Get Started For Free
          </Button>
        </div>
      </section>

      {/* Footer */}
      <section className="bg-[#0b1523] text-white mt-10 px-8 py-12 text-left max-w-xl mx-auto rounded-lg">
        <div className="mb-6">
          <Img6 src="/logo.svg" alt="logo" className="w-24" />
        </div>
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Img7 src="/icon-phone.svg" alt="phone" className="w-5" />
            <A_Href2 href="#" className="text-white">Phone: +1-543-123-4567</A_Href2>
          </div>
          <div className="flex items-center gap-2">
            <Img8 src="/icon-email.svg" alt="email" className="w-5" />
            <a href="mailto:example@fylo.com" className="text-white">example@fylo.com</a>
          </div>
        </div>
        <Ul2 className="grid grid-cols-2 gap-2 list-none">
          <li><a href="#" className="hover:underline">About Us</a></li>
          <li><a href="#" className="hover:underline">Jobs</a></li>
          <li><a href="#" className="hover:underline">Press</a></li>
          <li><a href="#" className="hover:underline">Blog</a></li>
          <li><a href="#" className="hover:underline">Contact Us</a></li>
          <li><a href="#" className="hover:underline">Terms</a></li>
          <li><a href="#" className="hover:underline">Privacy</a></li>
        </Ul2>
      </section>
    </main>
  );
}
