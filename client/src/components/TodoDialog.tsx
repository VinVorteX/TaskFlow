import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { insertTodoSchema, type Todo } from '@shared/schema';
import { z } from 'zod';
import { useEffect } from 'react';

type TodoFormData = z.infer<typeof insertTodoSchema>;

interface TodoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: TodoFormData) => void;
  todo?: Todo | null;
  isLoading?: boolean;
}

export default function TodoDialog({ open, onOpenChange, onSubmit, todo, isLoading }: TodoDialogProps) {
  const form = useForm<TodoFormData>({
    resolver: zodResolver(insertTodoSchema),
    defaultValues: {
      title: '',
      description: '',
      dueDate: '',
      completed: false,
    },
  });

  useEffect(() => {
    if (open) {
      if (todo) {
        form.reset({
          title: todo.title,
          description: todo.description || '',
          dueDate: todo.dueDate || '',
          completed: todo.completed,
        });
      } else {
        form.reset({
          title: '',
          description: '',
          dueDate: '',
          completed: false,
        });
      }
    }
  }, [open, todo, form]);

  const handleSubmit = (data: TodoFormData) => {
    onSubmit(data);
  };

  const handleOpenChange = (newOpen: boolean) => {
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {todo ? 'Edit Todo' : 'Create New Todo'}
          </DialogTitle>
          <DialogDescription>
            {todo ? 'Update your todo item' : 'Add a new task to your list'}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 pt-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">Title</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="What needs to be done?"
                      className="h-12"
                      data-testid="input-todo-title"
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Add more details..."
                      className="resize-none h-32"
                      data-testid="input-todo-description"
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="dueDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">Due Date (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="date"
                      className="h-12"
                      data-testid="input-todo-due-date"
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                data-testid="button-cancel-todo"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                data-testid="button-save-todo"
              >
                {isLoading ? 'Saving...' : todo ? 'Update' : 'Create'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
