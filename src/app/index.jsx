import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function Inicio() {
  const [nome, setNome] = useState('');

  function entrar() {
    router.push({ pathname: '/boas-vindas', params: { nome: nome.trim() } });
  }

  return (
    <View style={styles.tela}>
      <Text>Digite seu nome:</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Seu nome"
      />
      <Button title="Entrar" onPress={entrar} disabled={!nome.trim()} />

      {/* atalho para o exercício 2 */}
      <Button title="Ir para orçamento" onPress={() => router.push('/orcamento')} />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, padding: 20, gap: 12 },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 6, padding: 10 },
});
