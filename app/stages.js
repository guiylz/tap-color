import { router } from "expo-router";
import { MotiText, MotiView } from "moti";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ColorBall from "../components/ColorBall";
import { COLORS } from "../constants/colors";

const stageColorsCount = { 1: 3, 2: 4, 3: 5, 4: 6 };
const stageTime = { 1: 6000, 2: 5000, 3: 4000, 4: 3500 };

export default function StageMode() {
  const [stage, setStage] = useState(1);
  const [colors, setColors] = useState([]);
  const [target, setTarget] = useState("");
  const [timer, setTimer] = useState(stageTime[1]);

  useEffect(() => {
    const count = stageColorsCount[stage];
    const shuffled = [...COLORS].sort(() => Math.random() - 0.5);
    const newColors = shuffled.slice(0, count);

    setColors(newColors);

    const newTarget = newColors[Math.floor(Math.random() * newColors.length)];
    setTarget(newTarget);

    setTimer(stageTime[stage]);
  }, [stage]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => (t <= 0 ? 0 : t - 200));
    }, 200);
    return () => clearInterval(interval);
  }, [stage]);

  useEffect(() => {
    if (timer === 0) router.push("/");
  }, [timer]);

  const onPress = (color) => {
    if (color === target) {
      if (stage < 4) setStage((s) => s + 1);
      else router.push("/");
    } else router.push("/");
  };

  return (
    <SafeAreaView style={styles.container}>
      <MotiText
        from={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "timing", duration: 400 }}
        style={styles.title}
      >
        Modo por Fases
      </MotiText>

      <MotiText
        key={stage}
        from={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring" }}
        style={styles.info}
      >
        Fase: {stage}
      </MotiText>

      <Text style={styles.info}>Cor: {target}</Text>

      <MotiView
        from={{ width: "100%" }}
        animate={{ width: `${(timer / stageTime[stage]) * 100}%` }}
        transition={{ type: "timing", duration: 150 }}
        style={styles.timer}
      />

      <View style={styles.grid}>
        {colors.map((c, i) => (
          <ColorBall key={i} color={c} onPress={onPress} />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#222",
    alignItems: "center",
    paddingTop: 40,
  },
  title: {
    color: "white",
    fontSize: 28,
  },
  info: {
    color: "white",
    fontSize: 18,
    marginTop: 5,
  },
  timer: {
    height: 10,
    backgroundColor: "#5af",
    marginTop: 20,
    borderRadius: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 40,
  },
};
