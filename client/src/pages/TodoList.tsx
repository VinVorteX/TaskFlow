import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Plus, ListTodo } from 'lucide-react';
import TodoCard from '@/components/TodoCard';
import Navbar from '@/components/Navbar';
import { useTodos, useToggleTodo, useDeleteTodo } from '@/hooks/useTodos';
import type { Todo } from '@/lib/schemas';

export default function TodoList() {
  const [, setLocation] = useLocation();
  const [deletingTodoId, setDeletingTodoId] = useState<string | null>(null);

  const { data: todos, isLoading } = useTodos();
  const toggleTodoMutation = useToggleTodo();
  const deleteTodoMutation = useDeleteTodo();

  const handleEditTodo = (todo: Todo) => {
    setLocation(`/todos/${todo._id}/edit`);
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
      setDeletingTodoId(null);
    }
  };

  const openCreateDialog = () => {
    setLocation('/todos/create');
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
                  key={todo._id}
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
