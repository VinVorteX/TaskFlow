import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useLocation } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import axiosInstance from '@/lib/axios';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Plus, Calendar, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useState } from 'react';

const createTodoSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  description: z.string().max(500, 'Description must be less than 500 characters').optional(),
  dueDate: z.string().optional(),
});

type CreateTodoForm = z.infer<typeof createTodoSchema>;

export default function CreateTodo() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CreateTodoForm>({
    resolver: zodResolver(createTodoSchema),
    defaultValues: {
      title: '',
      description: '',
      dueDate: '',
    },
  });

  const createTodoMutation = useMutation({
    mutationFn: async (data: CreateTodoForm) => {
      const response = await axiosInstance.post('/todos', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/todos'] });
      toast({
        title: '✅ Task created successfully',
        description: 'Your new task has been added to your list',
        className: 'bg-green-50 border-green-200 text-green-900',
      });
      setLocation('/todos');
    },
    onError: (error: any) => {
      toast({
        title: '❌ Failed to create task',
        description: error.response?.data?.message || 'Please try again later',
        variant: 'destructive',
      });
    },
    onSettled: () => {
      setIsSubmitting(false);
    },
  });

  const onSubmit = async (data: CreateTodoForm) => {
    setIsSubmitting(true);
    createTodoMutation.mutate(data);
  };

  const handleCancel = () => {
    if (form.formState.isDirty) {
      if (confirm('You have unsaved changes. Are you sure you want to leave?')) {
        setLocation('/todos');
      }
    } else {
      setLocation('/todos');
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 pt-16">
        <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8">
          {/* Header Section */}
          <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCancel}
              data-testid="button-back"
              className="h-10 w-10 sm:h-11 sm:w-11 hover:bg-muted transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Create New Task
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Add a new task to your productivity flow
              </p>
            </div>
          </div>

          {/* Form Card */}
          <Card className="shadow-lg border-0 bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-4 sm:pb-6">
              <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
                <div className="p-1.5 bg-primary/10 rounded-lg">
                  <Plus className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                Add New Task
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-6 sm:pb-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 sm:space-y-8">
                  {/* Title Field */}
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold flex items-center justify-between">
                          Task Title
                          <span className="text-xs font-normal text-muted-foreground">
                            {field.value.length}/100
                          </span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="What needs to be done?"
                            data-testid="input-title"
                            className="h-12 text-base border-2 focus:border-primary transition-colors"
                            maxLength={100}
                          />
                        </FormControl>
                        <FormMessage className="text-sm" />
                      </FormItem>
                    )}
                  />

                  {/* Description Field */}
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold flex items-center justify-between">
                          Description
                          <span className="text-xs font-normal text-muted-foreground">
                            {field.value?.length || 0}/500
                          </span>
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Add more details about your task (optional)"
                            rows={4}
                            data-testid="input-description"
                            className="resize-none border-2 focus:border-primary transition-colors text-base min-h-[120px]"
                            maxLength={500}
                          />
                        </FormControl>
                        <FormMessage className="text-sm" />
                      </FormItem>
                    )}
                  />

                  {/* Due Date Field */}
                  <FormField
                    control={form.control}
                    name="dueDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Due Date (Optional)
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="date"
                            data-testid="input-due-date"
                            className="h-12 border-2 focus:border-primary transition-colors"
                            min={new Date().toISOString().split('T')[0]}
                          />
                        </FormControl>
                        <FormMessage className="text-sm" />
                      </FormItem>
                    )}
                  />

                  {/* Action Buttons */}
                  <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-border">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCancel}
                      data-testid="button-cancel"
                      className="h-12 sm:h-11 flex-1 sm:flex-none sm:px-8 border-2 hover:bg-muted/50 transition-all"
                      disabled={isSubmitting}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting || !form.formState.isValid}
                      data-testid="button-create"
                      className="h-12 sm:h-11 flex-1 sm:flex-none sm:px-8 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Creating Task...</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Plus className="w-4 h-4" />
                          <span>Create Task</span>
                        </div>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Quick Tips */}
          <div className="mt-6 sm:mt-8 p-4 bg-muted/30 rounded-lg border">
            <h3 className="font-semibold text-sm flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4" />
              Quick Tips
            </h3>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Keep titles clear and concise</li>
              <li>• Add due dates to stay on track</li>
              <li>• Use descriptions for additional context</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}