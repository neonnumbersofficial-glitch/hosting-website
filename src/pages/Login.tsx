import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, KeyRound, Eye, EyeOff, Shield, ChevronRight, Sparkles } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { useAuth } from '@/hooks/useAuth'
import MatrixRain from '@/components/MatrixRain'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorDialog, setErrorDialog] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) {
      setErrorDialog(true)
      return
    }
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    const success = await login(email, password)
    setIsLoading(false)
    if (success) {
      navigate('/dashboard')
    } else {
      setErrorDialog(true)
    }
  }

  const fillDemo = (type: 'admin' | 'user') => {
    if (type === 'admin') {
      setEmail('admin@nehost.pro')
    } else {
      setEmail('demo@nehost.pro')
    }
    setPassword('demo123')
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white relative flex items-center justify-center px-4">
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-cyan-600/8 rounded-full blur-[150px] pointer-events-none" />
      <MatrixRain />

      <div className="relative z-10 w-full max-w-md">
        {/* Back to home */}
        <Link to="/" className="flex items-center gap-1 text-gray-500 hover:text-gray-300 text-sm mb-6 transition-colors">
          <ChevronRight className="w-4 h-4 rotate-180" />
          Back to home
        </Link>

        <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/50">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-400/10 border border-blue-500/20 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/10">
              <Shield className="w-8 h-8 text-blue-500" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">NE-HOST</h1>
            <p className="text-gray-400 text-sm mt-1">Cloud Management & Security</p>
          </div>

          {/* Demo credentials */}
          <div className="bg-blue-500/5 border border-blue-500/10 rounded-xl p-3 mb-6">
            <p className="text-blue-400 text-xs font-semibold mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Demo Credentials (click to fill)
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => fillDemo('admin')}
                className="flex-1 px-3 py-1.5 bg-white/5 hover:bg-blue-500/10 border border-white/10 hover:border-blue-500/30 rounded-lg text-xs text-gray-300 hover:text-blue-400 transition-all"
              >
                Admin Account
              </button>
              <button
                type="button"
                onClick={() => fillDemo('user')}
                className="flex-1 px-3 py-1.5 bg-white/5 hover:bg-blue-500/10 border border-white/10 hover:border-blue-500/30 rounded-lg text-xs text-gray-300 hover:text-blue-400 transition-all"
              >
                User Account
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
              />
            </div>

            <div className="relative group">
              <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-blue-500 transition-colors" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-300 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-700/50 text-white font-semibold py-3.5 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Secure Sign In
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Sign up link */}
          <p className="text-center text-gray-500 text-sm mt-6">
            New here?{' '}
            <Link to="/signup" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Error Dialog */}
      <Dialog open={errorDialog} onOpenChange={setErrorDialog}>
        <DialogContent className="bg-[#141414] border-white/10 text-white">
          <DialogHeader className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full border-2 border-orange-500 flex items-center justify-center mb-4">
              <span className="text-orange-500 text-3xl font-bold">!</span>
            </div>
            <DialogTitle className="text-xl font-bold">Auth Failed</DialogTitle>
            <DialogDescription className="text-gray-400">
              Please fill in your email address to continue.
            </DialogDescription>
          </DialogHeader>
          <button
            onClick={() => setErrorDialog(false)}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 rounded-lg transition-colors mt-4"
          >
            OK
          </button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
