import Image from "next/image";
import Link from "next/link";

const images = [
  "/r1.jpg",
  "/r2.jpg",
  "/r3.jpg",
  "/r4.jpg",
  "/r5.jpg",
  "/r6.jpg",
];

export default function page() {
  return (
    <div className="overflow-hidden">

<Link href="/AdminTables"><button className="bg-blue-600 text-white px-6 py-3 rounded-full mt-2  hover:bg-blue-700 transition-colors justify-center flex  text-center text-2xl font-semibold  dark:text-gray-300">
  Admin Page🤵
</button></Link>







<div>
      <h1 className=" mt-15 text-3xl font-bold mb-6 text-gray-800 dark:text-white text-center">Welcome to the Dashboard 🚀</h1>
     {/* hero image dhala thiyene */}
             <div className="flex justify-center">


<Link href="/Login"><button className="bg-blue-600 text-white px-2 py-2 rounded-full mt-2  hover:bg-blue-700 transition-colors justify-center flex  text-center text-2xl font-semibold  dark:text-gray-300">
 Login 🔐
</button></Link>
</div>


      <div className="flex justify-center">



<Image src="/a.png" alt="Hero Image" width={1200} height={400} />

     
      </div>
      <div>
        <div className="flex m-10 justify-center">
          <Link href="/UserTables" className="flex justify-center">
            <button className="bg-blue-600 text-white px-6 py-3 rounded mt-10 hover:bg-blue-700 transition-colors justify-center flex  text-center text-2xl font-semibold  dark:text-gray-300">
              Veiw Products🍔
            </button>
          </Link>
        </div>

<h1 className="flex justify-center text-center text-2xl font-semibold text-gray-700 dark:text-gray-300">order now🔥</h1>

      </div>
{/* imagegrid */}

<h1 className="text-center text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-75">Our Products🍔</h1>

   <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 mt-25">
      {images.map((src, index) => (
        <div
          key={index}
          className="relative w-full aspect-square overflow-hidden rounded-xl"
        >
          <Image
            src={src}
            alt={`image-${index}`}
            fill
            className="object-cover hover:scale-110 transition-transform duration-300"
          />
        </div>
      ))}
    </div>


</div>

    </div>
  )
}
