import { router } from "expo-router";
import { Pressable, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView style={{
      flex: 1,
      backgroundColor: "#222",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <Text style={{ color: "white", fontSize: 32, marginBottom: 30 }}>
        Tap-Color ⚡
      </Text>

      <Pressable style={btn} onPress={() => router.push("/infinite")}>
        <Text style={txt}>Modo Infinito</Text>
      </Pressable>

      <Pressable style={btn} onPress={() => router.push("/stages")}>
        <Text style={txt}>Modo por Fases</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const btn = {
  backgroundColor: "#444",
  padding: 15,
  borderRadius: 10,
  marginTop: 15,
  width: 200,
  alignItems: "center",
};

const txt = { color: "white", fontSize: 20 };
