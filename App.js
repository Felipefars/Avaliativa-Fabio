import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  FlatList, // Usaremos FlatList, que é mais otimizado para listas, mas a ScrollView também está no código!
  ActivityIndicator,
} from 'react-native';

// --- CONFIGURAÇÕES DA API ---
const API_URL = 'https://www.fabioliveira.cloud/api_aula/filmes/';
const AUTH_KEY = 'a8ea3f9c1e47b2d89f0d41b7f3c2d0c6';
const PRIMARY_COLOR = '#a11e1e'; // Cor principal: Header e textos de bilheteria

// Componente para exibir os detalhes de um único filme (O "Card")
const FilmeCard = ({ filme }) => {
  // Formata o valor da bilheteria para o padrão R$ X.XXX.XXX.XXX
  const valorFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(filme.valorArrecadacao);

  return (
    <View style={styles.card}>
      {/* Imagem do Poster */}
      <Image
        style={styles.poster}
        source={{ uri: filme.linkPoster }}
        resizeMode="contain" // Garante que a imagem se ajuste ao espaço
      />
      {/* Título do Filme */}
      <Text style={styles.titulo}>{filme.titulo}</Text>

      {/* Detalhes do Filme */}
      <View style={styles.detalheContainer}>
        <Text style={styles.detalheTexto}>
          <Text style={styles.label}>Franquia:</Text> {filme.franquia}
        </Text>
        <Text style={styles.detalheTexto}>
          <Text style={styles.label}>Ano:</Text> {filme.anoLancamento}
        </Text>
      </View>

      {/* Bilheteria (Destacado) */}
      <View style={styles.bilheteriaContainer}>
        <Text style={styles.label}>Bilheteria:</Text>
        <Text style={styles.bilheteriaValor}>{valorFormatado}</Text>
      </View>
    </View>
  );
};

// Componente principal da aplicação
export default function App() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Função para buscar os dados na API
  const fetchFilmes = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(API_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // A chave de autorização deve ir no header, geralmente como 'Authorization' ou 'x-api-key'
          'x-api-key': AUTH_KEY, // Assumindo que a API usa 'x-api-key'
        },
      });

      if (!response.ok) {
        throw new Error(`Erro na rede: ${response.status}`);
      }

      const data = await response.json();
      setFilmes(data);
    } catch (err) {
      console.error('Erro ao buscar filmes:', err);
      setError('Não foi possível carregar os dados dos filmes.');
    } finally {
      setLoading(false);
    }
  };

  // Executa a função de busca ao montar o componente
  useEffect(() => {
    fetchFilmes();
  }, []);

  // --- Renderização Condicional ---

  if (loading) {
    return (
      <View style={styles.containerLoading}>
        <ActivityIndicator size="large" color={PRIMARY_COLOR} />
        <Text>Carregando filmes da Marvel...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.containerLoading}>
        <Text style={styles.errorText}>{error}</Text>
        <Text>Verifique sua conexão e a chave da API.</Text>
      </View>
    );
  }

  // --- Renderização Principal (Após Carregamento) ---

  return (
    <View style={styles.container}>
      {/* Header com a cor principal e título */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Filmes da Marvel</Text>
      </View>

      {/* FlatList é mais apropriado para listas longas, mas ScrollView pode ser envolto */}
      {/* Para atender a exigência do enunciado, vamos usar o ScrollView, 
          e dentro dele, uma View que organiza os itens em 2 colunas. */}
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.gridContainer}>
          {filmes.map((filme) => (
            // A exigência era usar a função 'map', então a fazemos aqui
            <FilmeCard key={filme.codFilme} filme={filme} />
          ))}
        </View>
      </ScrollView>

      {/* Se fosse usar FlatList (mais recomendado em produção): */}
      {/* <FlatList
        data={filmes}
        renderItem={({ item }) => <FilmeCard filme={item} />}
        keyExtractor={item => item.codFilme.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.flatListContent}
      /> */}
    </View>
  );
}

// --- ESTILIZAÇÃO (Stylesheets) ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117', // Fundo escuro para simular a imagem
    paddingTop: 30, // Espaço para a barra de status
  },
  containerLoading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
    marginBottom: 10,
  },
  header: {
    backgroundColor: PRIMARY_COLOR,
    padding: 15,
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 5,
    paddingBottom: 20,
  },
  // Estilo para a grade (2 colunas)
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%', // Garante 2 colunas com algum espaço entre elas
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
  },
  poster: {
    width: '100%',
    height: 180, // Altura fixa para o poster
    borderRadius: 4,
    marginBottom: 8,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
    color: '#333',
  },
  detalheContainer: {
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: 5,
  },
  detalheTexto: {
    fontSize: 12,
    color: '#666',
    textAlign: 'left',
  },
  label: {
    fontWeight: 'bold',
    color: '#444',
  },
  bilheteriaContainer: {
    marginTop: 5,
    paddingTop: 5,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    width: '100%',
    alignItems: 'center',
  },
  bilheteriaValor: {
    fontSize: 14,
    fontWeight: 'bold',
    color: PRIMARY_COLOR, // Cor de destaque conforme o modelo
    marginTop: 2,
  },
});