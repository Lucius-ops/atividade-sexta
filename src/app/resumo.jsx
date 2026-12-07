import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function Resumo() {
  const params = useLocalSearchParams();

  /** @type {{ nome: string, preco: number }} */
  const produto = JSON.parse(params.produto);
  const quantidade = Number(params.quantidade);
  const total = produto.preco * quantidade;

  return (
    <View style={styles.tela}>
      <Text>Produto: {produto.nome}</Text>
      <Text>Preço unitário: R$ {produto.preco.toFixed(2)}</Text>
      <Text>Quantidade: {quantidade}</Text>
      <Text style={styles.total}>Total: R$ {total.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, padding: 20, gap: 8 },
  total: { fontSize: 22, fontWeight: 'bold' },
});
