import { Header } from "@/components/common/header";

export default function HomePage() {
  const name = "Ariel Batoon";

  return (
    <div className="border border-gray-500 max-w-full lg:max-w-sm lg:m-10 p-10">
      <h1 className="text-lg lg:text-3xl font-bold mb-5x text-yellow-500">Hello { name }!</h1>
      <img src="./favicon.svg" alt="tsret" />

      <Header />
    </div>
  )
}