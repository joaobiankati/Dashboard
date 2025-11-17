import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles from './styles';

const USER_NAME_KEY = '@dashboard:user_name';

const DashboardScreen = () => {
  const [username, setUsername] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserName = async () => {
      try {
        const storedName = await AsyncStorage.getItem(USER_NAME_KEY);
        setUsername(storedName);
      } finally {
        setLoading(false);
      }
    };

    fetchUserName();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{`Olá, ${username || 'visitante'}!`}</Text>
      <Text style={styles.subtitle}>Seu dashboard está pronto.</Text>
    </View>
  );
};

export default DashboardScreen;


