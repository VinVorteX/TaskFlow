import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2, Clock, CheckCircle2, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import type { Todo } from '@/lib/schemas';
import { cn } from '@/lib/utils';
import { CardContainer, CardBody, CardItem } from '@/components/ui/3d-card'; // Adjust import path

interface TodoCardProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export default function TodoCard({ todo, onToggle, onEdit, onDelete }: TodoCardProps) {
  return (
    <CardContainer 
      className="w-full h-full py-0"
      containerClassName="py-0 w-full"
    >
      <CardBody className={cn(
        "w-full h-full p-0 rounded-xl",
        "bg-gradient-to-br from-background to-muted/20",
        "border border-border/50",
        "shadow-sm hover:shadow-lg transition-shadow duration-300"
      )}>
        <CardItem
          translateZ="20"
          className="w-full h-full"
        >
          <div 
            className={cn(
              "w-full h-full p-4 sm:p-6 rounded-xl transition-all duration-300",
              "bg-card/80 backdrop-blur-sm",
              "border-l-4",
              todo.completed 
                ? "border-l-green-500 bg-green-50/30 dark:bg-green-950/10 opacity-90" 
                : "border-l-primary bg-gradient-to-r from-card to-card/95 hover:from-card/100",
              "group cursor-pointer"
            )}
            data-testid={`card-todo-${todo._id}`}
          >
            <div className="flex items-start gap-3 sm:gap-4 h-full">
              {/* Checkbox with 3D effect */}
              <CardItem
                translateZ="30"
                rotateZ={todo.completed ? "5" : "0"}
                className="flex-shrink-0 mt-0.5"
              >
                <div className="relative">
                  <Checkbox
                    checked={todo.completed}
                    onCheckedChange={() => onToggle(todo._id)}
                    className={cn(
                      "w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 transition-all duration-300",
                      "shadow-sm hover:shadow-md",
                      todo.completed 
                        ? "bg-green-500 border-green-500 text-white shadow-green-500/25" 
                        : "border-muted-foreground/30 hover:border-primary hover:scale-110",
                      "transform-gpu"
                    )}
                    data-testid={`checkbox-todo-${todo._id}`}
                  />
                  {todo.completed && (
                    <CardItem
                      translateZ="40"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </CardItem>
                  )}
                </div>
              </CardItem>
              
              {/* Content */}
              <div className="flex-1 min-w-0 space-y-3">
                {/* Title and Actions */}
                <div className="flex items-start justify-between gap-2">
                  <CardItem
                    translateZ="25"
                    className="flex-1 min-w-0"
                  >
                    <h3 
                      className={cn(
                        "text-lg font-semibold leading-relaxed break-words",
                        "bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent",
                        todo.completed && "line-through opacity-60"
                      )}
                      data-testid={`text-todo-title-${todo._id}`}
                    >
                      {todo.title}
                    </h3>
                  </CardItem>
                  
                  {/* Desktop Actions */}
                  <CardItem
                    translateZ="30"
                    className="hidden sm:flex items-center gap-1 flex-shrink-0 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(todo);
                      }}
                      data-testid={`button-edit-${todo._id}`}
                      className="h-9 w-9 rounded-full bg-background/80 backdrop-blur-sm border hover:bg-primary/10 hover:scale-110 transition-all duration-200 shadow-sm"
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(todo._id);
                      }}
                      data-testid={`button-delete-${todo._id}`}
                      className="h-9 w-9 rounded-full bg-background/80 backdrop-blur-sm border hover:bg-destructive/10 hover:scale-110 text-destructive transition-all duration-200 shadow-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </CardItem>
                </div>

                {/* Description */}
                {todo.description && (
                  <CardItem
                    translateZ="15"
                    className="transition-all duration-300"
                  >
                    <p 
                      className={cn(
                        "text-sm leading-relaxed break-words",
                        "text-muted-foreground",
                        todo.completed && "line-through opacity-50"
                      )}
                      data-testid={`text-todo-description-${todo._id}`}
                    >
                      {todo.description}
                    </p>
                  </CardItem>
                )}
                
                {/* Metadata */}
                <CardItem
                  translateZ="10"
                  className="flex flex-wrap items-center gap-3 pt-2 text-xs text-muted-foreground"
                >
                  <span 
                    className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-muted/50 backdrop-blur-sm"
                    data-testid={`text-todo-created-${todo._id}`}
                  >
                    <Calendar className="w-3 h-3" />
                    {format(new Date(todo.createdAt), 'MMM d, yyyy')}
                  </span>
                  
                  {todo.updatedAt && todo.updatedAt !== todo.createdAt && (
                    <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400">
                      <Clock className="w-3 h-3" />
                      Updated
                    </span>
                  )}
                </CardItem>
              </div>
              
              {/* Mobile Actions */}
              <CardItem
                translateZ="25"
                className="sm:hidden flex items-center gap-1 flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(todo);
                  }}
                  data-testid={`button-edit-mobile-${todo._id}`}
                  className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm border hover:bg-primary/10"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(todo._id);
                  }}
                  data-testid={`button-delete-mobile-${todo._id}`}
                  className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm border hover:bg-destructive/10 text-destructive"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </CardItem>
            </div>

            {/* Completion Badge */}
            {todo.completed && (
              <CardItem
                translateZ="20"
                rotateY="5"
                className="flex items-center gap-2 mt-4 px-3 py-2 rounded-full bg-green-500/10 border border-green-500/20 w-fit"
              >
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-700">Completed</span>
              </CardItem>
            )}
          </div>
        </CardItem>
      </CardBody>
    </CardContainer>
  );
}