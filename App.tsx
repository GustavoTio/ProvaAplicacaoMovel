//Prova 01
//Gustavo Tiodoro Oliveira e Joao Pedro Pereira Ribeiro
//24/04/2026

import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, Image, StyleSheet } from "react-native";

const logo = require('./assets/gota.png')//importa a imagem da logo dos assets

export default function App() {
  const [tempo, setTempo] = useState("");
  const [banhos, setBanhos] = useState("");
  const [resultado, setResultado] = useState("");

  function calcular() {  //vai calcular o consumo mensal
    if (tempo === "" || banhos === "") {
      Alert.alert("Preencha os campos");//impossibilita o usuario de não preencher ambos os campos
      return;
    }

    const t = parseFloat(tempo);//declara valores como parsefloat para a operação 
    const b = parseFloat(banhos);

    const consumo = ((5.5 * t) / 60) * b * 30;//equção dada pelo exercício do consumo
    const co2 = consumo * 0.1;//equção dada pelo exercício daemissão de CO2
    const custo = consumo * 0.7;//equção dada pelo exercício do gasto financeiro

    let msg = ""; //define o quão prejudicial ao meio ambiente o tempo de banho é, baseado no cálculo da emissão
    if (co2 > 5) {
      msg = "Pegada Alta";
    } else {
      msg = "Pegada Sustentável";
    }

    setResultado(
      "Consumo: " + consumo.toFixed(2) + " kWh\n" + //a forma que o consumo é exibido na tela após o programa ser executado
      "Custo: R$ " + custo.toFixed(2) + "\n" +//a forma que o custo é exibido na tela após o programa ser executado
      "CO2: " + co2.toFixed(2) + " kg\n" +//a forma que a emissão é exibida na tela após o programa ser executado
      msg
    );
  }

  return (
    <View style={styles.container}  >
      <Image  source={logo} style={styles.logo}>

      </Image>

      <TextInput
        placeholder="Tempo do banho"
        keyboardType="numeric"//define o teclado do celular para apenas exibir números
        value={tempo} //exibe a mensagem "tempo" enquanto a caixa de texto está vazia
        onChangeText={setTempo} 
      />

      <TextInput
        placeholder="Banhos por dia"
        keyboardType="numeric" 
        value={banhos} //exibe a mensagem "banho" enquanto a caixa de texto está vazia
        onChangeText={setBanhos}
      />

      <Button title="Calcular" onPress={calcular} //executa a função de calcular quando o botão é pressionado
      />      
             
      <Text>{resultado}</Text>
    </View>
  );
  
}

const styles = StyleSheet.create({
  container: {
    flex: 1.0,
    justifyContent: 'center',
    alignItems: 'center',

  },

  logo: {
    width: 200, //largura da logo
    height: 200, //altura da logo
  },

})
