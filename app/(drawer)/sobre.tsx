import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { router } from 'expo-router';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Quem Somos</Text>
      <Button
        title='Entrar'
        onPress={()=>router.push('/(drawer)/home')}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
