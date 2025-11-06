import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import api from '../services/api';

export default function CreateNewsScreen({ navigation }) {
  const [titulo, setTitulo] = useState('');
  const [resumen, setResumen] = useState('');
  const [contenido, setContenido] = useState('');
  const [autor, setAutor] = useState('');
  const [imagen, setImagen] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!titulo || !contenido) {
      Alert.alert('Campos requeridos', 'El título y contenido son obligatorios');
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/noticias', { titulo, resumen, contenido, autor, imagen });
      Alert.alert('Éxito', 'Noticia creada correctamente');
      navigation.navigate('Home');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'No se pudo crear la noticia');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.label}>Título *</Text>
      <TextInput style={styles.input} value={titulo} onChangeText={setTitulo} />
      <Text style={styles.label}>Resumen</Text>
      <TextInput style={styles.input} value={resumen} onChangeText={setResumen} multiline />
      <Text style={styles.label}>Contenido *</Text>
      <TextInput style={[styles.input, { height: 120 }]} value={contenido} onChangeText={setContenido} multiline />
      <Text style={styles.label}>Autor</Text>
      <TextInput style={styles.input} value={autor} onChangeText={setAutor} />
      <Text style={styles.label}>Imagen (URL)</Text>
      <TextInput style={styles.input} value={imagen} onChangeText={setImagen} />
      <View style={{ marginTop: 16 }}>
        <Button title={loading ? 'Guardando...' : 'Guardar Noticia'} onPress={handleSubmit} disabled={loading} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  label: { marginTop: 12, marginBottom: 4, fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, backgroundColor: '#fafafa' }
});
