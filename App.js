import {useState, useEffect } from 'react';
import { StyleSheet, Text, View, Dimensions, ScrollView, ActivityIndicator } from 'react-native';
import { BarChart } from 'react-native-chart-kit';

export default function App() {
  const [dados, setDados] = useState([]);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
    fetch("http://localhost/AulaPAMII/geragraficos.php") 
      .then((res) => res.json())
      .then((json) => {
        setDados(json);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  const nomes = dados.map((item) => item.nome);
  const valores = dados.map((item) => parseInt(item.quantidade));
  const total = valores.reduce((acc, val) => acc + val, 0);
  const cores = ["#16dd55ff", "#011044ff", "#f90fe6ff", "#ff0000ff", "#10dbf6ff"]
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}> Gráfico de Produtos </Text>
      <Text style={styles.subtitulo}>💹 Gráfico de Barras </Text>
      <BarChart
      data ={{
        labels: nomes,
        datasets: [{data: valores}]
      }}
        width={Dimensions.get("window").width -20}
        height={220}
        fromZero
        chartConfig={chartConfig}
        style={styles.grafico}
      >
      </BarChart>

       <View style={styles.legenda}>
        {dados.map((item, i) => (
          <View key={i} style={styles.legendaItem}>
            <View style={[styles.caixaCor, { backgroundColor: cores[i % cores.length] }]} />
            <Text style={styles.legendaTexto}>
              {item.nome}: {item.quantidade} ({((item.quantidade / total) * 100).toFixed(1)}%)
            </Text>
          </View>
        ))}
      </View>

    </ScrollView>
  );
}

const chartConfig = {
  backgroundColor: "#34d407ff",
  backgroundGradientFrom: "#08130D",
  backgroundGradientTo: "#360dd8dd",

  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(255, 0, 255, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(255, 255, 0, ${opacity})`,
  propsForDots: {
    r: "6",
    strokeWidth: "3",
    stroke: "#34d407ff",
  },
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
