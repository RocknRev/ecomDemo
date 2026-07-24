import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../../contexts/AuthContext';
const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});
const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const { register, handleSubmit, formState: { errors }, } = useForm({
        resolver: zodResolver(loginSchema),
    });
    const onSubmit = async (data) => {
        setIsLoading(true);
        setError(null);
        try {
            await login(data.email, data.password);
            navigate('/products');
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        }
        finally {
            setIsLoading(false);
        }
    };
    return (_jsx("div", { className: "min-h-screen bg-background flex items-center justify-center px-4", children: _jsxs("div", { className: "w-full max-w-md", children: [_jsx("div", { className: "mb-8", children: _jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [_jsx("div", { className: "w-8 h-8 bg-primary rounded-lg flex items-center justify-center", children: _jsx("span", { className: "text-primary-foreground font-bold text-sm", children: "EC" }) }), _jsx("span", { className: "font-semibold text-lg", children: "Store" })] }) }), _jsxs("div", { className: "bg-card border border-border rounded-lg p-8", children: [_jsx("h1", { className: "text-2xl font-bold mb-2", children: "Welcome Back" }), _jsx("p", { className: "text-muted-foreground mb-6", children: "Sign in to your account to continue shopping" }), error && (_jsx("div", { className: "mb-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm", children: error })), _jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium mb-1", children: "Email" }), _jsx("input", { type: "email", ...register('email'), className: "w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary", placeholder: "you@example.com" }), errors.email && _jsx("p", { className: "text-xs text-destructive mt-1", children: errors.email.message })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium mb-1", children: "Password" }), _jsx("input", { type: "password", ...register('password'), className: "w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary", placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" }), errors.password && _jsx("p", { className: "text-xs text-destructive mt-1", children: errors.password.message })] }), _jsx("button", { type: "submit", disabled: isLoading, className: "w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition font-semibold", children: isLoading ? 'Signing in...' : 'Sign In' })] }), _jsxs("p", { className: "text-center text-sm text-muted-foreground mt-6", children: ["Don't have an account?", ' ', _jsx(Link, { to: "/auth/register", className: "text-primary hover:underline font-semibold", children: "Sign up" })] })] })] }) }));
};
export default Login;
