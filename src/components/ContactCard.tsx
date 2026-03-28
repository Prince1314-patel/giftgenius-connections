import { Contact } from '@/types/contact';
import { AvatarInitials } from './AvatarInitials';
import { BirthdayBadge } from './BirthdayBadge';
import { formatBirthdayBadge } from '@/lib/dateUtils';
import { motion } from 'framer-motion';

interface ContactCardProps {
  contact: Contact;
  onClick: () => void;
  className?: string; // optional to allow custom sizing
}

export function ContactCard({ contact, onClick, className }: ContactCardProps) {
  const { text, isUrgent } = formatBirthdayBadge(contact.birthday);

  return (
    <motion.button
      whileHover={{ scale: 1.03, boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl bg-card p-3 shadow-sm transition-shadow hover:shadow-md text-left ${className ?? ''}`}
    >
      {/* Avatar */}
      <AvatarInitials name={contact.name} size="sm" />

      {/* Contact Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-foreground truncate text-sm">
          {contact.name}
        </h3>
        <p className="text-xs text-muted-foreground truncate">
          {contact.relationship}
        </p>
      </div>

      {/* Birthday Badge */}
      <BirthdayBadge text={text} isUrgent={isUrgent} />
    </motion.button>
  );
}