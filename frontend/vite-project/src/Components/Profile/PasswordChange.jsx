import { useContext, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import ProfileContext from './ProfileContext'

const PasswordChange = () => {
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const { passwordChange, forgotPasswordReset } = useContext(ProfileContext)
  const location = useLocation()
  const { purpose, resetToken } = location.state || {}

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage("")

    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match")
      return
    }

    try {
      if (purpose === "forgot password") {
        if (!resetToken) {
          setErrorMessage("Reset session missing. Please verify your OTP again.")
          return
        }
        await forgotPasswordReset({ newPassword, confirmPassword, resetToken })
      } else {
        await passwordChange({ newPassword, confirmPassword })
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Unable to change password. Please try again."
      )
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F5EF] px-5 py-10 text-[#292522]">
      <main className="w-full max-w-md rounded-2xl border border-[#E8E1D6] bg-white p-7 shadow-[0_18px_50px_rgba(54,39,26,0.10)] sm:p-9">
        <h1 className="text-3xl font-semibold tracking-tight text-[#292522]">
          {purpose === "forgot password" ? "Reset your password" : "Change password"}
        </h1>
        <p className="mt-2 text-sm text-[#716B63]">Enter and confirm your new password.</p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label htmlFor="new-password" className="mb-2 block text-sm font-medium text-[#38332F]">
              New password
            </label>
            <input
              id="new-password"
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="h-12 w-full rounded-lg border border-[#DED8CE] bg-white px-4 text-sm outline-none transition placeholder:text-[#A49D93] focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
            />
          </div>

          <div>
            <label htmlFor="confirm-password" className="mb-2 block text-sm font-medium text-[#38332F]">
              Confirm password
            </label>
            <input
              id="confirm-password"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="h-12 w-full rounded-lg border border-[#DED8CE] bg-white px-4 text-sm outline-none transition placeholder:text-[#A49D93] focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
            />
          </div>

          {errorMessage && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={!newPassword || !confirmPassword}
            className="h-12 w-full rounded-lg bg-[#701F32] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#581827] focus:outline-none focus:ring-4 focus:ring-[#701F32]/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Change Password
          </button>

          <p className="text-center text-sm text-[#716B63]">
            <Link to="/login" className="font-semibold text-[#701F32] hover:underline">
              Back to login
            </Link>
          </p>
        </form>
      </main>
    </div>
  )
}

export default PasswordChange
