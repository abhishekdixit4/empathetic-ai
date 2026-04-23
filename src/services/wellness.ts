import { supabase } from "@/integrations/supabase/client";

export type MoodEntry = {
  id: string;
  mood_score: number;
  created_at: string;
};

export type Appointment = {
  id: string;
  name: string;
  date: string;
  time: string;
  created_at: string;
};

const LOCAL_MOODS_KEY = "wellness:moods";
const LOCAL_APPOINTMENTS_KEY = "wellness:appointments";

const readLocal = <T>(key: string): T[] => {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
};

const writeLocal = <T>(key: string, value: T[]) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const fetchMoodEntries = async (): Promise<MoodEntry[]> => {
  const { data, error } = await supabase
    .from("mood_entries" as never)
    .select("id,mood_score,created_at")
    .order("created_at", { ascending: true })
    .returns<MoodEntry[]>();

  if (error) {
    return readLocal<MoodEntry>(LOCAL_MOODS_KEY);
  }

  return data ?? [];
};

export const saveMoodEntry = async (moodScore: number): Promise<MoodEntry> => {
  const payload = { mood_score: moodScore };
  const { data, error } = await supabase
    .from("mood_entries" as never)
    .insert(payload as never)
    .select("id,mood_score,created_at")
    .single<MoodEntry>();

  if (!error && data) {
    return data;
  }

  const localEntry: MoodEntry = {
    id: crypto.randomUUID(),
    mood_score: moodScore,
    created_at: new Date().toISOString(),
  };
  const entries = readLocal<MoodEntry>(LOCAL_MOODS_KEY);
  entries.push(localEntry);
  writeLocal(LOCAL_MOODS_KEY, entries);
  return localEntry;
};

export const fetchAppointments = async (): Promise<Appointment[]> => {
  const { data, error } = await supabase
    .from("appointments" as never)
    .select("id,name,date,time,created_at")
    .order("date", { ascending: true })
    .order("time", { ascending: true })
    .returns<Appointment[]>();

  if (error) {
    return readLocal<Appointment>(LOCAL_APPOINTMENTS_KEY);
  }

  return data ?? [];
};

export const saveAppointment = async (name: string, date: string, time: string): Promise<Appointment> => {
  const payload = { name, date, time };
  const { data, error } = await supabase
    .from("appointments" as never)
    .insert(payload as never)
    .select("id,name,date,time,created_at")
    .single<Appointment>();

  if (!error && data) {
    return data;
  }

  const localAppointment: Appointment = {
    id: crypto.randomUUID(),
    name,
    date,
    time,
    created_at: new Date().toISOString(),
  };
  const appointments = readLocal<Appointment>(LOCAL_APPOINTMENTS_KEY);
  appointments.push(localAppointment);
  writeLocal(LOCAL_APPOINTMENTS_KEY, appointments);
  return localAppointment;
};

export const deleteAppointment = async (appointmentId: string): Promise<void> => {
  const { error } = await supabase.from("appointments" as never).delete().eq("id", appointmentId);

  if (!error) {
    return;
  }

  const appointments = readLocal<Appointment>(LOCAL_APPOINTMENTS_KEY);
  const filtered = appointments.filter((item) => item.id !== appointmentId);
  writeLocal(LOCAL_APPOINTMENTS_KEY, filtered);
};
