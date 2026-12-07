import { useState } from 'react';
import { View, Text, TextInput, Button, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';

/**
 * @typedef {Object} Produto
 * @property {string} nome
 * @property {number} preco
 */

/** @type {Produto[]} */
const PRODUTOS = [
  { nome: 'Teclado', preco: 120 },
  { nome: 'Mouse', preco: 60 },
  { nome: 'Monitor', preco: 850 },
];

export default function Orcamento() {
  const [produto, setProduto] = useState(null);
  const [quantidade, setQuantidade] = useState('');

  const qtd = Number(quantidade);
  const valido = produto !== null && Number.isInteger(qtd) && qtd > 0;

  function calcular() {
    router.push({
      pathname: '/resumo',
      params: { produto: JSON.stringify(produto), quantidade },
    });
  }

  return (
    <View style={styles.tela}>
      <Text>Escolha um produto:</Text>
      {PRODUTOS.map((item) => (
        <Pressable
          key={item.nome}
          style={[styles.item, produto?.nome === item.nome && styles.selecionado]}
          onPress={() => setProduto(item)}
        >
          <Text>{item.nome} - R$ {item.preco.toFixed(2)}</Text>
        </Pressable>
      ))}

      <Text>Quantidade:</Text>
      <TextInput
        style={styles.input}
        value={quantidade}
        onChangeText={setQuantidade}
        keyboardType="number-pad"
        placeholder="Ex.: 2"
      />

      <Button title="Calcular total" onPress={calcular} disabled={!valido} />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, padding: 20, gap: 12 },
  item: { borderWidth: 1, borderColor: '#999', borderRadius: 6, padding: 12 },
  selecionado: { borderColor: '#1565c0', borderWidth: 2, backgroundColor: '#e3f2fd' },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 6, padding: 10 },
});
