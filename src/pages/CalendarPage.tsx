// CalendarPage.tsx
import { useState, useMemo } from "react";
import { Box, Typography, Paper, Chip } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";

import { ContactModal } from "@/components/ContactModal"; // import your modal
import { Contact } from "@/types/contact";

interface CalendarPageProps {}

export function CalendarPage({}: CalendarPageProps) {
  const [currentMonth, setCurrentMonth] = useState<Dayjs>(dayjs());
  const [events, setEvents] = useState<Contact[]>([]);
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const startOfMonth = currentMonth.startOf("month");
  const endOfMonth = currentMonth.endOf("month");
  const startDate = startOfMonth.startOf("week");
  const endDate = endOfMonth.endOf("week");

  const days = useMemo(() => {
    const dateArray: Dayjs[] = [];
    let current = startDate;
    while (current.isBefore(endDate) || current.isSame(endDate, "day")) {
      dateArray.push(current);
      current = current.add(1, "day");
    }
    return dateArray;
  }, [startDate, endDate]);

  // Group events by day
  const eventsByDay = useMemo(() => {
    const map: Record<string, Contact[]> = {};
    events.forEach((e) => {
      const key = dayjs(e.birthday).format("YYYY-MM-DD");
      if (!map[key]) map[key] = [];
      map[key].push(e);
    });
    return map;
  }, [events]);

  const isToday = (day: Dayjs) => day.isSame(dayjs(), "day");

  const prevMonth = () => setCurrentMonth(currentMonth.subtract(1, "month"));
  const nextMonth = () => setCurrentMonth(currentMonth.add(1, "month"));

  const handleDayClick = (day: Dayjs) => {
    setSelectedDate(day);
    setIsModalOpen(true);
  };

  const handleSaveContact = (
    contact: Omit<Contact, "id" | "memories" | "createdAt" | "updatedAt">,
  ) => {
    const newContact: Contact = {
      ...contact,
      id: Date.now().toString(),
      memories: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setEvents([...events, newContact]);
  };

  return (
    <Box className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">
        Calendar - {currentMonth.format("DD MMMM YYYY")}
      </h1>
      {/* Header */}
      <Box
        className="flex items-center bg-primary justify-between mb-4 rounded-full"
        sx={{
          color: "white",
          px: 3,
          py: 2,
        }}
      >
        <button onClick={prevMonth} style={{ color: "white" }}>
          &lt;
        </button>
        <Typography variant="h5">{currentMonth.format("MMMM YYYY")}</Typography>
        <button onClick={nextMonth} style={{ color: "white" }}>
          &gt;
        </button>
      </Box>

      {/* Weekdays */}
      <Box className="grid grid-cols-7 text-center mb-1">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <Typography
            key={d}
            variant="subtitle2"
            sx={{ fontWeight: 600, fontSize: 12 }}
          >
            {d}
          </Typography>
        ))}
      </Box>

      {/* Calendar grid */}
      <Box className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const dayKey = day.format("YYYY-MM-DD");
          const dayEvents = eventsByDay[dayKey] || [];

          return (
            <Paper
              key={dayKey}
              className={`flex flex-col border rounded p-1 cursor-pointer ${
                day.isSame(currentMonth, "month") ? "" : "bg-gray-100"
              } ${isToday(day) ? "border-2 border-primary.main" : ""}`}
              sx={{ height: 80 }}
              elevation={1}
              onClick={() => handleDayClick(day)}
            >
              <Typography
                variant="subtitle2"
                sx={{ fontSize: 12, fontWeight: 600, mb: 0.5 }}
              >
                {day.date()}
              </Typography>
              <Box className="flex flex-col gap-0.5 overflow-y-auto max-h-50">
                {dayEvents.map((e) => (
                  <Chip
                    key={e.id}
                    label={e.name}
                    size="small"
                    sx={{
                      bgcolor: "primary.main",
                      color: "white",
                      height: 22,
                      fontSize: 11,
                    }}
                  />
                ))}
              </Box>
            </Paper>
          );
        })}
      </Box>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={(contact) => {
          handleSaveContact(contact);
          setIsModalOpen(false);
        }}
        editContact={
          selectedDate
            ? {
                name: "",
                relationship: "",
                birthday: selectedDate.toDate(),
                id: "",
                memories: [],
                createdAt: new Date(),
                updatedAt: new Date(),
              }
            : null
        }
      />
    </Box>
  );
}
