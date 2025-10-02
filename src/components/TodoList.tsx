import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Edit2, Check, X, Circle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}

type FilterType = "all" | "active" | "completed";

export const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [filter, setFilter] = useState<FilterType>("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: inputValue.trim(),
        completed: false,
        priority,
      };
      setTodos([newTodo, ...todos]);
      setInputValue("");
      setPriority("medium");
    }
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditValue(todo.text);
  };

  const saveEdit = (id: string) => {
    if (editValue.trim()) {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, text: editValue.trim() } : todo
        )
      );
    }
    setEditingId(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive text-destructive-foreground";
      case "medium":
        return "bg-warning text-warning-foreground";
      case "low":
        return "bg-success text-success-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-3">
          My Tasks
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          Stay organized and productive
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6 animate-scale-in">
        <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
          <p className="text-2xl sm:text-3xl font-bold text-foreground">{todos.length}</p>
          <p className="text-xs sm:text-sm text-muted-foreground">Total</p>
        </div>
        <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
          <p className="text-2xl sm:text-3xl font-bold text-accent">{activeCount}</p>
          <p className="text-xs sm:text-sm text-muted-foreground">Active</p>
        </div>
        <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
          <p className="text-2xl sm:text-3xl font-bold text-success">{completedCount}</p>
          <p className="text-xs sm:text-sm text-muted-foreground">Done</p>
        </div>
      </div>

      {/* Add Todo Section */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 shadow-md border border-border mb-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <Input
            type="text"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTodo()}
            className="flex-1 h-12 text-base"
          />
          <Button
            onClick={addTodo}
            className="h-12 px-6 bg-gradient-primary hover:opacity-90 transition-all"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Task
          </Button>
        </div>

        {/* Priority Selector */}
        <div className="flex gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground self-center mr-2">Priority:</span>
          {(["low", "medium", "high"] as const).map((p) => (
            <Badge
              key={p}
              onClick={() => setPriority(p)}
              className={cn(
                "cursor-pointer transition-all hover:scale-105",
                priority === p ? getPriorityColor(p) : "bg-muted text-muted-foreground"
              )}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </Badge>
          ))}
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {(["all", "active", "completed"] as const).map((f) => (
          <Button
            key={f}
            onClick={() => setFilter(f)}
            variant={filter === f ? "default" : "outline"}
            className={cn(
              "transition-all whitespace-nowrap",
              filter === f && "bg-gradient-primary"
            )}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </Button>
        ))}
        {completedCount > 0 && (
          <Button
            onClick={clearCompleted}
            variant="outline"
            className="ml-auto text-destructive hover:text-destructive whitespace-nowrap"
          >
            Clear Completed
          </Button>
        )}
      </div>

      {/* Todo List */}
      <div className="space-y-3">
        {filteredTodos.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <Circle className="h-16 w-16 mx-auto text-muted-foreground/20 mb-4" />
            <p className="text-muted-foreground text-lg">
              {filter === "completed"
                ? "No completed tasks yet"
                : filter === "active"
                ? "No active tasks"
                : "No tasks yet. Add one to get started!"}
            </p>
          </div>
        ) : (
          filteredTodos.map((todo, index) => (
            <div
              key={todo.id}
              className="bg-card rounded-xl p-4 shadow-sm border border-border hover:shadow-md transition-all animate-fade-in group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-3">
                {/* Complete Button */}
                <button
                  onClick={() => toggleComplete(todo.id)}
                  className="mt-1 flex-shrink-0 transition-transform hover:scale-110"
                >
                  {todo.completed ? (
                    <CheckCircle2 className="h-6 w-6 text-success" />
                  ) : (
                    <Circle className="h-6 w-6 text-muted-foreground hover:text-primary" />
                  )}
                </button>

                {/* Todo Content */}
                <div className="flex-1 min-w-0">
                  {editingId === todo.id ? (
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && saveEdit(todo.id)}
                        className="flex-1"
                        autoFocus
                      />
                      <Button
                        size="sm"
                        onClick={() => saveEdit(todo.id)}
                        className="bg-success hover:bg-success/90"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={cancelEdit}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <p
                        className={cn(
                          "text-base sm:text-lg break-words transition-all",
                          todo.completed &&
                            "line-through text-muted-foreground opacity-60"
                        )}
                      >
                        {todo.text}
                      </p>
                      <Badge
                        className={cn(
                          "mt-2 text-xs",
                          getPriorityColor(todo.priority)
                        )}
                      >
                        {todo.priority}
                      </Badge>
                    </>
                  )}
                </div>

                {/* Action Buttons */}
                {editingId !== todo.id && (
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => startEdit(todo)}
                      className="hover:bg-accent hover:text-accent-foreground"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteTodo(todo.id)}
                      className="hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
