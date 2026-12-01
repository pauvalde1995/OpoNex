import { Stack } from 'expo-router';

// Stack raíz del módulo Study (index + temari), sin header propio.
export default function StudyLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
