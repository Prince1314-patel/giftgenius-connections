// ContactDetailPage.tsx
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Edit2, Trash2 } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { AvatarInitials } from "@/components/AvatarInitials";
import { MemoryFeed } from "@/components/MemoryFeed";
import { ContactModal } from "@/components/ContactModal";
import { Contact } from "@/types/contact";
import { getAge, getDaysUntilBirthday } from "@/lib/dateUtils";

interface ContactDetailPageProps {
  getContact: (id: string) => Contact | undefined;
  onUpdateContact: (id: string, updates: Partial<Contact>) => void;
  onDeleteContact: (id: string) => void;
  onAddMemory: (contactId: string, content: string) => void;
  onDeleteMemory: (contactId: string, memoryId: string) => void;
}

export function ContactDetailPage({
  getContact,
  onUpdateContact,
  onDeleteContact,
  onAddMemory,
  onDeleteMemory,
}: ContactDetailPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const contact = id ? getContact(id) : undefined;

  if (!contact) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Contact not found</p>
          <Button variant="outline" onClick={() => navigate("/dashboard")}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const age = getAge(contact.birthday);
  const daysUntilBirthday = getDaysUntilBirthday(contact.birthday);

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this contact?")) {
      onDeleteContact(contact.id);
      navigate("/dashboard");
    }
  };

  const handleEditSave = (
    updates: Omit<Contact, "id" | "memories" | "createdAt" | "updatedAt">
  ) => {
    onUpdateContact(contact.id, updates);
    setIsEditModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-border px-4 md:px-6 py-4 flex items-center justify-between shadow-sm">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="hidden md:inline">Back</span>
        </button>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsEditModalOpen(true)}
          >
            <Edit2 className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="px-4 md:px-6 py-8 border-b border-border max-w-4xl mx-auto flex flex-col md:flex-row items-center md:items-center justify-between gap-6 bg-white rounded-lg shadow-md mt-6"
      >
        {/* Avatar */}
        <AvatarInitials name={contact.name} size="xl" />

        {/* Name & Relationship */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold text-foreground">{contact.name}</h1>
          <p className="text-muted-foreground mt-1">
            {contact.relationship} • {age} years old
          </p>
        </div>

        {/* Birthday Countdown */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4, type: "spring" }}
          className="mt-4 md:mt-0 rounded-xl bg-rose-100 p-4 w-full md:w-auto inline-block text-center"
        >
          <p className="text-sm text-muted-foreground mb-1">Days until birthday</p>
          <p className="text-2xl md:text-3xl font-bold text-primary">
            {daysUntilBirthday === 0 ? "Today! 🎉" : daysUntilBirthday}
          </p>
        </motion.div>
      </motion.div>

      {/* Memories Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="px-4 md:px-6 py-6 max-w-4xl mx-auto bg-white rounded-lg shadow-sm mt-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">
            Notes & Preferences
          </h2>
          <span className="text-sm text-muted-foreground">
            {contact.memories.length}{" "}
            {contact.memories.length === 1 ? "note" : "notes"}
          </span>
        </div>

        <MemoryFeed
          memories={contact.memories}
          onAddMemory={(content) => onAddMemory(contact.id, content)}
          onDeleteMemory={(memoryId) => onDeleteMemory(contact.id, memoryId)}
        />
      </motion.div>

      {/* Edit Modal */}
      <ContactModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleEditSave}
        editContact={contact}
      />
    </div>
  );
}