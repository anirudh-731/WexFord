import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-center items-center gap-5 text-white h-[41vh] px-5 md:px-0 text-xs md:text-base">
        <div className="font-bold md:text-[46px] text-3xl items-center ">WexFord - Fund With Coffee</div>
        <div className="flex flex-col gap-2 justify-center items-center">
        <p className="text-center md:text-left">
           Wexford is more than a crowdfunding platform — it's where creators turn passion into power, with direct support from their biggest fans.
        </p>
        <p className="text-center md:text-left">
           Build your community, unlock opportunities, and let your audience invest in your journey with every coffee they buy.
        </p>
        </div>
        <div className="flex gap-5 mt-[7px]">
          <Link href={"/login"}>
            <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
              <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                Start Now 
              </span>
            </button>
          </Link>
          <Link href={"/about"}>
            <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
              <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                Read More
              </span>
            </button>
          </Link>
        </div>
      </div>

      {/* line */}
      <div className="bg-white h-[2px] opacity-10"></div>

      <div className="text-white container mx-auto pb-14 pt-[38px] px-10">
        <h2 className="text-center font-bold text-3xl mb-8"> Empowered by Your Community</h2>
        <div className="flex justify-around gap-5">
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <Image
              src="/man.gif"
              alt="Fund yourself"
              width={88}
              height={88}
              unoptimized
              className="bg-slate-400 rounded-full p-3 text-black"
            />

            <p className="font-bold text-center">Empower your journey</p>
            <p className="text-center">Your fans are ready to uplift you</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <Image
              src="/group.gif"
              alt="Fund yourself"
              width={88}
              height={88}
              unoptimized
              className="bg-slate-400 rounded-full p-3 text-black"
            />
            <p className="font-bold text-center">Supporters wish to contribute</p>
            <p className="text-center">Get fans to fund for your projects</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <Image
              src="/coin.gif"
              alt="Fund yourself"
              width={88}
              height={88}
              unoptimized
              className="bg-slate-400 rounded-full p-3 text-black"
            />
            <p className="font-bold text-center">Supporters seek to collaborate</p>
            <p className="text-center">Get your fans to build with you</p>
          </div>
        </div>
      </div>

      {/* line  */}
      <div className="bg-white h-[2px] opacity-10"></div>

      <div className="text-white flex flex-col justify-center items-center container mx-auto py-24 pt-10">
        <h2 className="text-center font-bold text-3xl mb-8">Learn more about us</h2>
        <div className="w-[90%] sm:w-[77%] md:w-[56%] lg:w-[55%] xl:w-[45%] mx-auto">
          <div className="relative pb-[54.25%] h-0 overflow-hidden rounded-lg shadow-md">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/dH49CbIdW7g?si=6UVHi7We9iF7kT-P"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
}

