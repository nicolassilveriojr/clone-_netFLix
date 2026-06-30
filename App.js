import {
  View,
  Text,
  Button,
  FlatList,
  TextInput,
  Image,
  StyleSheet,
} from "react-native";
import { useState, useEffect } from "react";
import { BebasNeue_400Regular, useFonts } from "@expo-google-fonts/bebas-neue";
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';



export default function App() {
  const API = "http://10.0.2.2:3000/filmes";

  let [fontLoaded] = useFonts({
    BebasNeue_400Regular,
  });

  // STATES - Gerenciar os dados do formulário e da lista de filmes
  const [filmes, setFilmes] = useState([]);
  const [nome, setNome] = useState("");
  const [ano, setAno] = useState("");
  const [genero, setGenero] = useState("");
  const [capa, setCapa] = useState("");

  // ================================
  // FUNÇÃO: Carregar filmes (GET)
  // ================================

  async function carregarFilmes() {
    const resposta = await fetch(API);
    const dados = await resposta.json();
    setFilmes(dados);
  }

  // ================================
  // FUNÇÃO: Adicionar filme (POST)
  // ================================

  async function adicionaFilme() {
    const novoFilme = {
      nome,
      ano: Number(ano),
      genero,
      capa,
    };

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(novoFilme),
    });

    setNome("");
    setAno("");
    setGenero("");
    setCapa("");
    carregarFilmes();
  }

  // ================================
  // FUNÇÃO: Deletar filme (DELETE)
  // ================================

  async function deletarFilme(id) {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    carregarFilmes();
  }

  // ================================
  // EXECUTAR AO INICIAR O COMPONENTE
  // ================================

  useEffect(() => {
    carregarFilmes();
  }, []);

  // ================================
  // RENDER
  // ================================

  return (
    <View
      style={{ flex: 1, marginTop: 50, padding: 20, backgroundColor: "black" }}
    >
      <Text style={styles.titulo}>ISLAND NERDS</Text>

      <TextInput
        placeholder="Digite nome do filme"
        value={nome}
        onChangeText={setNome}
        style={{
          borderWidth: 1,
          marginTop: 10,
          backgroundColor: "white",
          borderRadius: 15,
        }}
      />

      <TextInput
        placeholder="Digite o Ano do lançamento"
        value={ano}
        onChangeText={setAno}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          marginTop: 10,
          backgroundColor: "white",
          borderRadius: 15,
        }}
      />
      <TextInput
        placeholder="Digite o genero do filme"
        value={genero}
        onChangeText={setGenero}
        style={{ borderWidth: 1, marginTop: 10, backgroundColor: "white", borderRadius: 15 }}
      />

      <TextInput
        placeholder="Digite a URL da Capa"
        value={capa}
        onChangeText={setCapa}
        style={{ borderWidth: 1, marginVertical: 10, backgroundColor: "white", borderRadius: 15 }}
      />

      <Button title="Adicionar" onPress={adicionaFilme}
      style={{borderRadius: 15, borderwidth: 1, marginVertical: 10}} />

      {/* ================================
          LISTA DE FILMES
      ================================ */}


      <FlatList
        style={styles.listaFilmes}
        data={filmes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginTop: 10, color: '#6666'}}>
            <Text style={{color: 'white'}}>
              {item.nome} - {item.ano}
            </Text>
           
            <Image source={{ uri: item.capa }} style={styles.imagem} />

            <Button
              title="Excluir"
              onPress={() => deletarFilme(item.id)}
              color="#ff3b30"
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  imagem: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginTop: 10,
  },

  titulo: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 50,
    color: "#E50914",
    textAlign: "center",
  },

  listaFilmes: {
    backgroundColor: "black",
    marginTop: 10,
  },


});
