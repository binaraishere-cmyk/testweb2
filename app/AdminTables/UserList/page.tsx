
import { addUser, getUsers } from './action'

export default async function Page() {
  
  const users = await getUsers()

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-10 px-4 font-sans overflow-hidden">
      
      

      {/* Users Table Section */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white text-center">
          📋 Users ({users.length})
        </h2>

        {users.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No users found. Add your first user above!
          </p>
        ) : (
          <div className="overflow-x-auto bg-white dark:bg-zinc-900 rounded-lg shadow-lg">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">ID</th>
                  <th className="px-6 py-4 text-left font-semibold">Name</th>
                  <th className="px-6 py-4 text-left font-semibold">Email</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={user.id}
                    className={`border-b border-gray-200 dark:border-gray-700 ${index % 2 === 0 ? 'bg-gray-50 dark:bg-zinc-800' : 'bg-white dark:bg-zinc-900'
                      } hover:bg-blue-50 dark:hover:bg-zinc-700 transition-colors`}
                  >
                    <td className="px-6 py-4 text-gray-800 dark:text-gray-200 font-medium">
                      {user.id}
                    </td>
                    <td className="px-6 py-4 text-gray-800 dark:text-gray-200">
                      {user.name || '-'}
                    </td>
                    <td className="px-6 py-4 text-gray-800 dark:text-gray-200">
                      {user.email}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      
    </div>
  )
}