import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Github, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Layout } from '@/components/Layout';
import { toast } from 'sonner';

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedTerms) {
      toast.error("ERROR", { description: "Please accept the Terms of Service." });
      return;
    }
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success("ACCOUNT CREATED", {
        description: "Welcome to the underground. Your profile is ready."
      });
      navigate('/');
    }, 1500);
  };

  return (
    <Layout>
      <div className="container flex items-center justify-center py-16">
        <div className="w-full max-w-[500px] space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center space-y-2">
            <h1 className="text-5xl font-display font-bold uppercase italic tracking-tighter">Join Us</h1>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground italic">
              Create your UA Underground ID
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em]">First Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      required
                      placeholder="JOHN"
                      className="pl-10 rounded-none border-primary/20 bg-muted/20 h-12 uppercase text-xs tracking-widest font-medium focus-visible:ring-primary"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Last Name</label>
                  <Input
                    required
                    placeholder="DOE"
                    className="rounded-none border-primary/20 bg-muted/20 h-12 uppercase text-xs tracking-widest font-medium focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="email"
                    required
                    placeholder="YOUR@EMAIL.COM"
                    className="pl-10 rounded-none border-primary/20 bg-muted/20 h-12 uppercase text-xs tracking-widest font-medium focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    className="pl-10 pr-10 rounded-none border-primary/20 bg-muted/20 h-12 uppercase text-xs tracking-widest font-medium focus-visible:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <input 
                type="checkbox" 
                id="terms" 
                className="mt-1 h-4 w-4 rounded-none border-primary/20 bg-muted/20 accent-primary"
                checked={acceptedTerms}
                onChange={() => setAcceptedTerms(!acceptedTerms)}
              />
              <label htmlFor="terms" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground leading-relaxed">
                I AGREE TO THE <Link to="/terms" className="text-primary underline">TERMS OF SERVICE</Link> AND <Link to="/privacy" className="text-primary underline">PRIVACY POLICY</Link>
              </label>
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 rounded-none text-base font-bold uppercase tracking-[0.2em] italic"
              disabled={isLoading}
            >
              {isLoading ? "CREATING PROFILE..." : "CREATE ACCOUNT"} <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-primary/10"></span>
            </div>
            <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest">
              <span className="bg-background px-4 text-muted-foreground">Or Sign Up With</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-12 rounded-none border-primary/20 uppercase tracking-widest text-[10px] font-bold hover:bg-muted">
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </Button>
            <Button variant="outline" className="h-12 rounded-none border-primary/20 uppercase tracking-widest text-[10px] font-bold hover:bg-muted">
              <Github className="mr-2 h-4 w-4" />
              Github
            </Button>
          </div>

          <div className="flex items-center justify-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground italic border border-primary/10 p-4">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>Your data is encrypted and secure with us.</span>
          </div>

          <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Already have an account? <Link to="/login" className="text-primary underline">Log in here</Link>
          </p>
        </div>
      </div>
    </Layout>
  );
}
