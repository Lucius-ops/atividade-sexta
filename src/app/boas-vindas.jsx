import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function BoasVindas() {
  const { nome } = useLocalSearchParams();

  return (
    <View style={styles.tela}>
      <Text style={styles.mensagem}>Boas-vindas, {nome}!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  mensagem: { fontSize: 24, textAlign: 'center' },
});
