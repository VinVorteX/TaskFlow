import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { useAuthStore } from "@/store/auth";
import ProtectedRoute from "@/components/ProtectedRoute";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import TodoList from "@/pages/TodoList";
import CreateTodo from "@/pages/CreateTodo";
import EditTodo from "@/pages/EditTodo";
import Profile from "@/pages/Profile";
import NotFound from "@/pages/not-found";

function Router() {
  const token = useAuthStore((state) => state.token);

  return (
    <Switch>
      <Route path="/">
        {token ? <Redirect to="/todos" /> : <Redirect to="/login" />}
      </Route>
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/reset-password" component={ResetPassword} />
      <Route path="/todos">
        <ProtectedRoute>
          <TodoList />
        </ProtectedRoute>
      </Route>
      <Route path="/todos/create">
        <ProtectedRoute>
          <CreateTodo />
        </ProtectedRoute>
      </Route>
      <Route path="/todos/:id/edit">
        <ProtectedRoute>
          <EditTodo />
        </ProtectedRoute>
      </Route>
      <Route path="/profile">
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
