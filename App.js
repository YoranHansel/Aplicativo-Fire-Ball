import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button, TouchableOpacity, Alert } from 'react-native';

function Card({ text }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardText}>{text}</Text>
    </View>
  );
}

function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>Meu App</Text>
    </View>
  );
}

export default function App() {
  
  const handleButtonPress = () => {
    Alert.alert('Botão Pressionado!', 'Você clicou no botão!');
  };

  const handleTouchablePress = () => {
    Alert.alert('Touchable Pressionado!', 'Você clicou no botão personalizado!');
  };

  const handleTouchablePress2 = () => {
    Alert.alert('Touchable Pressionado!', 'Você clicou no outro botão personalizado!');
  };

  const handleTouchablePress3 = () => {
    Alert.alert('Touchable Pressionado!', 'Fire Ball!');
  };
  
  return (
    <View style={styles.container}>
      <Header/>
      <Text style={styles.Text}> Minha Primeira Tela Interativa</Text>
      <Image
        source={{uri: 'https://pm1.aminoapps.com/6572/c114aea0f464be346793b0c494cb2a2d919edf22_128.jpg'}}
        style={styles.image}
      />
      <Button title="Clique aqui" onPress={handleButtonPress} />
      <TouchableOpacity style={styles.customButton} onPress={handleTouchablePress}>
        <Text style={styles.buttonText}>Botão Personalizado</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.customButton2} onPress={handleTouchablePress2}>
        <Text style={styles.buttonText2}>Outro botão personalizado</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.customButton3} onPress={handleTouchablePress3}>
        <Text style={styles.buttonText3}>Botão personalizado final!</Text>
      </TouchableOpacity>
      <Card text="Card 1: Bem vindo!" />
      <Card text="React Native é incrível!" />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'lightblue',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  Text: {
    color: 'purple',
    fontWeight: 'bold',
    fontSize: 20,
    fontStyle: 'italic',
  },

  image: {
    width: 250,
    height: 250,
    marginBottom: 30,
    borderRadius: 100, 
  },

  customButton: {
    backgroundColor: 'purple',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },

  customButton2: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },

  customButton3: {
    backgroundColor: 'green',
    padding: 12,
    borderRadius: 6,
    marginTop: 20,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  buttonText2: {
    color: 'yellow',
    fontWeight: 'bold',
    fontSize: 16,
  },

  buttonText3: {
    color: 'lightblue',
    fontWeight: 'bold',
    fontSize: 16,
  },
  
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#ccc',
  },

  cardText: {
    fontSize: 16,
    color: '#333',
  },

  header: {
    width: '100%', 
    padding: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  
  headerText: {
    color: 'darkblue',
    fontSize: 50,
    fontWeight: 'bold',
  },

});
