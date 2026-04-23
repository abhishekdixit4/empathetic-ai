import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import {
  Appointment,
  MoodEntry,
  deleteAppointment,
  fetchAppointments,
  fetchMoodEntries,
  saveAppointment,
  saveMoodEntry,
} from "@/services/wellness";

const moodLabels = ["Very Low", "Low", "Neutral", "Good", "Great", "Happy", "Great", "Excellent", "Thriving", "Amazing"];
const moodEmojis = ["😞", "😕", "😐", "🙂", "😊", "😄", "😁", "🤩", "🚀", "✨"];

const toDateKey = (isoDate: string) => new Date(isoDate).toISOString().slice(0, 10);

const relaxationExercises = [
  "Box breathing: inhale 4s, hold 4s, exhale 4s, hold 4s (3 rounds).",
  "5-4-3-2-1 grounding: name things you can sense around you.",
  "One-line journal: write what you feel and what you need right now.",
];

const Dashboard = () => {
  const [mood, setMood] = useState(6);
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showDailyCheckin, setShowDailyCheckin] = useState(false);
  const [dailyMood, setDailyMood] = useState(6);
  const [appointmentName, setAppointmentName] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [showExercises, setShowExercises] = useState(false);
  const [isSavingMood, setIsSavingMood] = useState(false);
  const [isSavingAppointment, setIsSavingAppointment] = useState(false);
  const [deletingAppointmentId, setDeletingAppointmentId] = useState<string | null>(null);

  useEffect(() => {
    setShowDailyCheckin(true);

    const loadData = async () => {
      const [moods, savedAppointments] = await Promise.all([fetchMoodEntries(), fetchAppointments()]);
      setMoodEntries(moods);
      setAppointments(savedAppointments);
      if (moods.length > 0) {
        setMood(moods[moods.length - 1].mood_score);
      }
    };
    void loadData();
  }, []);

  const moodData = useMemo(() => {
    if (moodEntries.length === 0) return [];
    const grouped = moodEntries.reduce<Record<string, { total: number; count: number }>>((acc, entry) => {
      const key = toDateKey(entry.created_at);
      if (!acc[key]) {
        acc[key] = { total: 0, count: 0 };
      }
      acc[key].total += entry.mood_score;
      acc[key].count += 1;
      return acc;
    }, {});

    return Object.entries(grouped)
      .map(([dateKey, value]) => {
        const date = new Date(`${dateKey}T00:00:00`);
        return {
          day: date.toLocaleDateString("en-US", { weekday: "short" }),
          date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
          mood: Number((value.total / value.count).toFixed(1)),
        };
      })
      .slice(-14);
  }, [moodEntries]);

  const averageMood = useMemo(
    () => (moodData.length > 0 ? (moodData.reduce((sum, item) => sum + item.mood, 0) / moodData.length).toFixed(1) : "0"),
    [moodData],
  );
  const trend = moodData.length > 1 ? moodData[moodData.length - 1].mood - moodData[0].mood : 0;

  const greeting = useMemo(() => {
    if (mood <= 3) return "You deserve a gentle pace today. Let's take this step by step.";
    if (mood <= 7) return "You are doing okay. A small reset can keep your balance strong.";
    return "Wonderful energy today. Keep nurturing what is working for you.";
  }, [mood]);

  const copingSuggestions = useMemo(() => {
    if (mood < 4) {
      return [
        "Try 4-7-8 breathing for three rounds.",
        "Take a short break and drink water mindfully.",
        "Reach out to someone you trust for a quick check-in.",
      ];
    }
    if (mood <= 7) {
      return [
        "Take a 10 minute walk to reset your mind.",
        "Write down one small win from today.",
        "Do a 5 minute stretch session between tasks.",
      ];
    }
    return [
      "Use your energy for one meaningful priority task.",
      "Set a 25 minute focus sprint and avoid multitasking.",
      "Capture ideas in a quick notes list while momentum is high.",
    ];
  }, [mood]);

  const onSaveDailyMood = async () => {
    setIsSavingMood(true);
    try {
      const entry = await saveMoodEntry(dailyMood);
      setMood(entry.mood_score);
      setMoodEntries((prev) => [...prev, entry]);
      toast.success("Daily mood check-in saved.");
    } catch {
      toast.error("Unable to save check-in. Please try again.");
    } finally {
      setIsSavingMood(false);
    }
  };

  const onSaveMoodTracker = async () => {
    setIsSavingMood(true);
    try {
      const entry = await saveMoodEntry(mood);
      setMoodEntries((prev) => [...prev, entry]);
      toast.success("Mood entry saved to history.");
    } catch {
      toast.error("Unable to save mood entry.");
    } finally {
      setIsSavingMood(false);
    }
  };

  const onBookAppointment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = appointmentName.trim();
    if (!trimmedName || !appointmentDate || !appointmentTime) {
      toast.error("Please fill name, date, and time.");
      return;
    }

    setIsSavingAppointment(true);
    try {
      const appointment = await saveAppointment(trimmedName, appointmentDate, appointmentTime);
      setAppointments((prev) => [...prev, appointment]);
      setAppointmentName("");
      setAppointmentDate("");
      setAppointmentTime("");
      toast.success("Appointment booked successfully.");
    } catch {
      toast.error("Unable to book appointment right now.");
    } finally {
      setIsSavingAppointment(false);
    }
  };

  const onDeleteAppointment = async (appointmentId: string) => {
    setDeletingAppointmentId(appointmentId);
    try {
      await deleteAppointment(appointmentId);
      setAppointments((prev) => prev.filter((appointment) => appointment.id !== appointmentId));
      toast.success("Appointment deleted.");
    } catch {
      toast.error("Unable to delete appointment.");
    } finally {
      setDeletingAppointmentId(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pb-12 pt-28">
        {showDailyCheckin && (
          <section className="mb-6 rounded-3xl border border-white/20 bg-white/10 p-6 shadow-card backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-foreground">Daily Mental Health Checkup</h2>
            <p className="mt-1 text-sm text-muted-foreground">How are you feeling today?</p>
            <input
              className="mt-4 w-full accent-primary"
              type="range"
              min={1}
              max={10}
              value={dailyMood}
              onChange={(event) => setDailyMood(Number(event.target.value))}
            />
            <p className="mt-2 text-sm text-foreground">Today's mood: {dailyMood}/10</p>
            <button
              type="button"
              onClick={onSaveDailyMood}
              className="mt-4 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Save Today&apos;s Check-in
            </button>
          </section>
        )}

        <section className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-2xl">
          <h1 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
            Welcome back
          </h1>
          <p className="mt-2 text-muted-foreground">{greeting}</p>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-card backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-foreground">Mood Tracker</h2>
            <p className="mt-1 text-sm text-muted-foreground">How are you feeling right now?</p>
            <input
              className="mt-5 w-full accent-primary"
              type="range"
              min={1}
              max={10}
              value={mood}
              onChange={(event) => setMood(Number(event.target.value))}
            />
            <p className="mt-3 text-sm text-foreground">
              Current mood: <span className="font-medium">{mood}/10 - {moodLabels[mood - 1]}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {moodEmojis.map((emoji, index) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setMood(index + 1)}
                  className={`rounded-lg border px-2 py-1 text-base transition ${
                    mood === index + 1
                      ? "border-primary bg-primary/20"
                      : "border-white/20 bg-black/10 hover:bg-black/20"
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onSaveMoodTracker}
              disabled={isSavingMood}
              className="mt-4 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSavingMood ? "Saving..." : "Save Mood Entry"}
            </button>
            <div className="mt-4 space-y-2">
              {copingSuggestions.map((suggestion) => (
                <p
                  key={suggestion}
                  className="rounded-xl border border-white/15 bg-black/20 px-3 py-2 text-sm text-muted-foreground"
                >
                  {suggestion}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-card backdrop-blur-xl lg:col-span-2">
            <h2 className="text-lg font-semibold text-foreground">Mood History</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Last {Math.max(moodData.length, 1)} days · Avg mood {averageMood}/10 · Trend {trend >= 0 ? "+" : ""}
              {trend}
            </p>
            <div className="mt-5 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={moodData}>
                  <defs>
                    <linearGradient id="moodFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.03} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="4 4" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                  <YAxis domain={[1, 10]} ticks={[1, 3, 5, 7, 10]} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    formatter={(value: number) => [`${value}/10`, "Mood"]}
                    labelFormatter={(_, payload) => payload?.[0]?.payload?.date ?? ""}
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="mood"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    fill="url(#moodFill)"
                    dot={{ r: 4, strokeWidth: 2, fill: "hsl(var(--card))" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {moodData.length === 0 && (
              <p className="mt-2 text-sm text-muted-foreground">Add your first daily check-in to see the graph.</p>
            )}
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <Link
            to="/chat"
            className="rounded-3xl border border-white/20 bg-white/10 p-6 text-foreground shadow-card transition hover:-translate-y-1 hover:bg-white/20"
          >
            <h3 className="text-lg font-semibold">Start Chat</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Open your AI companion for a supportive conversation.
            </p>
          </Link>
          <button
            type="button"
            onClick={() => setShowExercises((prev) => !prev)}
            className="rounded-3xl border border-white/20 bg-white/10 p-6 text-left text-foreground shadow-card transition hover:-translate-y-1 hover:bg-white/20"
          >
            <h3 className="text-lg font-semibold">Relaxation Exercises</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {showExercises
                ? "Tap again to hide."
                : "Try breathing, grounding, or mindful journaling prompts."}
            </p>
            {showExercises && (
              <div className="mt-4 space-y-2">
                {relaxationExercises.map((exercise) => (
                  <p
                    key={exercise}
                    className="rounded-xl border border-white/15 bg-black/20 px-3 py-2 text-sm text-muted-foreground"
                  >
                    {exercise}
                  </p>
                ))}
              </div>
            )}
          </button>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-card backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-foreground">Therapist Appointment Booking</h2>
            <form onSubmit={onBookAppointment} className="mt-4 space-y-3">
              <input
                type="text"
                required
                value={appointmentName}
                onChange={(event) => setAppointmentName(event.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <input
                type="date"
                required
                value={appointmentDate}
                onChange={(event) => setAppointmentDate(event.target.value)}
                className="w-full rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm text-foreground outline-none"
              />
              <input
                type="time"
                required
                value={appointmentTime}
                onChange={(event) => setAppointmentTime(event.target.value)}
                className="w-full rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm text-foreground outline-none"
              />
              <button
                type="submit"
                disabled={isSavingAppointment}
                className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSavingAppointment ? "Booking..." : "Book Appointment"}
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-card backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-foreground">Booked Appointments</h2>
            <div className="mt-4 space-y-2">
              {appointments.length === 0 && (
                <p className="text-sm text-muted-foreground">No appointments booked yet.</p>
              )}
              {appointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/20 px-3 py-2 text-sm text-muted-foreground"
                >
                  <span>
                    {appointment.name} · {appointment.date} at {appointment.time}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteAppointment(appointment.id)}
                    disabled={deletingAppointmentId === appointment.id}
                    className="rounded-lg border border-destructive/40 px-3 py-1 text-xs font-medium text-destructive transition hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {deletingAppointmentId === appointment.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8">
          <Link
            to="/meditation"
            className="inline-flex rounded-3xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-foreground shadow-card transition hover:-translate-y-1 hover:bg-white/20"
          >
            Open Guided Meditation Section
          </Link>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
