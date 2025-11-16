import { useMutation } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import axiosInstance from '@/lib/axios';
import { useAuthStore } from '@/store/auth';
import { useToast } from '@/hooks/use-toast';
import { authResponseSchema, apiResponseSchema } from '@/lib/schemas';

interface LoginData {
  email: string;
  password: string;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
}

interface ForgotPasswordData {
  email: string;
}

interface ResetPasswordData {
  token: string;
  password: string;
}

export const useLogin = () => {
  const [, setLocation] = useLocation();
  const { setAuth } = useAuthStore();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: LoginData) => {
      const response = await axiosInstance.post('/auth/login', data);
      const validatedResponse = authResponseSchema.parse(response.data);
      return validatedResponse;
    },
    onSuccess: (data) => {
      setAuth(data.data.token, data.data.user);
      toast({
        title: 'Login successful',
        description: 'Welcome back!',
      });
      setLocation('/todos');
    },
    onError: (error: any) => {
      toast({
        title: 'Login failed',
        description: error.response?.data?.message || 'Invalid email or password',
        variant: 'destructive',
      });
    },
  });
};

export const useSignup = () => {
  const [, setLocation] = useLocation();
  const { setAuth } = useAuthStore();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: SignupData) => {
      const response = await axiosInstance.post('/auth/signup', data);
      const validatedResponse = authResponseSchema.parse(response.data);
      return validatedResponse;
    },
    onSuccess: (data) => {
      setAuth(data.data.token, data.data.user);
      toast({
        title: 'Account created',
        description: 'Welcome to TodoRocket!',
      });
      setLocation('/todos');
    },
    onError: (error: any) => {
      toast({
        title: 'Signup failed',
        description: error.response?.data?.message || 'Could not create account',
        variant: 'destructive',
      });
    },
  });
};

export const useForgotPassword = () => {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ForgotPasswordData) => {
      const response = await axiosInstance.post('/auth/forgot-password', data);
      const validatedResponse = apiResponseSchema.parse(response.data);
      return validatedResponse;
    },
    onSuccess: () => {
      toast({
        title: 'Email sent',
        description: 'Check your inbox for password reset instructions',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Request failed',
        description: error.response?.data?.message || 'Could not process request',
        variant: 'destructive',
      });
    },
  });
};

export const useResetPassword = () => {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ResetPasswordData) => {
      const response = await axiosInstance.post('/auth/reset-password', data);
      const validatedResponse = apiResponseSchema.parse(response.data);
      return validatedResponse;
    },
    onSuccess: () => {
      toast({
        title: 'Password reset successful',
        description: 'You can now sign in with your new password',
      });
      setLocation('/login');
    },
    onError: (error: any) => {
      toast({
        title: 'Reset failed',
        description: error.response?.data?.message || 'Could not reset password',
        variant: 'destructive',
      });
    },
  });
};