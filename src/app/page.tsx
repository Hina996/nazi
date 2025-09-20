import Image from "next/image";

const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to My Next.js 15 Website</h1>
      <Image
        src="/image.jpg" // image from public folder
        alt="Home Image"
        width={300}
        height={200}
        className="mx-auto"
      />
      <p className="mt-4">This is the Home Page.</p>
    </div>
  );
};

export default Home;
