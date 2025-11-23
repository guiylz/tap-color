import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function App() {
  const colors = ["red", "blue", "green", "yellow", "purple", "orange"];

  const [targetColor, setTargetColor] = useState("red");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [lives, setLives] = useState(3);
  const [speed, setSpeed] = useState(1000); // diminui conforme cresce o score

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          handleMiss();
          return 5;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (score % 5 === 0 && score !== 0) {
      setSpeed((s) => Math.max(300, s - 100));
    }
  }, [score]);

  const handlePress = (color) => {
    if (color === targetColor) {
      setScore(score + 1);
      setTimeLeft(5);
      setTargetColor(colors[Math.floor(Math.random() * colors.length)]);
    } else {
      handleMiss();
    }
  };

  const handleMiss = () => {
    setLives((l) => {
      if (l <= 1) {
        resetGame();
        return 3;
      }
      return l - 1;
    });
  };

  const resetGame = () => {
    setScore(0);
    setLives(3);
    setTimeLeft(5);
    setSpeed(1000);
    setTargetColor(colors[Math.floor(Math.random() * colors.length)]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reflexo Rápido ⚡</Text>
      <Text style={styles.info}>Toque a cor: <Text style={{fontWeight: "bold"}}>{targetColor}</Text></Text>
      <Text style={styles.info}>Pontuação: {score}</Text>
      <Text style={styles.info}>Tempo: {timeLeft}</Text>
      <Text style={styles.info}>Vidas: {lives}</Text>

      <View style={styles.grid}>
        {colors.map((c, index) => (
          <Pressable
            key={index}
            onPress={() => handlePress(c)}
            style={[styles.ball, { backgroundColor: c }]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 50,
  },
  title: {
    fontSize: 34,
    color: "#fff",
    marginBottom: 20,
    fontWeight: "bold",
  },
  info: {
    color: "white",
    fontSize: 20,
    marginBottom: 5,
  },
  grid: {
    marginTop: 40,
    width: "90%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  ball: {
    width: 80,
    height: 80,
    borderRadius: 50,
    margin: 10,
  },
});
