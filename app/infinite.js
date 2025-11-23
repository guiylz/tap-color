import { router } from "expo-router";
import { MotiView } from "moti";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ColorBall from "../components/ColorBall";
import { COLORS } from "../constants/colors";

const getUniqueColors = () => {
  const shuffled = [...COLORS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 6);
};

export default function InfiniteMode() {
  const [colors, setColors] = useState(getUniqueColors());
  const [target, setTarget] = useState(colors[0]);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(4000);
  const [timer, setTimer] = useState(4000);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => (t <= 0 ? 0 : t - 200));
    }, 200);

    return () => clearInterval(interval);
  }, [speed]);

  useEffect(() => {
    if (timer === 0) router.push("/");
  }, [timer]);

  const nextRound = () => {
    const newColors = getUniqueColors();
    setColors(newColors);

    const newTarget = newColors[Math.floor(Math.random() * newColors.length)];
    setTarget(newTarget);

    setTimer(speed);
  };

  const onPress = (color) => {
    if (color === target) {
      const newScore = score + 1;
      setScore(newScore);

      if (newScore % 5 === 0) {
        setSpeed((s) => Math.max(1200, s - 300));
      }

      nextRound();
    } else {
      router.push("/");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Modo Infinito</Text>
      <Text style={styles.info}>Cor: {target}</Text>
      <Text style={styles.info}>Score: {score}</Text>

      <MotiView
        from={{ width: "100%" }}
        animate={{ width: `${(timer / speed) * 100}%` }}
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
    backgroundColor: "red",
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
