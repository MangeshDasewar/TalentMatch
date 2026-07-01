'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff } from 'lucide-react'
import { toast } from "sonner"
export default function LoginPage() {

  const router = useRouter()

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [loading, setLoading] =
    useState(false)

 const [showPassword, setShowPassword] =
  useState(false)

  const handleLogin = async (
    e: React.FormEvent
  ) => {

    e.preventDefault()

    setLoading(true)

    try {

      const response =
        await fetch(
          'http://127.0.0.1:8000/login',
          {
            method: 'POST',

            headers: {
              'Content-Type':
              'application/json'
            },

            body: JSON.stringify({
              email,
              password
            })
          }
        )

      const data =
        await response.json()

      if (
        data.token
      ) {

       document.cookie =
`token=${data.token}; path=/`
        

        localStorage.setItem(
          'name',
          data.name
        )

        toast.success(
  "Login successful"
)

        router.push(
          '/admin'
        )

      }

      else {

  toast.error(
    data.message || "Invalid email or password"
  )

}

    }

    catch (error) {

  console.log(error)

  toast.error(
    "Login failed"
  )

}

    setLoading(false)

  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-muted">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-6">

          TalentMatch Login

        </h1>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>
              setEmail(
                e.target.value
              )
            }
            className="w-full border rounded-xl p-3"
          />

         <div className="relative">

  <input
    type={
      showPassword
        ? 'text'
        : 'password'
    }
    placeholder="Password"
    value={password}
    onChange={(e)=>
      setPassword(
        e.target.value
      )
    }
    className="w-full border rounded-xl p-3 pr-12"
  />

  <button
    type="button"
    onClick={() =>
      setShowPassword(
        !showPassword
      )
    }
    className="absolute right-3 top-1/2 -translate-y-1/2"
  >

    {showPassword ? (

      <EyeOff className="w-5 h-5 text-gray-500" />

    ) : (

      <Eye className="w-5 h-5 text-gray-500" />

    )}

  </button>

</div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white p-3 rounded-xl"
          >

            {loading
              ? 'Logging in...'
              : 'Login'
            }

          </button>

          <div className="text-center mt-4">

  <p className="text-sm text-gray-600">

    Don't have an account?

    <Link
      href="/signup"
      className="ml-2 text-blue-600 font-semibold hover:underline"
    >
      Sign Up
    </Link>

  </p>

</div>

        </form>

      </div>

    </div>
  )
}