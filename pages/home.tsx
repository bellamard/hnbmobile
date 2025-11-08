import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  RefreshControl,
  Animated,
  Easing,
  BackHandler,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faClock,
  faMoneyBillWave,
  faChartLine,
  faBox,
  faCalendarAlt,
  faFileInvoice,
  faReceipt,
  faChartBar,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import axios, { all } from 'axios';
import {
  findLatestBilan,
  findLatestNBilans,
  Bilan,
  calculerTotalDepenses,
  calculerTotalFacturationsPayees,
  calculerTotalStockage,
} from '../componnents/getBilan';
import { LineChart } from 'react-native-chart-kit';
import styles from './style';

const Home = () => {
  const [data, setData] = useState(null);
  const [allData, setAllData] = useState(null);
  const [lastNData, setLastDataN] = useState(null);
  const [depense, setDepense] = useState(0);
  const [facture, setFacture] = useState(0);
  const [stock, setStock] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Animations
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(30))[0];

  const navigation = useNavigation();

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get('https://hnb.b2la.online/items');
      const vosDonnees = response.data || null;
      const latestBilan = findLatestBilan(vosDonnees);
      const recentBilan = findLatestNBilans(vosDonnees, 5);
      setAllData(vosDonnees);
      setData(latestBilan);
      setLastDataN(recentBilan);
      setFacture(calculerTotalFacturationsPayees(latestBilan));
      setDepense(calculerTotalDepenses(latestBilan));
      setStock(calculerTotalStockage(latestBilan));
      setIsError(false);

      // Déclencher les animations après le chargement
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    } catch (error) {
      console.error('Erreur fetch:', error);
      setIsError(true);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert('Quitter', 'Êtes-vous sûr de vouloir quitter ?', [
          { text: 'Non', style: 'cancel' },
          { text: 'Oui', onPress: () => BackHandler.exitApp() },
        ]);
        return true; // Bloque l'action par défaut
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        subscription.remove();
      };
    }, []),
  );

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const formatDate = dateString => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const DataCard = ({
    title,
    value,
    icon,
    type,
    onPress,
    color = '#8B4513',
  }) => (
    <TouchableOpacity
      style={[styles.dataCard, { borderLeftColor: color }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.dataCardHeader}>
        <View style={[styles.dataIcon, { backgroundColor: color + '20' }]}>
          <FontAwesomeIcon icon={icon} size={18} color={color} />
        </View>
        <FontAwesomeIcon icon={faArrowRight} size={12} color="#999" />
      </View>
      <Text style={styles.dataCardTitle}>{title}</Text>
      <Text style={[styles.dataCardValue, { color }]}>{value}</Text>
    </TouchableOpacity>
  );

  const Card = ({ bilan, index }) => (
    <TouchableOpacity
      style={styles.bilanCard}
      onPress={() => navigation.navigate('Detail', { bilan: bilan })}
      activeOpacity={0.7}
    >
      <View style={styles.iconBox}>
        <FontAwesomeIcon icon={faCalendarAlt} size={20} color="#8B4513" />
      </View>
      <View style={styles.contentCard}>
        <Text style={styles.titleCard}>{formatDate(bilan.debutBilan)}</Text>
        <Text style={styles.amountCard}>
          {calculerTotalFacturationsPayees(bilan).toLocaleString()} FC
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderRecentBilans = () => {
    if (!lastNData || lastNData.length === 0) {
      return <Text style={styles.noDataText}>Aucun bilan récent</Text>;
    }
    return lastNData.map((bilan, index) => (
      <Card key={index} bilan={bilan} index={index} />
    ));
  };

  const chartData = () => {
    if (!lastNData || lastNData.length === 0) return null;

    const labels = lastNData.map(bilan => {
      const date = new Date(bilan.debutBilan);
      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'short',
      });
    });

    const dataPoints = lastNData.map(bilan =>
      calculerTotalFacturationsPayees(bilan),
    );

    return (
      <View style={styles.chartContainer}>
        <LineChart
          data={{
            labels: labels,
            datasets: [
              {
                data: dataPoints,
              },
            ],
          }}
          width={Dimensions.get('window').width - 40}
          height={220}
          yAxisSuffix=" FC"
          chartConfig={{
            backgroundColor: '#ffffff',
            backgroundGradientFrom: '#ffffff',
            backgroundGradientTo: '#ffffff',
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(139, 69, 19, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(139, 69, 19, ${opacity})`,
            style: {
              borderRadius: 16,
            },
            propsForDots: {
              r: '4',
              strokeWidth: '2',
              stroke: '#8B4513',
            },
          }}
          bezier
          style={styles.chart}
        />
      </View>
    );
  };

  if (isLoading && !refreshing) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#8B4513" />
          <Text style={styles.loadingText}>Chargement des données...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={require('../images/logo.png')} style={styles.logo} />
        <Text style={styles.headerTitle}>Gestion HNB</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#8B4513']}
            tintColor="#8B4513"
          />
        }
      >
        {isError ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>
              Erreur de chargement des données
            </Text>
            <TouchableOpacity style={styles.retryButton} onPress={fetchData}>
              <Text style={styles.retryButtonText}>Réessayer</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <Animated.View
            style={[
              styles.homeContent,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Statistiques principales */}
            <View style={styles.statsContainer}>
              <View style={styles.statsHeader}>
                <View style={styles.iconStats}>
                  <FontAwesomeIcon icon={faClock} size={24} color="#8B4513" />
                </View>
                <View>
                  <Text style={styles.statsTitle}>Dernier Bilan</Text>
                  <Text style={styles.statsDate}>
                    {data ? formatDate(data.debutBilan) : 'N/A'}
                  </Text>
                </View>
              </View>

              <View style={styles.footerStats}>
                <View style={styles.statItem}>
                  <FontAwesomeIcon
                    icon={faMoneyBillWave}
                    size={16}
                    color="#8B4513"
                  />
                  <Text style={styles.statLabel}>Dépenses</Text>
                  <Text style={styles.statValue}>
                    {depense.toLocaleString()} FC
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <FontAwesomeIcon
                    icon={faChartLine}
                    size={16}
                    color="#8B4513"
                  />
                  <Text style={styles.statLabel}>Factures</Text>
                  <Text style={styles.statValue}>
                    {facture.toLocaleString()} FC
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <FontAwesomeIcon icon={faBox} size={16} color="#8B4513" />
                  <Text style={styles.statLabel}>Stock</Text>
                  <Text style={styles.statValue}>
                    {stock.toLocaleString()} pcs
                  </Text>
                </View>
              </View>
            </View>

            {/* Bilans récents */}
            <View style={styles.ContainerBilan}>
              <Text style={styles.sectionTitle}>Bilans récents</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.horizontalScroll}
              >
                <View style={styles.contentBilan}>{renderRecentBilans()}</View>
              </ScrollView>
            </View>

            {/* Graphique de performance */}
            <View style={styles.chartSection}>
              <Text style={styles.sectionTitle}>Performance</Text>
              {chartData()}
            </View>

            {/* Nouvelle Section Données */}
            <View style={styles.dataSection}>
              <Text style={styles.sectionTitle}>Accès Rapide aux Données</Text>
              <View style={styles.dataGrid}>
                <DataCard
                  title="Bilans Complets"
                  value="Tous les bilans"
                  icon={faChartBar}
                  color="#8B4513"
                  onPress={() =>
                    navigation.navigate('Liste', {
                      bilan: allData,
                      type: 'bilans',
                    })
                  }
                />
                <DataCard
                  title="Dépenses"
                  value={`${depense.toLocaleString()} FC`}
                  icon={faMoneyBillWave}
                  color="#E74C3C"
                  onPress={() =>
                    navigation.navigate('Liste', {
                      bilan: allData,
                      type: 'depenses',
                    })
                  }
                />
                <DataCard
                  title="Facturations"
                  value={`${facture.toLocaleString()} FC`}
                  icon={faFileInvoice}
                  color="#27AE60"
                  onPress={() =>
                    navigation.navigate('Liste', {
                      bilan: allData,
                      type: 'Facturations',
                    })
                  }
                />
                <DataCard
                  title="Reçus"
                  value="Voir tous"
                  icon={faReceipt}
                  color="#3498DB"
                  onPress={() =>
                    navigation.navigate('Liste', {
                      bilan: allData,
                      type: 'recus',
                    })
                  }
                />
              </View>
            </View>
          </Animated.View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
