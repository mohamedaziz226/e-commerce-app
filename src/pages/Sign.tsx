import { useRef, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

const Sign = () => {
    const navigate = useNavigate(); // Hook pour la navigation
    const [isSignUp, setIsSignUp] = useState(true);
    const [username, setUsername] = useState<string>("");
    const [useremail, setUseremail] = useState<string>("");
    const [userpassword, setUserpassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState(false);

    // Server connect data
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        axios.post("http://localhost:8000/sign", { username, useremail, userpassword })
            .then(result => console.log(result))
            .catch(err => console.log(err))
    }

    // Fonction pour retourner à la page d'accueil
    const goBack = () => {
        navigate('/'); // ou navigate(-1) pour revenir en arrière
    }

    return (
        <div className='min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100 p-4 relative'>
            
            {/* Bouton de retour */}
            <button
                onClick={goBack}
                className='absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group border border-gray-100'
            >
                <svg 
                    className="w-5 h-5 text-gray-600 group-hover:text-orange-600 transition-colors" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M10 19l-7-7m0 0l7-7m-7 7h18" 
                    />
                </svg>
                <span className='text-sm font-medium text-gray-700 group-hover:text-orange-600 transition-colors'>
                    Back to Home
                </span>
            </button>

            {/* Container with animation */}
            <div className='w-full max-w-md'>
                
                {/* Logo */}
                <div className='text-center mb-8 animate-fade-in'>
                    <h1 className='text-5xl font-bold text-gray-800'>
                        Ridex<span className='text-orange-600'>.</span>
                    </h1>
                    <p className='text-gray-500 mt-2'>Your shopping companion</p>
                </div>

                {/* Card Container */}
                <div className='bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm border border-gray-100 transition-all duration-500 hover:shadow-3xl'>
                    
                    {/* Toggle Buttons */}
                    <div className='flex gap-2 mb-8 bg-gray-100 p-1 rounded-xl'>
                        <button
                            type='button'
                            onClick={() => setIsSignUp(true)}
                            className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                                isSignUp 
                                    ? 'bg-orange-600 text-white shadow-lg transform scale-105' 
                                    : 'text-gray-600 hover:text-gray-800'
                            }`}
                        >
                            Sign Up
                        </button>
                        <button
                            type='button'
                            onClick={() => setIsSignUp(false)}
                            className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                                !isSignUp 
                                    ? 'bg-orange-600 text-white shadow-lg transform scale-105' 
                                    : 'text-gray-600 hover:text-gray-800'
                            }`}
                        >
                            Sign In
                        </button>
                    </div>

                    {/* Sign Up Form */}
                    <div className={`transition-all duration-500 ${isSignUp ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
                        <form onSubmit={handleSubmit} className='space-y-5'>
                            <h2 className='text-3xl font-bold text-gray-800 mb-6'>Create Account</h2>
                            
                            {/* Name Input */}
                            <div className='relative group'>
                                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="user_name">
                                    Full Name
                                </label>
                                <div className='relative'>
                                    <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-600 transition-colors'>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </span>
                                    <input
                                        onChange={(e) => setUsername(e.target.value)}
                                        className='w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-600 focus:outline-none transition-all duration-300 hover:border-gray-300'
                                        type="text"
                                        name='user_name'
                                        id='user_name'
                                        placeholder='Enter your full name'
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email Input */}
                            <div className='relative group'>
                                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="user_email_signup">
                                    Email Address
                                </label>
                                <div className='relative'>
                                    <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-600 transition-colors'>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </span>
                                    <input
                                        onChange={(e) => setUseremail(e.target.value)}
                                        className='w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-600 focus:outline-none transition-all duration-300 hover:border-gray-300'
                                        type="email"
                                        name='user_email'
                                        id='user_email_signup'
                                        placeholder='your@email.com'
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div className='relative group'>
                                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="user_password_signup">
                                    Password
                                </label>
                                <div className='relative'>
                                    <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-600 transition-colors'>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </span>
                                    <input
                                        onChange={(e) => setUserpassword(e.target.value)}
                                        className='w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-600 focus:outline-none transition-all duration-300 hover:border-gray-300'
                                        type={showPassword ? "text" : "password"}
                                        name='user_password'
                                        id='user_password_signup'
                                        placeholder='At least 6 characters'
                                        required
                                        minLength={6}
                                    />
                                    <button
                                        type='button'
                                        onClick={() => setShowPassword(!showPassword)}
                                        className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
                                    >
                                        {showPassword ? (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Confirm Password */}
                            <div className='relative group'>
                                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="user_password2">
                                    Confirm Password
                                </label>
                                <div className='relative'>
                                    <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-600 transition-colors'>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </span>
                                    <input
                                        className='w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-600 focus:outline-none transition-all duration-300 hover:border-gray-300'
                                        type="password"
                                        name='user_password2'
                                        id='user_password2'
                                        placeholder='Re-enter password'
                                        required
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type='submit'
                                className='w-full py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-xl hover:from-orange-700 hover:to-orange-600 transform hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl mt-6'
                            >
                                Create Account
                            </button>

                            {/* Info Text */}
                            <p className='text-xs text-gray-500 text-center mt-4 leading-relaxed'>
                                By signing up, you agree to our Terms of Service and Privacy Policy
                            </p>
                        </form>
                    </div>

                    {/* Sign In Form */}
                    <div className={`transition-all duration-500 ${!isSignUp ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
                        <form onSubmit={handleSubmit} className='space-y-5'>
                            <h2 className='text-3xl font-bold text-gray-800 mb-6'>Welcome Back</h2>
                            
                            {/* Email Input */}
                            <div className='relative group'>
                                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="user_email_signin">
                                    Email Address
                                </label>
                                <div className='relative'>
                                    <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-600 transition-colors'>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </span>
                                    <input
                                        className='w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-600 focus:outline-none transition-all duration-300 hover:border-gray-300'
                                        type="email"
                                        name='user_email'
                                        id='user_email_signin'
                                        placeholder='your@email.com'
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div className='relative group'>
                                <div className='flex justify-between items-center mb-2'>
                                    <label className="text-sm font-semibold text-gray-700" htmlFor="user_password_signin">
                                        Password
                                    </label>
                                    <a href="#" className='text-xs text-orange-600 hover:underline font-medium'>
                                        Forgot password?
                                    </a>
                                </div>
                                <div className='relative'>
                                    <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-600 transition-colors'>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </span>
                                    <input
                                        className='w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-600 focus:outline-none transition-all duration-300 hover:border-gray-300'
                                        type={showPassword ? "text" : "password"}
                                        name='user_password'
                                        id='user_password_signin'
                                        placeholder='Enter your password'
                                        required
                                    />
                                    <button
                                        type='button'
                                        onClick={() => setShowPassword(!showPassword)}
                                        className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
                                    >
                                        {showPassword ? (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me */}
                            <div className='flex items-center'>
                                <input
                                    type="checkbox"
                                    id="remember"
                                    className='w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500 cursor-pointer'
                                />
                                <label htmlFor="remember" className='ml-2 text-sm text-gray-600 cursor-pointer'>
                                    Remember me for 30 days
                                </label>
                            </div>

                            {/* Submit Button */}
                            <button
                                type='submit'
                                className='w-full py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-xl hover:from-orange-700 hover:to-orange-600 transform hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl mt-6'
                            >
                                Sign In
                            </button>

                            {/* Divider */}
                            <div className='relative my-6'>
                                <div className='absolute inset-0 flex items-center'>
                                    <div className='w-full border-t border-gray-300'></div>
                                </div>
                                <div className='relative flex justify-center text-sm'>
                                    <span className='px-4 bg-white text-gray-500'>Or continue with</span>
                                </div>
                            </div>

                            {/* Social Login */}
                            <div className='grid grid-cols-2 gap-3'>
                                <button
                                    type='button'
                                    className='flex items-center justify-center gap-2 py-3 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300'
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                    </svg>
                                    <span className='text-sm font-medium text-gray-700'>Google</span>
                                </button>
                                <button
                                    type='button'
                                    className='flex items-center justify-center gap-2 py-3 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300'
                                >
                                    <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                    </svg>
                                    <span className='text-sm font-medium text-gray-700'>Facebook</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Footer */}
                <p className='text-center text-sm text-gray-500 mt-6'>
                    © 2026 Ridex. All rights reserved.
                </p>
            </div>
        </div>
    )
}

export default Sign