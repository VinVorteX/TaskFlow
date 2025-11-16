import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import axiosInstance from '@/lib/axios';
import { useToast } from '@/hooks/use-toast';
import { todosResponseSchema, todoResponseSchema, type Todo } from '@/lib/schemas';

export const useTodos = () => {
  return useQuery<Todo[]>({
    queryKey: ['/api/todos'],
    queryFn: async () => {
      const response = await axiosInstance.get('/todos');
      const validatedResponse = todosResponseSchema.parse(response.data);
      return validatedResponse.data;
    },
  });
};

export const useCreateTodo = () => {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: { title: string; description?: string }) => {
      const response = await axiosInstance.post('/todos', data);
      const validatedResponse = todoResponseSchema.parse(response.data);
      return validatedResponse.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/todos'] });
      toast({
        title: 'Todo created',
        description: 'Your task has been added successfully',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to create todo',
        description: error.response?.data?.message || 'Could not create todo',
        variant: 'destructive',
      });
    },
  });
};

export const useUpdateTodo = () => {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Todo> }) => {
      const response = await axiosInstance.patch(`/todos/${id}`, data);
      const validatedResponse = todoResponseSchema.parse(response.data);
      return validatedResponse.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/todos'] });
      toast({
        title: 'Todo updated',
        description: 'Your task has been updated successfully',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to update todo',
        description: error.response?.data?.message || 'Could not update todo',
        variant: 'destructive',
      });
    },
  });
};

export const useDeleteTodo = () => {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (id: string) => {
      await axiosInstance.delete(`/todos/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/todos'] });
      toast({
        title: 'Todo deleted',
        description: 'Your task has been removed',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to delete todo',
        description: error.response?.data?.message || 'Could not delete todo',
        variant: 'destructive',
      });
    },
  });
};

export const useToggleTodo = () => {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await axiosInstance.patch(`/todos/${id}/toggle`);
      const validatedResponse = todoResponseSchema.parse(response.data);
      return validatedResponse.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/todos'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to update todo',
        description: error.response?.data?.message || 'Could not update todo',
        variant: 'destructive',
      });
    },
  });
};