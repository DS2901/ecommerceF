import React from 'react';
import { Lock, ArrowRight } from 'lucide-react';
import InputField from './InputField';
import AuthLayout from './AuthLayout';

const ResetPassword = ({ onLogin }) => {
    return (
        <AuthLayout
            title="Set new password"
            subtitle="Your new password must be different from previously used passwords"
        >
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                <InputField
                    id="new-password"
                    label="New Password"
                    type="password"
                    placeholder="••••••••"
                    icon={Lock}
                />
                <InputField
                    id="confirm-password"
                    label="Confirm Password"
                    type="password"
                    placeholder="••••••••"
                    icon={Lock}
                />

                <button
                    type="submit"
                    className="w-full flex items-center justify-center py-2.5 px-4 rounded-xl shadow-lg shadow-indigo-500/20 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform active:scale-[0.98]"
                >
                    Reset Password
                    <ArrowRight className="ml-2 h-4 w-4" />
                </button>
            </form>
        </AuthLayout>
    );
};

export default ResetPassword;
