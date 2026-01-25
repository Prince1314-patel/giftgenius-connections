import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AvatarInitials } from '@/components/AvatarInitials';
import { MemoryFeed } from '@/components/MemoryFeed';
import { ContactModal } from '@/components/ContactModal';
import { Contact } from '@/types/contact';
import { getAge, getDaysUntilBirthday } from '@/lib/dateUtils';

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
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Contact not found</p>
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const age = getAge(contact.birthday);
  const daysUntilBirthday = getDaysUntilBirthday(contact.birthday);

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this contact?')) {
      onDeleteContact(contact.id);
      navigate('/dashboard');
    }
  };

  const handleEditSave = (updates: Omit<Contact, 'id' | 'memories' | 'createdAt' | 'updatedAt'>) => {
    onUpdateContact(contact.id, updates);
    setIsEditModalOpen(false);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="flex items-center justify-between px-4 md:px-6 py-4">
          <button
            onClick={() => navigate('/dashboard')}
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
        </div>
      </header>

      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 md:px-6 py-8 border-b border-border"
      >
        <div className="flex items-center gap-4 mb-6">
          <AvatarInitials name={contact.name} size="lg" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">{contact.name}</h1>
            <p className="text-muted-foreground">
              {contact.relationship} • {age} years old
            </p>
          </div>
        </div>

        {/* Birthday Countdown */}
        <div className="rounded-2xl bg-coral-50 p-4">
          <p className="text-sm text-muted-foreground mb-1">Days until birthday</p>
          <p className="text-3xl font-bold text-primary">
            {daysUntilBirthday === 0 ? "Today! 🎉" : daysUntilBirthday}
          </p>
        </div>
      </motion.div>

      {/* Memories Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="px-4 md:px-6 py-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">
            Notes & Preferences
          </h2>
          <span className="text-sm text-muted-foreground">
            {contact.memories.length} {contact.memories.length === 1 ? 'note' : 'notes'}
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
