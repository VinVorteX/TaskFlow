import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Link } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import axiosInstance from '@/lib/axios';
import { useToast } from '@/hooks/use-toast';
import { CheckSquare, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPassword() {
  const { toast } = useToast();
  const [emailSent, setEmailSent] = useState(false);

  const form = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: async (data: ForgotPasswordForm) => {
      const response = await axiosInstance.post('/auth/forgot-password', data);
      return response.data;
    },
    onSuccess: () => {
      setEmailSent(true);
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

  const onSubmit = (data: ForgotPasswordForm) => {
    forgotPasswordMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-2 pb-8">
          <div className="flex justify-center mb-2">
            <CheckSquare className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-semibold">Reset your password</CardTitle>
          <CardDescription>
            {emailSent 
              ? 'We sent you an email with instructions'
              : 'Enter your email to receive reset instructions'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {emailSent ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-center text-muted-foreground">
                  Check your inbox and follow the link to reset your password
                </p>
                <p className="text-xs text-center text-muted-foreground">
                  Didn't receive it? Check your spam folder
                </p>
              </div>
              <Link href="/login">
                <Button variant="outline" className="w-full h-12 gap-2" data-testid="button-back-to-login">
                  <ArrowLeft className="w-4 h-4" />
                  Back to login
                </Button>
              </Link>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Email</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          placeholder="you@example.com"
                          className="h-12"
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full h-12 font-medium"
                  disabled={forgotPasswordMutation.isPending}
                  data-testid="button-send-reset-link"
                >
                  {forgotPasswordMutation.isPending ? 'Sending...' : 'Send reset link'}
                </Button>

                <Link href="/login">
                  <Button variant="ghost" className="w-full gap-2" data-testid="link-back-to-login">
                    <ArrowLeft className="w-4 h-4" />
                    Back to login
                  </Button>
                </Link>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
