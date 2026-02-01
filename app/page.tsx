import Image from "./app/public/Portfolioimage1-D4lplkW8.jpg";
import "./globals.css"

export default function Home() {
  return (
    <div className="flex flex-col content-start">
      <div className="flex items-center justify-center h-px-500 pt-16 pb-14  ">
        <img src="./app/public/Portfolioimage1-D4lplkW8.jpg" alt="" />
        <div className=" m-8 p-8 bg-gray-40 shadow-lg rounded-lg flex flex-col justify-center align-center">
          <strong className=" p-1 font-stretch-90% flex-1 z-20 text-[28px]">Hisamu Gomi💻</strong>
          <div className="flex-2, z-20">An aspiring developer wanting to make the world a better place with code </div>
        </div>
      </div>
        <div className="container mx-auto px-4"> &gt; Welcome to the portfolio site of Hisamu Gomi, a junior dev located in Tokyo🗼.
          Read through what I have been up to, Any questions shoot me an 
          <div className="group relative inline-block">
            <span className="italic cursor-help ml-2"> email!</span>
            <div className="invisible group-hover:visible absolute bottom-full mb-2 left-1/2 -translate-x-1/2 p-2 bg-black text-white text-xs rounded shadow-lg whitespace-nowrap">
            I build cool apps!
            </div>
        </div>

        <div className="relative inline-block">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg 
                 hover:bg-blue-700 
                 focus:outline-none focus:ring-2 focus:ring-blue-400
                 peer">
            Tap for Info 🔧
          </button>

          <div className="absolute z-10 hidden peer-focus:block mt-2 w-48 p-4 bg-white border border-gray-200 rounded-xl shadow-2xl">
            <p className="text-sm text-gray-700">
              <strong>Pro Tip:</strong> This works on mobile because tapping "focuses" the button!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
