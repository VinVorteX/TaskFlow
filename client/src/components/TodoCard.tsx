import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import type { Todo } from '@shared/schema';

interface TodoCardProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export default function TodoCard({ todo, onToggle, onEdit, onDelete }: TodoCardProps) {
  return (
    <Card 
      className="p-4 hover-elevate transition-shadow"
      data-testid={`card-todo-${todo.id}`}
    >
      <div className="flex items-start gap-4">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={() => onToggle(todo.id)}
          className="mt-1 w-6 h-6 rounded"
          data-testid={`checkbox-todo-${todo.id}`}
        />
        
        <div className="flex-1 min-w-0">
          <h3 
            className={`text-base font-medium ${
              todo.completed ? 'line-through opacity-60' : ''
            }`}
            data-testid={`text-todo-title-${todo.id}`}
          >
            {todo.title}
          </h3>
          
          {todo.description && (
            <p 
              className={`text-sm mt-1 ${
                todo.completed ? 'line-through opacity-60' : 'text-muted-foreground'
              }`}
              data-testid={`text-todo-description-${todo.id}`}
            >
              {todo.description}
            </p>
          )}
          
          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
            <span data-testid={`text-todo-created-${todo.id}`}>
              Created {format(new Date(todo.createdAt), 'MMM d, yyyy')}
            </span>
            {todo.dueDate && (
              <span className="flex items-center gap-1" data-testid={`text-todo-due-${todo.id}`}>
                <Calendar className="w-3 h-3" />
                Due {format(new Date(todo.dueDate), 'MMM d, yyyy')}
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(todo)}
            data-testid={`button-edit-${todo.id}`}
          >
            <Pencil className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(todo.id)}
            data-testid={`button-delete-${todo.id}`}
          >
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
