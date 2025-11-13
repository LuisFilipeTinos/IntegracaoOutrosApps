import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Linking, Alert, Animated, Easing } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function App() {

  const [numeroWhatsApp, setNumeroWhatsApp] = useState('');
  const [mensagemWhatsApp, setMensagemWhatsApp] = useState('Olá! Tudo bem? Preciso conversar com você.');
  const [canalTwitch, setCanalTwitch] = useState('');
  const [animWhatsApp] = useState(new Animated.Value(0)); // 0 = cinza, 1 = verde - não crio função de gerenciamento pois o Animated já gerencia para nós
  const [animTwitch] = useState(new Animated.Value(0));   // 0 = cinza, 1 = roxo - não crio função de gerenciamento pois o Animated já gerencia para nós

  const corWhatsApp = animWhatsApp.interpolate({
    inputRange: [0, 1],
    outputRange: ['#333333', '#00541fff'] // cinza → verde
  });

  const corTwitch = animTwitch.interpolate({
    inputRange: [0, 1],
    outputRange: ['#333333', '#31007cff'] // cinza → roxo
  });

  //https://faq.whatsapp.com/425247423114725/?cms_platform=iphone - Link da documentação com as formas de acessar o App do WP.
  //https://dev.twitch.tv/docs/mobile-deeplinks/ - Link da documentação da Twitch com as formas de acessar o App.

  async function abrirWhatsApp() {
    const urlWhatsApp = `whatsapp://send?phone=${numeroWhatsApp}&text=${mensagemWhatsApp}`;
    const urlNavegador = `https://wa.me/${numeroWhatsApp}?text=${mensagemWhatsApp}`;

    try {
      await Linking.openURL(urlWhatsApp);
    }
    catch (erro) {
      try {
        await Linking.openURL(urlNavegador);
      }
      catch(err) {
        Alert.alert('Erro', 'Não foi possível abrir o WhatsApp');
      }
    }
  }

  async function abrirTwitch() {
    const urlTwitchApp = `twitch://open?channel=${canalTwitch}`;
    const urlTwitchNavegador = `https://www.twitch.tv/${canalTwitch}`;

    try {
      const suportado = await Linking.canOpenURL(urlTwitchApp);

      if (suportado)
        await Linking.openURL(urlTwitchApp);
      else
        await Linking.openURL(urlTwitchNavegador);
    }
    catch (erro) {
      Alert.alert('Erro', 'Não foi possível abrir a Twitch');
    }
  }

  function animarWhatsApp(focado) {
    Animated.timing(animWhatsApp, {
      toValue: focado ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false, 
    }).start();
  }

  function animarTwitch(focado) {
    Animated.timing(animTwitch, {
      toValue: focado ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  }

  return (
    <SafeAreaProvider> 
      <StatusBar style="light"/>
      <SafeAreaView style={[styles.container, styles.fundo]}>
        <View style={styles.fundoContainer}>
          <Text style={styles.titulo}>Exemplo de Integração com outros Aplicativos</Text>
        </View>
        <ScrollView>
          <Animated.View style={[styles.fundoContainer, { backgroundColor: corWhatsApp }]}>
            <View style={styles.flexContainer}>
              <View>
                <Text style={[styles.nomeApp, styles.corTexto]}>WhatsApp</Text>
                <Text style={[styles.corTexto, styles.textoDescricao]}>Integração com o WhatsApp</Text>
              </View>
              <View>
                <Ionicons name="logo-whatsapp" size={32} color="white"/>
              </View>
            </View>
            <View>
              <Text style={[styles.corTexto, styles.labelInput]}>Número:</Text>
              <TextInput
                style={[styles.textInput]}
                placeholder="Digite um número... (com +55 e DDD)"
                placeholderTextColor="rgba(95, 95, 95, 1)"
                value={numeroWhatsApp}
                keyboardType="phone-pad"
                onChangeText={(novoNumero) => setNumeroWhatsApp(novoNumero)}
                onFocus={() => animarWhatsApp(true)}
                onBlur={() => animarWhatsApp(false)}
              />
              <TouchableOpacity style={styles.botaoIntegracao} onPress={abrirWhatsApp}>
                <Text style={[styles.corTexto, styles.textoCentro]}>Iniciar conversa!</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
          <Animated.View style={[styles.fundoContainer, { backgroundColor: corTwitch }]}>
            <View style={styles.flexContainer}>
              <View>
                <Text style={[styles.nomeApp, styles.corTexto]}>Twitch</Text>
                <Text style={[styles.corTexto, styles.textoDescricao]}>Integração com a Twitch</Text>
              </View>
              <View>
                <Ionicons name="logo-twitch" size={32} color="white"/>
              </View>
            </View>
            <View>
              <Text style={[styles.corTexto, styles.labelInput]}>Canal:</Text>
              <TextInput
                style={[styles.textInput]}
                placeholder="Digite um canal..."
                placeholderTextColor="rgba(95, 95, 95, 1)"
                value={canalTwitch}
                keyboardType="text"
                onChangeText={(novoCanal) => setCanalTwitch(novoCanal)}
                onFocus={() => animarTwitch(true)}
                onBlur={() => animarTwitch(false)}
              />
              <TouchableOpacity style={styles.botaoIntegracao} onPress={abrirTwitch}>
                <Text style={[styles.corTexto, styles.textoCentro]}>Abrir Twitch!</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 700,
    textAlign: 'center',
    color: 'white'
  },
  fundo: {
    backgroundColor: '#111111'
  },
  fundoContainer: {
    borderRadius: 10,
    margin: 10,
    minHeight: 70,
    justifyContent: 'center',
    padding: 15,
  },
  corTexto: {
    color: 'white'
  },
  nomeApp: {
    fontWeight: 600,
    fontSize: 20
  },
  textoDescricao: {
    color: 'gray',
    fontStyle: 'italic',
    marginTop: 5
  },
  labelInput: {
    marginTop: 20,
  },
  textInput: {
    backgroundColor: 'rgba(217, 217, 217, 1)',
    padding: 10,
    marginTop: 5,
    marginBottom: 10,
    borderRadius: 10,
  },
  botaoIntegracao: {
    backgroundColor: 'rgba(0, 0, 0, 1)',
    borderRadius: 10,
    width: '100%',
    padding: 10
  },
  textoCentro: {
    textAlign: 'center'
  },
  flexContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
});
