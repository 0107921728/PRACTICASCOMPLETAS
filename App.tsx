import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Presiona el botón para recibir un super mega saludo</Text>
      <Button
        title="SALUDAR"
        onPress={() => Alert.alert('¡Holiwiii!', 'Bienvenido a mi aplicación de juegos online ')}
      />
    </View>
  );
}
