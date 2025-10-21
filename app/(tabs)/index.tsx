import { StyleSheet, Text,TouchableOpacity , View } from "react-native";
import { Link } from "expo-router";
import useTheme from "@/hooks/useTheme";


export default function Index() {
  const {toggleDarkMode}=useTheme();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Grivann</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>Press to change mode</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "blue",
    alignItems: "center",     // centers horizontally
    justifyContent: "center", // centers vertically
  },
  text: {
    color: "grey",
    fontSize: 24,
    fontWeight: "bold",
  },
});
