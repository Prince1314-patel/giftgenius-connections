import { User, Bell, Palette, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface SettingsPageProps {
  userName: string;
  userEmail: string;
  onLogout: () => void;
}

export function SettingsPage({ userName, userEmail, onLogout }: SettingsPageProps) {
  const settingsItems = [
    { icon: User, label: 'Profile', description: 'Update your personal information' },
    { icon: Bell, label: 'Notifications', description: 'Manage your reminder preferences' },
    { icon: Palette, label: 'Appearance', description: 'Customize the look and feel' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-primary backdrop-blur border-b border-gray-200">
        <div className="px-6 py-[1.9rem]">
          <h1 className="text-3xl font-bold text-white">Settings</h1>
        </div>
      </header>

      {/* Content */}
      <div className="px-6 py-6 max-w-3xl mx-auto space-y-6">

        {/* User Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-lg"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white text-2xl font-semibold">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{userName}</h2>
            <p className="text-gray-500">{userEmail}</p>
          </div>
        </motion.div>

        {/* Settings Options */}
        <div className="space-y-3">
          {settingsItems.map((item, index) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="w-full flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                <item.icon className="h-6 w-6 text-pink-500" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-gray-900">{item.label}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Sign Out */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            variant="outline"
            className="w-full border-red-500 text-red-500 hover:bg-red-50 flex items-center justify-center gap-2"
            onClick={onLogout}
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </Button>
        </motion.div>
      </div>
    </div>
  );
}