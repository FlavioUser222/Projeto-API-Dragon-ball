import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Button, FlatList, Image } from 'react-native';


export default function App() {
  const [pokemon, setPokemon] = useState([])
  const [pagina, setPagina] = useState('planets')
  const [planetas, setPlanetas] = useState([])

  function HomePage() {
    return <View style={styles.container} >
      <Image style={styles.imagemTitle} source={{ uri: 'https://thetacomaledger.com/wp-content/uploads/2024/04/Dragon-Ball-Logo-1.png' }} />

      <FlatList data={pokemon} renderItem={({ item }) => (
        <View style={styles.containerFlat}>
          <Text style={styles.textName}  >{item.name}</Text>
          <Image style={styles.imagem} source={{ uri: item.image }} />
          <View style={styles.containerFlat}>
            <Text style={styles.textName2}>Ki:{item.ki}</Text>
            <Text style={styles.textName2}>{item.race}</Text>
            <Text style={styles.textName2}>{item.gender}</Text>
            {/* <Text style={styles.textDescription}> {item.description}</Text>  */}
          </View>
        </View>
      )} />

    </View>
  }

  function PagePlanets() {
    return <View style={styles.container} >
      <Image style={styles.imagemTitle} source={{ uri: 'https://thetacomaledger.com/wp-content/uploads/2024/04/Dragon-Ball-Logo-1.png' }} />

      <FlatList data={planetas} renderItem={({ item }) => (
        <View style={styles.containerFlat}>
          <Text style={styles.textName}  >{item.name}</Text>
          <Image style={styles.imagemPlanetas} source={{ uri: item.image }} />
          <View style={styles.containerFlat}>
            <Text style={styles.textName2}>{item.isDestroyed}</Text>
            <Text style={styles.textName2}>{item.description}</Text>
          </View>
        </View>
      )} />
    </View>
  }

  async function fetchPokemon() {
    const res = await fetch('https://dragonball-api.com/api/characters?limit=300')
    const listaPokemons = await res.json()
    setPokemon(listaPokemons.items)
  }

  async function fetchPlanetas() {
    const res = await fetch('https://dragonball-api.com/api/planets?limit=400')
    const listaPlanetas = await res.json()
    setPlanetas(listaPlanetas.items)
  }

  useEffect(() => {
    fetchPokemon()
    fetchPlanetas()
  }, [])

  return (
    <View>
      <View style={styles.content}>
        <Button onPress={() => { setPagina('planets') }} title='Ir para personagens' color={'orange'}></Button>
        <Button onPress={() => { setPagina('home') }} title='Ir para planetas' color={'orange'}    ></Button>
      </View>
      {
        pagina == 'planets' ? <HomePage /> : <PagePlanets />
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    width: '100%',
    backgroundColor: '#e7e5e8',

  },
  content: {
    flexDirection: 'row',
    gap: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    backgroundColor:'#eca77fff',
    padding:20,
  },
  imagem: {
    width: 150,
    height: 300,
    objectFit: 'contain',
  },
  imagemPlanetas: {
    width: '100%',
    height: 300,
    borderRadius: 5,
  },
  imagemTitle: {
    width: '100%',
    height: 80,
    objectFit: 'cover',
  },
  containerFlat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    width: '100%',
    padding: 15,
  },
  // textDescription: {
  //   fontSize: 24,
  //   fontWeight: 400,
  //   heigh:100,
  // },
  textName: {
    fontSize: 24,
    fontWeight: 700,
    marginBottom: 15,
  },
  textName2: {
    fontSize: 20,
    fontWeight: 600,
  },


});
