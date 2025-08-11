import { FlatList, Text, View, TouchableOpacity, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { lanches } from "./lanches";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={lanches}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.lancheItem}
            onPress={() => router.push(`/${item.id}`)}
          >
            <Image source={{ uri: item.imagem }} style={styles.image} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.title}>{item.nome}</Text>
              <Text style={styles.price}>R$ {item.preco?.toFixed(2) ?? "N/A"}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  lancheItem: {
    flexDirection: "row",
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#f8f8f8",
    padding: 10,
    alignItems: "center",
  },
  image: { width: 80, height: 80, borderRadius: 10 },
  title: { fontSize: 18, fontWeight: "bold" },
  price: { fontSize: 16, color: "green", marginTop: 5 },
});
