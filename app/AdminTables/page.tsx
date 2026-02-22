
import Link from 'next/link'
import {  getUsers } from './action'
import Products from './products'
export default async function Page() {
  
  const users = await getUsers()

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-10 px-4 font-sans overflow-hidden">
      
      <button className="bg-blue-600 text-white p-3 rounded mb-10 hover:bg-blue-700 transition-colors">
       <Link href="/AdminTables/UserList" className="text-white">
        View Users
       </Link>
      </button>
      

      
      
      <Products />
      
    </div>
  )
}