import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-56px)]">

        {/* Left Section */}
        <div className="flex flex-col justify-center items-center gap-4 bg-purple-200 w-full px-5 py-10 text-center">

          <p className="text-2xl md:text-4xl font-bold">
            The best URL Shortener in the Market
          </p>

          <p className="text-sm md:text-lg">
            We are the most straightforward URL shortener in the world.
          </p>

          <div className="flex gap-5 ">
            <Link href="/shorten" ><button className='bg-purple-500 hover:bg-purple-600 rounded-lg px-3 py-1 text-sm font-bold text-white'>Try Now</button></Link>
            <Link href="/github" ><button className='bg-purple-500 hover:bg-purple-600 rounded-lg px-5 py-1 text-sm font-bold text-white'>Github</button></Link>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full min-h-[300px] md:min-h-0">

          <Image
            className="w-full h-full object-cover mix-blend-overlay"
            alt="office"
            src="/office.png"
            width={600}
            height={600}
          />

        </div>

      </section>
    </main>
  );
}