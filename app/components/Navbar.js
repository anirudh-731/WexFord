"use client"
import React, { useState, useRef, useEffect } from "react"
import { useSession, signOut } from "next-auth/react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const Navbar = () => {
  const { data: session } = useSession()
  const [showdropdown, setShowdropdown] = useState(false)
  const dropdownRef = useRef(null)

  const [query, setQuery] = useState("")
  const router = useRouter()


  const handleSearch = (e) => {
    e.preventDefault()
    const cleanQuery = query.trim().toLowerCase()

    if (!cleanQuery) return

    router.push(`/${cleanQuery}`)
    setQuery("")
  }


  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowdropdown(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <nav className="bg-gray-950 text-white sticky top-0 z-50 flex md:justify-between justify-center items-center md:h-16 px-5 flex-col gap-2 md:flex-row">
      <Link href={"/"}>
        <div className="logo text-xl md:text-3xl font-bold">WexFord</div>
      </Link>

      <form
        onSubmit={handleSearch}
        className="flex items-center md:fixed gap-2 w-3/4 md:w-auto md:ml-[580px]"
      >
        <input  
          type="text"
          placeholder="Search username..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-3 py-[4px] rounded text-white bg-slate-800 w-full md:w-64"
        />
        <button
          type="submit"
          className="bg-blue-600 px-3 py-[4px] rounded"
        >
          Search
        </button>
      </form>


      <div className="flex gap-5 relative md:my-0" ref={dropdownRef}>
        {session && (
          <>
            <button
              onClick={() => setShowdropdown((prev) => !prev)}
              id="dropdownDefaultButton"
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none 
              focus:ring-blue-300 font-medium rounded-lg text-sm px-[10px] md:py-2.5 py-[2px] text-center inline-flex items-center 
              dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              type="button">
              Welcome {session?.user?.email ?? "User"}
              <svg
                className="w-2.5 h-2.5 ms-[10px]"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 10 6"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 4 4 4-4"
                />
              </svg>
            </button>

            {showdropdown && (
              <div
                id="dropdown"
                className="z-10 absolute left-[66px] top-[45px] bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700"
              >
                <ul
                  className="py-2 text-sm text-gray-700 dark:text-gray-200"
                  aria-labelledby="dropdownDefaultButton"
                >
                  <li>
                    <Link
                      href="/dashboard"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/${session?.user?.name ?? "user"}`}
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                      Your Page
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => signOut()}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                      Sign out
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </>
        )}



        {!session && (
          <Link href={"/login"}>
            <button
              type="button"
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none 
              focus:ring-blue-300 font-medium rounded-lg text-sm px-5 md:py-2.5 py-1 text-center inline-flex 
              items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar
