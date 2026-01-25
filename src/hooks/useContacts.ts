import { useState, useCallback } from 'react';
import { Contact, Memory } from '@/types/contact';

// Mock data for demonstration
const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    relationship: 'Friend',
    birthday: new Date(1995, 2, 15),
    memories: [
      { id: 'm1', content: 'Loves oat milk lattes and hiking on weekends', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { id: 'm2', content: 'Mentioned wanting a new cookbook for Italian recipes', createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Michael Chen',
    relationship: 'Colleague',
    birthday: new Date(1988, 10, 8),
    memories: [
      { id: 'm3', content: 'Big fan of sci-fi books, especially Dune', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'Emma Williams',
    relationship: 'Family',
    birthday: new Date(1960, 5, 22),
    memories: [
      { id: 'm4', content: 'Collects vintage tea cups', createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) },
      { id: 'm5', content: 'Loves gardening and wants a new set of tools', createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>(mockContacts);
  const [isLoading, setIsLoading] = useState(false);

  const addContact = useCallback((contact: Omit<Contact, 'id' | 'memories' | 'createdAt' | 'updatedAt'>) => {
    const newContact: Contact = {
      ...contact,
      id: Date.now().toString(),
      memories: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setContacts(prev => [...prev, newContact]);
    return newContact;
  }, []);

  const updateContact = useCallback((id: string, updates: Partial<Contact>) => {
    setContacts(prev => prev.map(contact => 
      contact.id === id 
        ? { ...contact, ...updates, updatedAt: new Date() }
        : contact
    ));
  }, []);

  const deleteContact = useCallback((id: string) => {
    setContacts(prev => prev.filter(contact => contact.id !== id));
  }, []);

  const addMemory = useCallback((contactId: string, content: string) => {
    const newMemory: Memory = {
      id: Date.now().toString(),
      content,
      createdAt: new Date(),
    };
    setContacts(prev => prev.map(contact => 
      contact.id === contactId 
        ? { ...contact, memories: [newMemory, ...contact.memories], updatedAt: new Date() }
        : contact
    ));
    return newMemory;
  }, []);

  const deleteMemory = useCallback((contactId: string, memoryId: string) => {
    setContacts(prev => prev.map(contact => 
      contact.id === contactId 
        ? { ...contact, memories: contact.memories.filter(m => m.id !== memoryId), updatedAt: new Date() }
        : contact
    ));
  }, []);

  const getContact = useCallback((id: string) => {
    return contacts.find(contact => contact.id === id);
  }, [contacts]);

  return {
    contacts,
    isLoading,
    addContact,
    updateContact,
    deleteContact,
    addMemory,
    deleteMemory,
    getContact,
  };
}
