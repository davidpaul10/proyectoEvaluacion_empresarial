import { Stack } from "expo-router";

export default function RootLayoutNav() {
  return (
    <Stack>
      <Stack.Screen
        name="evaluacion_empresa"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}