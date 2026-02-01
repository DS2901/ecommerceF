import React from 'react';
import InputField from './InputField';
import AuthLayout from './AuthLayout';

const Login = ({ onSwitch, onForgotPassword }) => {
    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to your account"
        >
            <form
                onSubmit={(e) => e.preventDefault()}
                className="
                    bg-white
                    p-6 sm:p-8
                    rounded-2xl
                    shadow-lg
                    space-y-6
                    max-w-md
                    mx-auto
                "
            >
                {/* Email */}
                <InputField
                    id="email"
                    label="Email"
                    type="email"
                    placeholder="you@example.com"
                />

                {/* Password */}
                <div className="space-y-1">
                    <InputField
                        id="password"
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                    />
                    <div className="text-right">
                        <button
                            type="button"
                            onClick={onForgotPassword}
                            className="text-xs text-indigo-600 hover:underline"
                        >
                            Forgot password?
                        </button>
                    </div>
                </div>

                {/* Login button */}
                <button
                    type="submit"
                    className="
                        w-full
                        py-2.5
                        rounded-lg
                        bg-indigo-600
                        text-white
                        font-medium
                        text-sm
                        hover:bg-indigo-700
                        transition
                    "
                >
                    Sign In
                </button>

                {/* Divider */}
                <div className="flex items-center gap-4">
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-xs text-gray-400">OR</span>
                    <div className="flex-1 h-px bg-gray-200" />
                </div>

                {/* Footer */}
                <p className="text-center text-sm text-gray-600">
                    Don’t have an account?{' '}
                    <button
                        onClick={onSwitch}
                        className="text-indigo-600 font-medium hover:underline"
                    >
                        Sign up
                    </button>
                </p>
            </form>
        </AuthLayout>
    );
};

export default Login;
