'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff } from 'lucide-react'
import { toast } from "sonner"

export default function SignupPage() {

  const router = useRouter()

  const [name, setName] =
    useState('')

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [loading, setLoading] =
    useState(false)

    const [showPassword, setShowPassword] =
  useState(false)


  const handleSignup = async (
  e: React.FormEvent
) => {

  e.preventDefault()

  if (!name.trim()) {

    toast.error(
      "Name is required"
    )

    return
  }

  if (!/^[A-Za-z\s]+$/.test(name)) {

  toast.error(
    "Please enter a valid name. Numbers and special characters are not allowed."
  )

  return
}

  if (!email.trim()) {

    toast.error(
      "Email is required"
    )

    return
  }

  if (!password.trim()) {

    toast.error(
      "Password is required"
    )

    return
  }

  setLoading(true)

  try {

    const response =
      await fetch(
        'http://127.0.0.1:8000/signup',
        {
          method: 'POST',

          headers: {
            'Content-Type':
            'application/json'
          },

          body: JSON.stringify({
            name,
            email,
            password
          })

        }
      )

    const data =
      await response.json()

    if (
      data.message ===
      'Signup successful'
    ) {

      toast.success(
        "Account created successfully"
      )

      router.push(
        '/login'
      )

    } else {

      toast.error(
        data.message
      )

    }

  } catch (error) {

    console.log(error)

    toast.error(
      "Signup failed"
    )

  }

  setLoading(false)

}

  return (

    <div className="min-h-screen flex items-center justify-center bg-muted">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-6">

          TalentMatch Signup

        </h1>

        <form
          onSubmit={handleSignup}
          className="space-y-5"
        >

          <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e)=>
    setName(
      e.target.value
    )
  }
  className="w-full border rounded-xl p-3"
/>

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
              ? 'Creating...'
              : 'Create Account'
            }

          </button>

          <div className="text-center">

            <p className="text-sm text-gray-600">

              Already have an account?

              <Link
                href="/login"
                className="ml-2 text-blue-600 font-semibold hover:underline"
              >

                Login

              </Link>

            </p>

          </div>

        </form>

      </div>

    </div>
  )
}