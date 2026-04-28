import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

const jogos = [
  {
    data: '11/06',
    grupo: 'GRUPO A',
    partida: 'México x África do Sul',
    timeCasa: 'MEX',
    timeFora: 'RSA',
    imagemCasa: require('./assets/mexico.png'),
    imagemFora: require('./assets/south africa.png'),
    horario: '16:00',
    estadio: 'Estádio Azteca',
    cidade: 'Cidade do México • México',
  },
  {
    data: '11/06',
    grupo: 'GRUPO A',
    partida: 'Coreia do Sul x Tchéquia',
    timeCasa: 'KOR',
    timeFora: 'CZE',
    imagemCasa: require('./assets/south korea.png'),
    imagemFora: require('./assets/czech republic.png'),
    horario: '23:00',
    estadio: 'Estádio Akron',
    cidade: 'Guadalajara • México',
  },
  {
    data: '12/06',
    grupo: 'GRUPO B',
    partida: 'Canadá x Bósnia e Herzegovina',
    timeCasa: 'CAN',
    timeFora: 'BIH',
    imagemCasa: require('./assets/canada.png'),
    imagemFora: require('./assets/bosnia and herzegovina.png'),
    horario: '16:00',
    estadio: 'BMO Field',
    cidade: 'Toronto • Canadá',
  },
  {
    data: '12/06',
    grupo: 'GRUPO D',
    partida: 'Estados Unidos x Paraguai',
    timeCasa: 'USA',
    timeFora: 'PAR',
    imagemCasa: require('./assets/united states.png'),
    imagemFora: require('./assets/paraguay.png'),
    horario: '22:00',
    estadio: 'SoFi Stadium',
    cidade: 'Los Angeles • Estados Unidos',
  },
];

export default function App() {

  // Agrupa jogos por data
  const jogosPorData = jogos.reduce((acc, jogo) => {
    if (!acc[jogo.data]) acc[jogo.data] = [];
    acc[jogo.data].push(jogo);
    return acc;
  }, {});

  return (
    <ScrollView style={styles.container}>
      <Image source={require('./assets/unicopa.png')} style={styles.logo} />
      <Text style={styles.titulo}>CALENDÁRIO</Text>

      {Object.entries(jogosPorData).map(([data, jogosNoDia]) => (
        <View key={data}>

          {/* Data do dia */}
          <Text style={styles.data}>{data}</Text>

          {/* Bloco único do dia */}
          <View style={styles.blocoDia}>
            {jogosNoDia.map((jogo, index) => (
              <View key={index}>

                {/* Linha divisória entre jogos */}
                {index !== 0 && <View style={styles.divisor} />}

                {/* Card do jogo */}
                <View style={styles.jogo}>
                  <Text style={styles.grupo}>{jogo.grupo}  {jogo.partida}</Text>

                  <View style={styles.placar}>
                    <Image source={jogo.imagemCasa} style={styles.bandeira} />
                    <Text style={styles.sigla}>{jogo.timeCasa}</Text>

                    <View style={styles.horarioBox}>
                      <Text style={styles.horario}>{jogo.horario}</Text>
                      <Text style={styles.vs}>vs</Text>
                    </View>
                    <Text style={[styles.sigla, styles.siglaFora]}>{jogo.timeFora}</Text>
                    <Image source={jogo.imagemFora} style={styles.bandeira} />
                  </View>

                  <View style={styles.localRow}>
                    <Text style={styles.local}>{jogo.estadio}</Text>
                    <Text style={styles.local}>{jogo.cidade}</Text>
                  </View>
                </View>

              </View>
            ))}
          </View>

        </View>
      ))}

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1b2a',
    paddingHorizontal: 16,
  },
  logo: {
    marginTop: 60,
    width: 200,
    height: 80,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  titulo: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    letterSpacing: 2,
    alignSelf: 'center',
    marginBottom: 10,
  },
  data: {
    color: '#f0c040',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 8,
  },
  blocoDia: {
    backgroundColor: '#162233',
    borderRadius: 10,
    overflow: 'hidden',   
    marginBottom: 10,
  },
  divisor: {
    height: 1,
    backgroundColor: '#2a3a4a',
  },
  jogo: {
    padding: 12,
  },
  grupo: {
    color: '#aaaaaa',
    fontSize: 11,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  placar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sigla: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    width: 80,
  },
  siglaFora: {
    textAlign: 'right',
  },
  horarioBox: {
    alignItems: 'center',
  },
  horario: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  vs: {
    color: '#aaaaaa',
    fontSize: 12,
  },
  localRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#2a3a4a',
    paddingTop: 8,
  },
  local: {
    color: '#aaaaaa',
    fontSize: 11,
  },
  bandeira: {
  width: 36,
  height: 36,
  borderRadius: 18,  
  resizeMode: 'cover',
},
});