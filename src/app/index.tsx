import { Text, View, Pressable } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center bg-background px-6">
      {/* Vercel-style clean card */}
      <View className="w-full max-w-sm p-6 bg-card border border-border rounded-lg shadow-sm">
        <View className="flex-row items-center gap-2 mb-4">
          <View className="w-3 h-3 rounded-full bg-foreground" />
          <Text className="text-sm font-mono text-muted-foreground uppercase tracking-widest">
            Project initialized
          </Text>
        </View>

        <Text className="text-3xl font-bold text-foreground mb-2 tracking-tight">
          Hello World
        </Text>
        
        <Text className="text-base text-muted-foreground mb-6 leading-snug">
          Welcome to your new Expo app with a clean, Vercel-inspired Geist aesthetic. NativeWind and Tailwind variables are fully configured.
        </Text>

        <Pressable 
          className="w-full py-3 bg-primary active:opacity-90 rounded-md items-center justify-center border border-border"
        >
          <Text className="text-primary-foreground font-medium text-sm">
            Deploy Project
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
