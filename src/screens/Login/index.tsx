import React, { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

import { RootStackParamList } from '../../types/navigation';
import styles from './styles';

type LoginNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;
const USER_NAME_KEY = '@dashboard:user_name';

const LoginScreen = () => {
  const navigation = useNavigation<LoginNavigationProp>();
  const [name, setName] = useState('');

  const handleContinue = async () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      Alert.alert('Atenção', 'Por favor, informe seu nome.');
      return;
    }

    try {
      await AsyncStorage.setItem(USER_NAME_KEY, trimmedName);
      navigation.navigate('Dashboard');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar seus dados. Tente novamente.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo!</Text>
      <Text style={styles.subtitle}>Digite seu nome e continue.</Text>

      <TextInput
        style={styles.input}
        placeholder="Seu nome"
        autoCapitalize="words"
        value={name}
        onChangeText={setName}
      />

      <View style={styles.buttonWrapper}>
        <Button title="Continuar" onPress={handleContinue} />
      </View>
    </View>
  );
};

export default LoginScreen;


