'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, ArrowRight, Globe, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      router.push('/admin');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Left side - Branding & Image */}
      <div className="hidden md:flex flex-col flex-1 relative overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1438032005730-c779502df39b?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent"></div>
        
        <div className="relative z-10 flex flex-col justify-between h-full p-12 lg:p-24 text-primary-foreground">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4"
          >
            <div className="p-2 bg-white rounded-2xl shadow-xl">
              <Image 
                src="/logo.png" 
                alt="Harvesters Logo" 
                width={48} 
                height={48} 
                className="w-12 h-12 object-contain"
              />
            </div>
            <h1 className="text-3xl font-black tracking-tighter">HARVESTERS</h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium">
              <Globe className="w-4 h-4" />
              <span>Global Church Management System</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
              Empowering Ministry. <br/>
              <span className="text-secondary/90 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-200">Connecting People.</span>
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-md">
              A comprehensive platform designed for modern church administration, communication, and growth.
            </p>
          </motion.div>
        </div>
        
        {/* Animated abstract shapes */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[30%] -right-[10%] w-[80%] h-[80%] rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 blur-3xl pointer-events-none"
        ></motion.div>
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-tr from-blue-400/20 to-teal-400/20 blur-3xl pointer-events-none"
        ></motion.div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-hidden">
        {/* Mobile Logo */}
        <div className="md:hidden flex items-center gap-3 absolute top-8 left-8">
          <Image 
            src="/logo.png" 
            alt="Harvesters Logo" 
            width={32} 
            height={32} 
            className="w-8 h-8 object-contain"
          />
          <span className="font-extrabold text-xl tracking-tighter text-blue-600 uppercase">Harvesters</span>
        </div>

        {/* Ambient background for dark mode form area */}
        <div className="absolute inset-0 dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950 pointer-events-none z-0"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none z-0"></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md z-10"
        >
          <div className="bg-card dark:bg-card/40 dark:backdrop-blur-xl border border-border/50 shadow-2xl rounded-3xl p-8 lg:p-10 relative overflow-hidden">
            {/* Glossy highlight line at the top */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
            
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">Welcome Back</h3>
              <p className="text-muted-foreground text-sm">Sign in to access the management portal</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1">
                <label className="text-sm font-medium text-foreground ml-1" htmlFor="email">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                    <User className="h-5 w-5" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-muted/50 border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300"
                    placeholder="admin@harvesters.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-medium text-foreground" htmlFor="password">Password</label>
                  <a href="#" className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors">
                    Forgot password?
                  </a>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-muted/50 border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </>
                )}
              </motion.button>
            </form>

            <div className="mt-8 text-center text-sm text-muted-foreground flex flex-col gap-2">
              <div>
                <p>Don't have an account?</p>
                <a href="/signup" className="text-primary hover:underline font-medium inline-flex items-center mt-1 group">
                  Create an account
                  <ChevronRight className="w-3 h-3 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
              <div>
                <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                  Contact IT Support
                </a>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Footer info */}
        <div className="absolute bottom-6 text-center w-full z-10 hidden sm:block">
          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} The Harvesters Church. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
