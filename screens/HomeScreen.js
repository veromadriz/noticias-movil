import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, ActivityIndicator, Button } from 'react-native';
import api from '../services/api';

export default function HomeScreen({ navigation }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const res = await api.get('/noticias');
        setNews(res.data || []);
      } catch (err) {
        console.log('Error cargando noticias', err);
      } finally {
        setLoading(false);
      }
    };
    const focusHandler = navigation.addListener('focus', loadNews);
    loadNews();
    return focusHandler;
  }, [navigation]);

  if (loading) return <View style={styles.center}><ActivityIndicator /></View>;

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Article', { article: item })}>
      {item.imagen && <Image source={{ uri: item.imagen }} style={styles.image} />}
      <View style={styles.content}>
        <Text style={styles.title}>{item.titulo}</Text>
        <Text numberOfLines={2} style={styles.excerpt}>{item.resumen || item.contenido}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerButton}>
        <Button title="➕ Nueva Noticia" onPress={() => navigation.navigate('CreateNews')} />
      </View>
      <FlatList
        data={news}
        keyExtractor={(i) => String(i.id || i._id || i.titulo)}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={{height:10}} />}
        contentContainerStyle={{ padding: 12 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex:1, alignItems:'center', justifyContent:'center' },
  headerButton: { padding:10 },
  card: { backgroundColor:'#f8f8f8', borderRadius:10, overflow:'hidden', flexDirection:'row' },
  image: { width:100, height:100 },
  content: { flex:1, padding:10 },
  title: { fontWeight:'bold', fontSize:16 },
  excerpt: { marginTop:6, color:'#444' }
});
