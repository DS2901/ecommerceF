import React from 'react';
import { Mail, ArrowLeft, ArrowRight } from 'lucide-react';
import InputField from './InputField';
import AuthLayout from './AuthLayout';

const ForgotPassword = ({ onBack, onResetSent }) => {
    return (
        <AuthLayout
            title="Reset password"
            subtitle="Enter your email and we'll send you instructions to reset your password"
        >
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onResetSent(); }}>
                <InputField
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="name@example.com"
                    icon={Mail}
                />

                <button
                    type="submit"
                    className="w-full flex items-center justify-center py-2.5 px-4 rounded-xl shadow-lg shadow-indigo-500/20 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform active:scale-[0.98]"
                >
                    Send Instructions
                    <ArrowRight className="ml-2 h-4 w-4" />
                </button>

                <div className="text-center">
                    <button
                        onClick={onBack}
                        className="inline-flex items-center text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to log in
                    </button>
                </div>
            </form>
        </AuthLayout>
    );
};

export default ForgotPassword;
