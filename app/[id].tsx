import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { lanches } from './lanches';

export default function LancheDetalhes() {
    const { id } = useLocalSearchParams();
    const lanche = lanches.find(l => l.id.toString() === id);

    if (!lanche) {
        return (
            <View style={styles.container}>
                <Text>Lanche não encontrado</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Image source={{ uri: lanche.imagem }} style={styles.imagem} />
            <View style={styles.infoContainer}>
                <Text style={styles.nome}>{lanche.nome}</Text>
                <Text style={styles.preco}>R$ {lanche.preco.toFixed(2)}</Text>
                
                <Text style={styles.tituloIngredientes}>Ingredientes:</Text>
                <FlatList
                    data={lanche.ingredientes}
                    renderItem={({ item }) => (
                        <View style={styles.ingredienteItem}>
                            <Text style={styles.ingredienteText}>• {item}</Text>
                        </View>
                    )}
                    keyExtractor={(item) => item}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    imagem: {
        width: '100%',
        height: 250,
        resizeMode: 'cover',
    },
    infoContainer: {
        padding: 20,
    },
    nome: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    preco: {
        fontSize: 20,
        color: '#2ecc71',
        marginBottom: 20,
    },
    tituloIngredientes: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    ingredienteItem: {
        marginBottom: 5,
    },
    ingredienteText: {
        fontSize: 16,
    },
});