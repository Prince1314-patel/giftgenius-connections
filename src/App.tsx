import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "@/hooks/useAuth";
import { useContacts } from "@/hooks/useContacts";

import { AppLayout } from "@/components/AppLayout";
import { AuthPage } from "@/pages/AuthPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { ContactDetailPage } from "@/pages/ContactDetailPage";
import { CalendarPage } from "@/pages/CalendarPage";
import { SettingsPage } from "@/pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function AppContent() {
  const {
    user,
    isLoading: authLoading,
    error: authError,
    login,
    signup,
    logout,
    setAuthUser,
    isAuthenticated,
    isInitializing,
  } = useAuth();

  const {
    contacts,
    isLoading: contactsLoading,
    addContact,
    updateContact,
    deleteContact,
    addMemory,
    deleteMemory,
    getContact,
  } = useContacts();

  // Prevent flicker on refresh
  if (isInitializing) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-pulse text-lg font-medium">
          Loading your dashboard...
        </div>
      </div>
    );
  }

  // Auth Page
  if (!isAuthenticated) {
    return (
      <AuthPage
        onLogin={login}
        onSignup={(name, email, password) =>
          signup(name, email, password) // Pass real name for signup
        }
        setAuthUser={setAuthUser}
        isLoading={authLoading}
        error={authError}
      />
    );
  }

  // Main App
  return (
    <AppLayout onLogout={logout}>
      <Routes>

        {/* Redirect root */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <DashboardPage
              contacts={contacts}
              isLoading={contactsLoading}
              userName={user?.name || "User"} // Show real name
              onAddContact={addContact}
            />
          }
        />

        {/* Contact Details */}
        <Route
          path="/contact/:id"
          element={
            <ContactDetailPage
              getContact={getContact}
              onUpdateContact={updateContact}
              onDeleteContact={deleteContact}
              onAddMemory={addMemory}
              onDeleteMemory={deleteMemory}
            />
          }
        />

        {/* Calendar */}
        <Route path="/calendar" element={<CalendarPage />} />

        {/* Settings */}
        <Route
          path="/settings"
          element={
            <SettingsPage
              userName={user?.name || "User"} // Real name
              userEmail={user?.email || ""}
              onLogout={logout}
            />
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </AppLayout>
  );
}

// Root App
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;