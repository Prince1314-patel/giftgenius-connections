import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { Contact, RELATIONSHIP_OPTIONS } from '@/types/contact';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (contact: Omit<Contact, 'id' | 'memories' | 'createdAt' | 'updatedAt'>) => void;
  editContact?: Contact | null;
}

export function ContactModal({ isOpen, onClose, onSave, editContact }: ContactModalProps) {
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [customRelation, setCustomRelation] = useState('');
  const [birthday, setBirthday] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (editContact) {
      setName(editContact.name);
      setRelationship(editContact.relationship);
      setBirthday(editContact.birthday.toISOString().split('T')[0]);
    }
  }, [editContact]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const finalRelation =
      relationship === 'Other' ? customRelation : relationship;

    if (!name || !finalRelation || !birthday) return;

    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 500));

    onSave({
      name,
      relationship: finalRelation,
      birthday: new Date(birthday),
    });

    setIsLoading(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 🌫️ Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40"
            onClick={onClose}
          />

          {/* 📦 Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-white/10">

              {/* 🖼️ Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/animations/teddy_gift.jpg')",
                }}
              />

              {/* 🌑 Light Dark Overlay (for readability) */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/30 to-black/50" />

              {/* 📦 Content */}
              <div className="relative z-10 p-6 text-white">

                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold drop-shadow-md">
                    {editContact ? 'Edit Contact' : 'Add New Contact'}
                  </h2>

                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="rounded-full p-2 bg-black/40 hover:bg-black/60"
                  >
                    <X className="h-5 w-5 text-white" />
                  </motion.button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Name */}
                  <div className="space-y-2">
                    <Label className="drop-shadow-md">Name</Label>
                    <Input
                      placeholder="Enter full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-black/50 border border-white/20 text-white placeholder:text-white/70 focus:bg-black/60"
                    />
                  </div>

                  {/* Relationship */}
                  <div className="space-y-2">
                    <Label className="drop-shadow-md">Relationship</Label>
                    <Select value={relationship} onValueChange={setRelationship}>
                      <SelectTrigger className="h-11 rounded-xl bg-black/50 border border-white/20 text-white">
                        <SelectValue placeholder="Select relationship" />
                      </SelectTrigger>

                      <SelectContent>
                        {RELATIONSHIP_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                        {!RELATIONSHIP_OPTIONS.includes('Other') && (
                          <SelectItem value="Other">Other</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Custom Relation */}
                  <AnimatePresence>
                    {relationship === 'Other' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-2"
                      >
                        <Label className="drop-shadow-md">Custom Relationship</Label>
                        <Input
                          placeholder="Enter relationship"
                          value={customRelation}
                          onChange={(e) => setCustomRelation(e.target.value)}
                          required
                          className="bg-black/50 border border-white/20 text-white placeholder:text-white/70 focus:bg-black/60"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Birthday */}
                  <div className="space-y-2">
                    <Label className="drop-shadow-md">Birthday</Label>
                    <Input
                      type="date"
                      value={birthday}
                      onChange={(e) => setBirthday(e.target.value)}
                      required
                      className="bg-black/50 border border-white/20 text-white"
                    />
                  </div>

                  {/* Submit */}
                  <motion.div whileTap={{ scale: 0.97 }}>
                    <Button
                      type="submit"
                      className="w-full h-11 rounded-xl bg-white text-black hover:bg-white/90"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Saving...' : 'Save Contact'}
                    </Button>
                  </motion.div>

                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}