import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* เปิดให้หน้า index แสดงแถบ Header ด้านบนตามปกติ */}
      <Stack.Screen name="index" options={{ headerShown: true }} />
    </Stack>
  );
}
