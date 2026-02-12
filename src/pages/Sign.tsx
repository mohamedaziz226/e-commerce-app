import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Sign = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [isSignUp, setIsSignUp] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    // Sign In form
    const [signInForm, setSignInForm] = useState({
        email: '',
        password: ''
    });

    // Sign Up form
    const [signUpForm, setSignUpForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        agreeTerms: false
    });

    // Handle Sign In
    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log('🚀 handleSignIn called');
        
        if (!signInForm.email || !signInForm.password) {
            setError('Please fill in all fields');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const success = await login(signInForm.email, signInForm.password);
            
            if (success) {
                setTimeout(() => {
                    const storedUser = localStorage.getItem('ridex_user');
                    
                    if (storedUser) {
                        const user = JSON.parse(storedUser);
                        
                        if (user.role === 'Admin') {
                            navigate('/admin', { replace: true });
                        } else {
                            navigate('/home', { replace: true });
                        }
                    }
                }, 200);
            } else {
                setError('Invalid email or password. Try: admin@ridex.com / admin123');
            }
        } catch (err) {
            console.error('💥 Error in handleSignIn:', err);
            setError('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Handle Sign Up
    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log('🚀 handleSignUp called');
        console.log('📝 Sign Up Form:', signUpForm);

        // Validation
        if (!signUpForm.name || !signUpForm.email || !signUpForm.password || !signUpForm.confirmPassword) {
            setError('Please fill in all required fields');
            return;
        }

        if (signUpForm.password !== signUpForm.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (signUpForm.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        if (!signUpForm.agreeTerms) {
            setError('Please agree to the Terms and Conditions');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(signUpForm.email)) {
            setError('Please enter a valid email address');
            return;
        }

        setError('');
        setSuccess('');
        setLoading(true);

        try {
            // Appel à votre backend
            const response = await axios.post('http://localhost:8000/sign', {
                name: signUpForm.name,
                email: signUpForm.email,
                password: signUpForm.password,
                phone: signUpForm.phone
            });

            console.log('✅ Sign up response:', response.data);

            if (response.data.success) {
                setSuccess('Account created successfully! Please sign in.');
                
                // Reset form
                setSignUpForm({
                    name: '',
                    email: '',
                    password: '',
                    confirmPassword: '',
                    phone: '',
                    agreeTerms: false
                });

                // Switch to sign in after 2 seconds
                setTimeout(() => {
                    setIsSignUp(false);
                    setSuccess('');
                }, 2000);
            } else {
                setError(response.data.message || 'Failed to create account');
            }
        } catch (err: any) {
            console.error('💥 Sign up error:', err);
            
            if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else if (err.response?.status === 409) {
                setError('Email already exists. Please sign in instead.');
            } else {
                setError('Failed to create account. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 p-4'>
            <div className='bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md'>
                {/* Logo */}
                <div className='text-center mb-8'>
                    <h1 className='text-4xl font-bold text-gray-800'>
                        Ridex<span className='text-orange-500'>.</span>
                    </h1>
                    <p className='text-gray-600 mt-2'>
                        {isSignUp ? 'Create your account' : 'Welcome back! Please login'}
                    </p>
                </div>

                {/* Tabs */}
                <div className='flex gap-2 bg-gray-100 p-1 rounded-xl mb-6'>
                    <button
                        type='button'
                        onClick={() => {
                            setIsSignUp(false);
                            setError('');
                            setSuccess('');
                        }}
                        className={`flex-1 py-2 rounded-lg font-semibold transition ${
                            !isSignUp ? 'bg-orange-500 text-white' : 'text-gray-600'
                        }`}
                    >
                        Sign In
                    </button>
                    <button
                        type='button'
                        onClick={() => {
                            setIsSignUp(true);
                            setError('');
                            setSuccess('');
                        }}
                        className={`flex-1 py-2 rounded-lg font-semibold transition ${
                            isSignUp ? 'bg-orange-500 text-white' : 'text-gray-600'
                        }`}
                    >
                        Sign Up
                    </button>
                </div>

                {/* Error Message */}
                {error && (
                    <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-2 animate-shake'>
                        <span>⚠️</span>
                        <span className='text-sm'>{error}</span>
                    </div>
                )}

                {/* Success Message */}
                {success && (
                    <div className='bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-2'>
                        <span>✅</span>
                        <span className='text-sm'>{success}</span>
                    </div>
                )}

                {/* Sign In Form */}
                {!isSignUp ? (
                    <form onSubmit={handleSignIn} className='space-y-4'>
                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                Email Address
                            </label>
                            <input
                                type='email'
                                value={signInForm.email}
                                onChange={(e) => setSignInForm({ ...signInForm, email: e.target.value })}
                                className='w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none transition'
                                placeholder='your@email.com'
                                required
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                Password
                            </label>
                            <div className='relative'>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={signInForm.password}
                                    onChange={(e) => setSignInForm({ ...signInForm, password: e.target.value })}
                                    className='w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none transition'
                                    placeholder='Enter your password'
                                    required
                                />
                                <button
                                    type='button'
                                    onClick={() => setShowPassword(!showPassword)}
                                    className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700'
                                >
                                    {showPassword ? '👁️' : '👁️‍🗨️'}
                                </button>
                            </div>
                        </div>

                        <button
                            type='submit'
                            disabled={loading}
                            className='w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl hover:from-orange-600 hover:to-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg'
                        >
                            {loading ? '⏳ Signing in...' : '🔓 Sign In'}
                        </button>

                        {/* Demo Credentials */}
                        <div className='mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl text-sm'>
                            <p className='font-bold text-blue-900 mb-2 flex items-center gap-2'>
                                🔑 Demo Credentials
                            </p>
                            <div className='space-y-1 text-blue-800'>
                                <p><strong>Admin:</strong> admin@ridex.com / admin123</p>
                                <p><strong>User:</strong> user@ridex.com / user123</p>
                            </div>
                        </div>
                    </form>
                ) : (
                    // Sign Up Form
                    <form onSubmit={handleSignUp} className='space-y-4'>
                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                Full Name <span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='text'
                                value={signUpForm.name}
                                onChange={(e) => setSignUpForm({ ...signUpForm, name: e.target.value })}
                                className='w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none transition'
                                placeholder='John Doe'
                                required
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                Email Address <span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='email'
                                value={signUpForm.email}
                                onChange={(e) => setSignUpForm({ ...signUpForm, email: e.target.value })}
                                className='w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none transition'
                                placeholder='your@email.com'
                                required
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                Phone Number (Optional)
                            </label>
                            <input
                                type='tel'
                                value={signUpForm.phone}
                                onChange={(e) => setSignUpForm({ ...signUpForm, phone: e.target.value })}
                                className='w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none transition'
                                placeholder='+216 XX XXX XXX'
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                Password <span className='text-red-500'>*</span>
                            </label>
                            <div className='relative'>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={signUpForm.password}
                                    onChange={(e) => setSignUpForm({ ...signUpForm, password: e.target.value })}
                                    className='w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none transition'
                                    placeholder='At least 6 characters'
                                    required
                                    minLength={6}
                                />
                                <button
                                    type='button'
                                    onClick={() => setShowPassword(!showPassword)}
                                    className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700'
                                >
                                    {showPassword ? '👁️' : '👁️‍🗨️'}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                Confirm Password <span className='text-red-500'>*</span>
                            </label>
                            <div className='relative'>
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    value={signUpForm.confirmPassword}
                                    onChange={(e) => setSignUpForm({ ...signUpForm, confirmPassword: e.target.value })}
                                    className='w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none transition'
                                    placeholder='Re-enter password'
                                    required
                                />
                                <button
                                    type='button'
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700'
                                >
                                    {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                                </button>
                            </div>
                        </div>

                        {/* Terms and Conditions */}
                        <div className='flex items-start gap-2'>
                            <input
                                type='checkbox'
                                id='agreeTerms'
                                checked={signUpForm.agreeTerms}
                                onChange={(e) => setSignUpForm({ ...signUpForm, agreeTerms: e.target.checked })}
                                className='mt-1 w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500 cursor-pointer'
                                required
                            />
                            <label htmlFor='agreeTerms' className='text-sm text-gray-600 cursor-pointer'>
                                I agree to the{' '}
                                <a href='#' className='text-orange-600 hover:underline font-semibold'>
                                    Terms and Conditions
                                </a>{' '}
                                and{' '}
                                <a href='#' className='text-orange-600 hover:underline font-semibold'>
                                    Privacy Policy
                                </a>
                            </label>
                        </div>

                        <button
                            type='submit'
                            disabled={loading}
                            className='w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl hover:from-orange-600 hover:to-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg'
                        >
                            {loading ? '⏳ Creating Account...' : '🚀 Create Account'}
                        </button>

                        <p className='text-xs text-gray-500 text-center mt-4'>
                            Already have an account?{' '}
                            <button
                                type='button'
                                onClick={() => setIsSignUp(false)}
                                className='text-orange-600 font-semibold hover:underline'
                            >
                                Sign In
                            </button>
                        </p>
                    </form>
                )}
            </div>

            {/* CSS Animations */}
            <style>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-10px); }
                    75% { transform: translateX(10px); }
                }

                .animate-shake {
                    animation: shake 0.5s ease-in-out;
                }
            `}</style>
        </div>
    );
};

export default Sign;