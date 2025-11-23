import { AnimatePresence, MotiView } from "moti";
import { Pressable } from "react-native";

export default function ColorBall({ color, onPress }) {
  return (
    <AnimatePresence>
      <MotiView
        from={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ type: "spring", damping: 14 }}
        style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: color,
          margin: 10,
        }}
      >
        <Pressable
          onPress={() => {
            onPress(color);
          }}
          style={{ width: "100%", height: "100%" }}
        />
      </MotiView>
    </AnimatePresence>
  );
}
