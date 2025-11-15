import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, ListTodo } from 'lucide-react';
import axiosInstance from '@/lib/axios';
import TodoCard from '@/components/TodoCard';
import TodoDialog from '@/components/TodoDialog';
import Navbar from '@/components/Navbar';
import type { Todo } from '@shared/schema';

export default function TodoList() {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [deletingTodoId, setDeletingTodoId] = useState<string | null>(null);

  const { data: todos, isLoading } = useQuery<Todo[]>({
    queryKey: ['/api/todos'],
  });

  const createTodoMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await axiosInstance.post('/todos', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/todos'] });
      setIsDialogOpen(false);
      toast({
        title: 'Todo created',
        description: 'Your task has been added successfully',
      });
    },
    onError: () => {
      toast({
        title: 'Failed to create todo',
        variant: 'destructive',
      });
    },
  });

  const updateTodoMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await axiosInstance.patch(`/todos/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/todos'] });
      setIsDialogOpen(false);
      setEditingTodo(null);
      toast({
        title: 'Todo updated',
        description: 'Your task has been updated successfully',
      });
    },
    onError: () => {
      toast({
        title: 'Failed to update todo',
        variant: 'destructive',
      });
    },
  });

  const toggleTodoMutation = useMutation({
    mutationFn: async (id: string) => {
      const todo = todos?.find((t) => t.id === id);
      if (!todo) return;
      const response = await axiosInstance.patch(`/todos/${id}`, {
        completed: !todo.completed,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/todos'] });
    },
    onError: () => {
      toast({
        title: 'Failed to update todo',
        variant: 'destructive',
      });
    },
  });

  const deleteTodoMutation = useMutation({
    mutationFn: async (id: string) => {
      await axiosInstance.delete(`/todos/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/todos'] });
      setDeletingTodoId(null);
      toast({
        title: 'Todo deleted',
        description: 'Your task has been removed',
      });
    },
    onError: () => {
      toast({
        title: 'Failed to delete todo',
        variant: 'destructive',
      });
    },
  });

  const handleCreateTodo = (data: any) => {
    createTodoMutation.mutate(data);
  };

  const handleUpdateTodo = (data: any) => {
    if (editingTodo) {
      updateTodoMutation.mutate({ id: editingTodo.id, data });
    }
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setIsDialogOpen(true);
  };

  const handleToggleTodo = (id: string) => {
    toggleTodoMutation.mutate(id);
  };

  const handleDeleteTodo = (id: string) => {
    setDeletingTodoId(id);
  };

  const confirmDelete = () => {
    if (deletingTodoId) {
      deleteTodoMutation.mutate(deletingTodoId);
    }
  };

  const openCreateDialog = () => {
    setEditingTodo(null);
    setIsDialogOpen(true);
  };

  const completedCount = todos?.filter((t) => t.completed).length || 0;
  const totalCount = todos?.length || 0;

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-4xl mx-auto p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold" data-testid="text-page-title">
                My Tasks
              </h1>
              {!isLoading && (
                <p className="text-sm text-muted-foreground mt-1" data-testid="text-task-count">
                  {completedCount} of {totalCount} completed
                </p>
              )}
            </div>
            <Button
              onClick={openCreateDialog}
              className="gap-2"
              data-testid="button-new-todo"
            >
              <Plus className="w-5 h-5" />
              New Todo
            </Button>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-24 rounded-lg" data-testid={`skeleton-todo-${i}`} />
              ))}
            </div>
          ) : todos && todos.length > 0 ? (
            <div className="space-y-4">
              {todos.map((todo) => (
                <TodoCard
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggleTodo}
                  onEdit={handleEditTodo}
                  onDelete={handleDeleteTodo}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16" data-testid="empty-state">
              <ListTodo className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-lg font-medium mb-2">No tasks yet</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Create your first todo to get started
              </p>
              <Button onClick={openCreateDialog} data-testid="button-create-first-todo">
                Create your first todo
              </Button>
            </div>
          )}
        </div>

        <TodoDialog
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          onSubmit={editingTodo ? handleUpdateTodo : handleCreateTodo}
          todo={editingTodo}
          isLoading={createTodoMutation.isPending || updateTodoMutation.isPending}
        />

        <AlertDialog open={!!deletingTodoId} onOpenChange={() => setDeletingTodoId(null)}>
          <AlertDialogContent className="max-w-sm">
            <AlertDialogHeader>
              <AlertDialogTitle>Delete todo?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your todo.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                data-testid="button-confirm-delete"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  );
}
