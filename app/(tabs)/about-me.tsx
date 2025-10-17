import { StyleSheet, Text, View } from "react-native";

export default function AboutMeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Me</Text>
      <Text style={styles.paragraph}>
        My name is Kaisa and I created this app.
      </Text>
      <Text style={styles.paragraph}>
        On the home page, you can see my dog, Rölli.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    color: "#fff",
    marginBottom: 20,
  },
  paragraph: {
    fontSize: 18,
    color: "#fff",
    lineHeight: 26,
    marginLeft: 15,
    marginRight: 15,
  },
});
