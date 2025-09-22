import Image from "next/image";

export default function HomePage() {
  return (
    <div className="text-center">
      <h1 className="mb-6 text-4xl font-bold">Welcome to Power Gym</h1>
      <Image
        src="/images/gym.jpg"
        alt="Gym"
        width={800}
        height={400}
        className="mx-auto mb-6 rounded-lg shadow-lg"
      />
      <p className="text-lg text-gray-700">
        Join our gym to achieve your fitness goals with professional trainers and modern equipment.
      </p>
    </div>
  );
}
