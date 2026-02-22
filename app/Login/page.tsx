import Image from "next/image";
import { addUser, getUsers, logoutUser } from "./action";

export default async function Page() {
  const users = await getUsers();
  const isLoggedIn = users.length > 0;

  if (isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-zinc-50 dark:bg-black">
        <h1 className="text-3xl font-bold text-green-600">
          You are logged in
        </h1>

        <form action={logoutUser}>
          <button className="bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700">
            Logout
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-10 px-4 font-sans overflow-hidden">

      <div className="m-10 flex items-center justify-center">
        <Image src="/d1.png" alt="Login Image" width={200} height={300} />
      </div>

      <form action={addUser} className="flex items-center justify-center">
        <div className="flex flex-col gap-2 bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-lg">

          <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
            Register 🔐
          </h2>

          <label className="text-gray-700 dark:text-gray-300">Name</label>
          <input
            name="name"
            type="text"
            required
            className="p-3 border border-gray-300 dark:border-gray-600 rounded text-black dark:text-white dark:bg-zinc-800"
            placeholder="Enter name"
          />

          <label className="text-gray-700 dark:text-gray-300">Email</label>
          <input
            name="email"
            type="email"
            required
            className="p-3 border border-gray-300 dark:border-gray-600 rounded text-black dark:text-white dark:bg-zinc-800"
            placeholder="Enter email"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white p-3 rounded mt-4 hover:bg-blue-700"
          >
            Register
          </button>

        </div>
      </form>
    </div>
  );
}
