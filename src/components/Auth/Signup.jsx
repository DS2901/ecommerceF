import React from 'react';
import InputField from './InputField';
import AuthLayout from './AuthLayout';
import { register } from '../../services/authService';
const Signup = ({ onSwitch }) => {

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await register({
                name: e.target.name.value,
                email: e.target.email.value,
                password: e.target.password.value,
            });
            console.log(response, "response");
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <AuthLayout
            title="Create an account"
        >
            <form className="space-y-4" onSubmit={handleSubmit}>
                <InputField
                    id="name"
                    label="Full Name"
                    type="text"
                    placeholder="John Doe"
                    />
                <InputField
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="name@example.com"
                />
                <InputField
                    id="password"
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                />

                <button
                    type="submit"
                    className="w-full flex items-center justify-center py-2.5 px-4 rounded-xl shadow-lg shadow-indigo-500/20 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform active:scale-[0.98] mt-2"
                >
                    Create account
                </button>


                <div className="text-center mt-6">
                    <p className="text-sm text-slate-600">
                        Already have an account?{' '}
                        <button onClick={onSwitch} className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                            Sign in
                        </button>
                    </p>
                </div>
            </form>
        </AuthLayout>
    );
};

export default Signup;
