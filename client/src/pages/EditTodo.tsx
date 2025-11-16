import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useLocation, useParams } from 'wouter';
import { useTodos, useUpdateTodo } from '@/hooks/useTodos';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Save, RotateCcw, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import Navbar from '@/components/Navbar';
import type { Todo } from '@/lib/schemas';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const editTodoSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  description: z.string().max(500, 'Description must be less than 500 characters').optional(),
  completed: z.boolean(),
});

type EditTodoForm = z.infer<typeof editTodoSchema>;

export default function EditTodo() {
  const [, setLocation] = useLocation();
  const { id } = useParams();
  const { toast } = useToast();
  const [hasUnsavedChanges, setHasUnsavedChanges] = React.useState(false);

  const form = useForm<EditTodoForm>({
    resolver: zodResolver(editTodoSchema),
    defaultValues: {
      title: '',
      description: '',
      completed: false,
    },
  });

  const { data: todos, isLoading } = useTodos();
  const updateTodoMutation = useUpdateTodo();

  const todo = todos?.find(t => t._id === id);

  // Set form values when todo is loaded and watch for changes
  React.useEffect(() => {
    if (todo) {
      form.reset({
        title: todo.title,
        description: todo.description || '',
        completed: todo.completed,
      });
    }
  }, [todo, form]);

  // Track form changes
  React.useEffect(() => {
    const subscription = form.watch(() => {
      setHasUnsavedChanges(true);
    });
    return () => subscription.unsubscribe();
  }, [form.watch]);

  const onSubmit = (data: EditTodoForm) => {
    if (id) {
      updateTodoMutation.mutate(
        { id, data },
        {
          onSuccess: () => {
            toast({
              title: '✅ Task updated successfully',
              description: 'Your changes have been saved',
              className: 'bg-green-50 border-green-200 text-green-900',
            });
            setHasUnsavedChanges(false);
            setLocation('/todos');
          },
          onError: (error: any) => {
            toast({
              title: '❌ Failed to update task',
              description: error.response?.data?.message || 'Please try again later',
              variant: 'destructive',
            });
          },
        }
      );
    }
  };

  const handleCancel = () => {
    if (hasUnsavedChanges) {
      if (confirm('You have unsaved changes. Are you sure you want to leave?')) {
        setLocation('/todos');
      }
    } else {
      setLocation('/todos');
    }
  };

  const handleReset = () => {
    if (todo) {
      form.reset({
        title: todo.title,
        description: todo.description || '',
        completed: todo.completed,
      });
      setHasUnsavedChanges(false);
      toast({
        title: 'Changes reset',
        description: 'All changes have been reverted',
      });
    }
  };

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 pt-16">
          <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8">
            <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <Skeleton className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg" />
              <Skeleton className="h-8 sm:h-10 w-64 rounded-lg" />
            </div>
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-4 sm:pb-6">
                <Skeleton className="h-6 w-48 rounded-lg" />
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-24 rounded" />
                  <Skeleton className="h-12 w-full rounded-lg" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32 rounded" />
                  <Skeleton className="h-24 w-full rounded-lg" />
                </div>
                <Skeleton className="h-5 w-40 rounded" />
                <div className="flex flex-col-reverse sm:flex-row gap-3 pt-4">
                  <Skeleton className="h-12 sm:h-11 flex-1 rounded-lg" />
                  <Skeleton className="h-12 sm:h-11 flex-1 rounded-lg" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  if (!todo) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 pt-16">
          <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8">
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/10 flex items-center justify-center">
                <Clock className="w-8 h-8 text-destructive" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">Task Not Found</h1>
              <p className="text-muted-foreground mb-6">The task you're looking for doesn't exist or may have been deleted.</p>
              <Button 
                onClick={() => setLocation('/todos')}
                className="bg-primary hover:bg-primary/90"
              >
                Back to Tasks
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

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
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent truncate">
                Edit Task
              </h1>
              <p className="text-sm text-muted-foreground mt-1 truncate">
                Update your task details and status
              </p>
            </div>
          </div>

          {/* Task Metadata */}
          <div className="flex flex-wrap items-center gap-3 mb-6 p-4 bg-muted/30 rounded-lg border">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Created:</span>
              <span className="font-medium">{format(new Date(todo.createdAt), 'MMM d, yyyy')}</span>
            </div>
            {/* {todo.dueDate && (
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Due:</span>
                <span className="font-medium">{format(new Date(todo.dueDate), 'MMM d, yyyy')}</span>
              </div>
            )} */}
            {hasUnsavedChanges && (
              <div className="flex items-center gap-2 text-sm text-amber-600 ml-auto">
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                <span>Unsaved changes</span>
              </div>
            )}
          </div>

          {/* Form Card */}
          <Card className="shadow-lg border-0 bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-4 sm:pb-6">
              <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
                <div className={cn(
                  "p-1.5 rounded-lg",
                  todo.completed ? "bg-green-500/10" : "bg-primary/10"
                )}>
                  <CheckCircle2 className={cn(
                    "w-5 h-5 sm:w-6 sm:h-6",
                    todo.completed ? "text-green-600" : "text-primary"
                  )} />
                </div>
                Edit Task Details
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

                  {/* Completion Checkbox */}
                  <FormField
                    control={form.control}
                    name="completed"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 bg-muted/20 rounded-lg border">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="checkbox-completed"
                            className={cn(
                              "w-5 h-5 sm:w-6 sm:h-6 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500",
                              field.value && "bg-green-500 border-green-500"
                            )}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-base font-semibold cursor-pointer">
                            Mark as completed
                          </FormLabel>
                          <p className="text-sm text-muted-foreground">
                            {field.value 
                              ? "This task is marked as completed" 
                              : "This task is currently active"
                            }
                          </p>
                        </div>
                      </FormItem>
                    )}
                  />

                  {/* Action Buttons */}
                  <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-border">
                    <div className="flex flex-col sm:flex-row gap-3 sm:flex-1">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleCancel}
                        data-testid="button-cancel"
                        className="h-12 sm:h-11 flex-1 sm:flex-none sm:px-6 border-2 hover:bg-muted/50 transition-all"
                        disabled={updateTodoMutation.isPending}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        className="h-12 sm:h-11 flex-1 sm:flex-none sm:px-6 border-2 hover:bg-muted/50 transition-all"
                        disabled={!hasUnsavedChanges || updateTodoMutation.isPending}
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                    <Button
                      type="submit"
                      disabled={updateTodoMutation.isPending || !hasUnsavedChanges}
                      data-testid="button-update"
                      className="h-12 sm:h-11 flex-1 sm:flex-none sm:px-8 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {updateTodoMutation.isPending ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Saving Changes...</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Save className="w-4 h-4" />
                          <span>Save Changes</span>
                        </div>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}