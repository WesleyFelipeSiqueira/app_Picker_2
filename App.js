import React, { useState } from "react";
import { View, Text, TouchableHighlight, TextInput, StyleSheet } from 'react-native';
import { Picker } from "@react-native-picker/picker";

export default function Conteudo() {
  // Estados existentes
  const [nome, setNome] = useState('');
  const [linguagem, setLinguagem] = useState('Python');
  const [mensagem, setMensagem] = useState('');
  
  // NOVO ESTADO: Controla a cor de fundo do TextInput (começa branca)
  const [corFundoInput, setCorFundoInput] = useState('#FFFFFF');

  // Função original que mostra a mensagem
  function mostrarMensagem() {
    if (nome === "") {
      setMensagem("Por favor, Digite seu nome!");
    } else {
      setMensagem(`Olá ${nome}, a sua linguagem de programação favorita é ${linguagem}`);
    }
  }

  // NOVA FUNÇÃO: Altera a cor do fundo baseada no foco
  function corDeFoco(focado) {
    if (focado) {
      setCorFundoInput('orange'); // Se entrou no campo, fica laranja
    } else {
      setCorFundoInput('#FFFFFF'); // Se saiu do campo, volta para o branco
    }
  }

  return (
    <View style={estilos.conteudo}>
      
      <Text style={estilos.tituloConteudo}>Escolha Linguagem Favorita</Text>
      
      <TextInput
        placeholder="Digite seu nome"
        // Aqui juntamos o estilo fixo com a cor dinâmica controlada pelo estado
        style={[estilos.inputNome, { backgroundColor: corFundoInput }]}
        value={nome}
        onChangeText={setNome}
        // NOVOS MÉTODOS DE FOCO E BLUR
        onFocus={() => corDeFoco(true)}
        onBlur={() => corDeFoco(false)}
      />

      <Text style={estilos.label}>Escolha uma linguagem:</Text>
      
      <View style={estilos.pickerContainer}>
        <Picker
          selectedValue={linguagem}
          onValueChange={(itemValue) => setLinguagem(itemValue)}
          style={estilos.picker}
        >
          <Picker.Item label="Python" value="Python" />
          <Picker.Item label="Java" value="Java" />
          <Picker.Item label="JavaScript" value="JavaScript" />
          <Picker.Item label="C++" value="C++" />
          <Picker.Item label="PHP" value="PHP" />
        </Picker>
      </View>

      <TouchableHighlight 
        style={estilos.botao} 
        onPress={mostrarMensagem}
        underlayColor="#388E3C" 
      >
        <Text style={estilos.textoBotao}>Confirmar</Text>
      </TouchableHighlight>

      <Text style={estilos.mensagem}>{mensagem}</Text>

    </View>
  );
}

const estilos = StyleSheet.create({
  conteudo: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  tituloConteudo: {
    fontSize: 18,
    marginBottom: 15,
    color: '#000',
  },
  inputNome: {
    width: '100%',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    fontSize: 16,
    // Removido o backgroundColor daqui para ele ser controlado dinamicamente lá no JSX
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: '#000',
  },
  pickerContainer: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 5,
    marginBottom: 20,
    overflow: 'hidden',
  },
  picker: {
    width: '100%',
    height: 50,
  },
  botao: {
    backgroundColor: '#4CAF50', 
    width: '100%',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
  },
  textoBotao: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  mensagem: {
    fontSize: 16,
    textAlign: 'center',
    color: '#000',
    marginTop: 10,
  }
});