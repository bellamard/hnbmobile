import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Animated,
  Easing,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faArrowLeft,
  faMoneyBillWave,
  faFileInvoice,
  faReceipt,
  faChartBar,
  faCalendarAlt,
  faCheckCircle,
  faTimesCircle,
  faClock,
  faBox,
  faSearch,
} from '@fortawesome/free-solid-svg-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  Bilan,
  calculerTotalDepenses,
  calculerTotalFacturationsPayees,
  calculerTotalStockage,
} from '../componnents/getBilan';
import styles from './style';

const Liste = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { bilan, type } = route.params;

  const [activeTab, setActiveTab] = useState(type || 'bilans');
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  // Animations
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(30))[0];

  useEffect(() => {
    filterData();
    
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
  }, [activeTab, searchQuery, bilan]);

  // Fonction pour obtenir TOUTES les données selon l'onglet
  const getAllDataByTab = () => {
    if (!bilan || !Array.isArray(bilan)) return [];

    switch (activeTab) {
      case 'bilans':
        // Retourne tous les bilans triés par date (du plus récent au plus ancien)
        return bilan
          .filter(b => b && b.debutBilan)
          .sort((a, b) => new Date(b.debutBilan) - new Date(a.debutBilan));

      case 'depenses':
        // Rassemble toutes les dépenses de tous les bilans
        const allDepenses = [];
        bilan.forEach(bilanItem => {
          if (bilanItem.depenses && Array.isArray(bilanItem.depenses)) {
            bilanItem.depenses.forEach(depense => {
              allDepenses.push({
                ...depense,
                bilanDate: bilanItem.debutBilan
              });
            });
          }
        });
        return allDepenses.sort((a, b) => new Date(b.dateCreation || b.bilanDate) - new Date(a.dateCreation || a.bilanDate));

      case 'Facturations':
        // Rassemble toutes les facturations de tous les bilans
        const allFacturations = [];
        bilan.forEach(bilanItem => {
          if (bilanItem.facturations && Array.isArray(bilanItem.facturations)) {
            bilanItem.facturations.forEach(facturation => {
              allFacturations.push({
                ...facturation,
                bilanDate: bilanItem.debutBilan
              });
            });
          }
        });
        return allFacturations.sort((a, b) => new Date(b.dateFacturation || b.bilanDate) - new Date(a.dateFacturation || a.bilanDate));

      case 'recus':
        // Rassemble toutes les facturations PAYÉES de tous les bilans
        const allRecus = [];
        bilan.forEach(bilanItem => {
          if (bilanItem.facturations && Array.isArray(bilanItem.facturations)) {
            bilanItem.facturations
              .filter(f => f.etat === 'Payée')
              .forEach(facturation => {
                allRecus.push({
                  ...facturation,
                  bilanDate: bilanItem.debutBilan
                });
              });
          }
        });
        return allRecus.sort((a, b) => new Date(b.dateFacturation || b.bilanDate) - new Date(a.dateFacturation || a.bilanDate));

      default:
        return [];
    }
  };

  const filterData = () => {
    let allData = getAllDataByTab();

    // Appliquer la recherche si nécessaire
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      allData = allData.filter(item => {
        if (activeTab === 'bilans') {
          return (
            formatDate(item.debutBilan).toLowerCase().includes(query) ||
            (item.finBilan && formatDate(item.finBilan).toLowerCase().includes(query))
          );
        } else if (activeTab === 'depenses') {
          return (
            item.intitule?.toLowerCase().includes(query) ||
            item.motif?.toLowerCase().includes(query) ||
            item.auteur?.toLowerCase().includes(query) ||
            formatCurrency(item.montant).toLowerCase().includes(query)
          );
        } else if (activeTab === 'Facturations' || activeTab === 'recus') {
          return (
            item.utilisateurNom?.toLowerCase().includes(query) ||
            item.codeReference?.toString().includes(query) ||
            formatCurrency(item.ttc).toLowerCase().includes(query)
          );
        }
        return true;
      });
    }

    setFilteredData(allData);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date inconnue';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount) => {
    return amount?.toLocaleString() + ' FC' || '0 FC';
  };

  // Fonction pour obtenir le titre de la page selon le type
  const getPageTitle = () => {
    switch (activeTab) {
      case 'bilans':
        return 'Tous les Bilans';
      case 'depenses':
        return 'Toutes les Dépenses';
      case 'Facturations':
        return 'Toutes les Facturations';
      case 'recus':
        return 'Tous les Reçus';
      default:
        return 'Liste';
    }
  };

  // Fonction pour obtenir l'icône selon le type
  const getPageIcon = () => {
    switch (activeTab) {
      case 'bilans':
        return faChartBar;
      case 'depenses':
        return faMoneyBillWave;
      case 'Facturations':
        return faFileInvoice;
      case 'recus':
        return faReceipt;
      default:
        return faChartBar;
    }
  };

  // Composant pour l'en-tête
  const Header = () => (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <FontAwesomeIcon icon={faArrowLeft} size={20} color="#8B4513" />
      </TouchableOpacity>
      <View style={styles.headerTitleContainer}>
        <Text style={styles.headerTitle}>{getPageTitle()}</Text>
        <Text style={styles.headerSubtitle}>
          {filteredData.length} éléments trouvés
        </Text>
      </View>
      <View style={styles.iconStats}>
        <FontAwesomeIcon icon={getPageIcon()} size={20} color="#8B4513" />
      </View>
    </View>
  );

  // Composant pour la barre de recherche
  const SearchBar = () => (
    <View style={styles.searchContainer}>
      <FontAwesomeIcon icon={faSearch} size={16} color="#999" style={styles.searchIcon} />
      <TextInput
        style={styles.searchInput}
        placeholder={`Rechercher dans ${getPageTitle().toLowerCase()}...`}
        placeholderTextColor="#999"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
    </View>
  );

  // Composant pour les onglets
  const TabBar = () => (
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[styles.tabButton, activeTab === 'bilans' && styles.tabButtonActive]}
        onPress={() => setActiveTab('bilans')}
      >
        <FontAwesomeIcon 
          icon={faChartBar} 
          size={16} 
          color={activeTab === 'bilans' ? '#8B4513' : '#666'} 
        />
        <Text style={[styles.tabButtonText, activeTab === 'bilans' && styles.tabButtonTextActive]}>
          Bilans
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.tabButton, activeTab === 'depenses' && styles.tabButtonActive]}
        onPress={() => setActiveTab('depenses')}
      >
        <FontAwesomeIcon 
          icon={faMoneyBillWave} 
          size={16} 
          color={activeTab === 'depenses' ? '#8B4513' : '#666'} 
        />
        <Text style={[styles.tabButtonText, activeTab === 'depenses' && styles.tabButtonTextActive]}>
          Dépenses
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.tabButton, activeTab === 'Facturations' && styles.tabButtonActive]}
        onPress={() => setActiveTab('Facturations')}
      >
        <FontAwesomeIcon 
          icon={faFileInvoice} 
          size={16} 
          color={activeTab === 'Facturations' ? '#8B4513' : '#666'} 
        />
        <Text style={[styles.tabButtonText, activeTab === 'Facturations' && styles.tabButtonTextActive]}>
          Factures
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.tabButton, activeTab === 'recus' && styles.tabButtonActive]}
        onPress={() => setActiveTab('recus')}
      >
        <FontAwesomeIcon 
          icon={faReceipt} 
          size={16} 
          color={activeTab === 'recus' ? '#8B4513' : '#666'} 
        />
        <Text style={[styles.tabButtonText, activeTab === 'recus' && styles.tabButtonTextActive]}>
          Reçus
        </Text>
      </TouchableOpacity>
    </View>
  );

  // Composant pour les statistiques résumées - VERSION CORRIGÉE
  const StatsBar = () => {
    const getStatsData = () => {
      if (filteredData.length === 0) {
        return { 
          count: 0, 
          total: 0, 
          label: 'Aucune donnée',
          displayCurrency: false
        };
      }

      switch (activeTab) {
        case 'depenses':
          const totalDepenses = filteredData.reduce((sum, depense) => sum + (depense.montant || 0), 0);
          return {
            count: filteredData.length,
            total: totalDepenses,
            label: 'Total des dépenses',
            displayCurrency: true
          };

        case 'Facturations':
          const totalFacturations = filteredData.reduce((sum, facturation) => sum + (facturation.ttc || 0), 0);
          return {
            count: filteredData.length,
            total: totalFacturations,
            label: 'Total des facturations',
            displayCurrency: true
          };

        case 'recus':
          const totalRecus = filteredData.reduce((sum, facturation) => sum + (facturation.ttc || 0), 0);
          return {
            count: filteredData.length,
            total: totalRecus,
            label: 'Total des reçus',
            displayCurrency: true
          };

        case 'bilans':
        default:
          return {
            count: filteredData.length,
            total: filteredData.length,
            label: 'bilans au total',
            displayCurrency: false
          };
      }
    };

    const stats = getStatsData();

    return (
      <View style={styles.statsBar}>
        <Text style={styles.resultsCount}>
          {stats.count} {activeTab === 'bilans' ? 'bilans' : 'éléments'}
        </Text>
        <Text style={styles.totalAmount}>
          {stats.displayCurrency ? `${formatCurrency(stats.total)} • ` : ''}{stats.label}
        </Text>
      </View>
    );
  };

  // Composant pour une carte de dépense
  const DepenseCard = ({ depense, index }) => (
    <View style={styles.detailCard}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleContainer}>
          <FontAwesomeIcon 
            icon={depense.valide ? faCheckCircle : faClock} 
            size={16} 
            color={depense.valide ? '#27AE60' : '#E74C3C'} 
          />
          <Text style={styles.cardTitle} numberOfLines={2}>
            {depense.intitule || 'Dépense sans titre'}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: depense.valide ? 'rgba(39, 174, 96, 0.1)' : 'rgba(231, 76, 60, 0.1)' }]}>
          <FontAwesomeIcon 
            icon={depense.valide ? faCheckCircle : faClock} 
            size={12} 
            color={depense.valide ? '#27AE60' : '#E74C3C'} 
          />
          <Text style={[styles.statusText, { color: depense.valide ? '#27AE60' : '#E74C3C' }]}>
            {depense.valide ? 'Validée' : 'En attente'}
          </Text>
        </View>
      </View>
      
      <Text style={styles.cardDescription}>
        {depense.motif || 'Aucune description'}
      </Text>
      
      <View style={styles.cardFooter}>
        <View style={styles.cardInfo}>
          <FontAwesomeIcon icon={faCalendarAlt} size={12} color="#666" />
          <Text style={styles.cardInfoText}>
            {formatDate(depense.dateCreation || depense.bilanDate)}
          </Text>
        </View>
        <Text style={styles.cardAmount}>
          {formatCurrency(depense.montant)}
        </Text>
      </View>
      
      <View style={styles.cardInfo}>
        <FontAwesomeIcon icon={faBox} size={12} color="#666" />
        <Text style={styles.cardInfoText}>
          Par {depense.auteur || depense.utilisateurNom || 'Inconnu'} • 
          Bilan: {formatDate(depense.bilanDate)}
        </Text>
      </View>
    </View>
  );

  // Composant pour une carte de facturation
  const FacturationCard = ({ facturation, index }) => (
    <View style={styles.detailCard}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleContainer}>
          <FontAwesomeIcon 
            icon={facturation.etat === 'Payée' ? faCheckCircle : faClock} 
            size={16} 
            color={facturation.etat === 'Payée' ? '#27AE60' : '#E74C3C'} 
          />
          <Text style={styles.cardTitle}>
            Facture #{facturation.codeReference || 'N/A'}
          </Text>
        </View>
        <View style={[styles.statusBadge, { 
          backgroundColor: facturation.etat === 'Payée' ? 'rgba(39, 174, 96, 0.1)' : 'rgba(231, 76, 60, 0.1)' 
        }]}>
          <FontAwesomeIcon 
            icon={facturation.etat === 'Payée' ? faCheckCircle : faClock} 
            size={12} 
            color={facturation.etat === 'Payée' ? '#27AE60' : '#E74C3C'} 
          />
          <Text style={[styles.statusText, { 
            color: facturation.etat === 'Payée' ? '#27AE60' : '#E74C3C' 
          }]}>
            {facturation.etat || 'Inconnu'}
          </Text>
        </View>
      </View>

      {facturation.commandes && facturation.commandes.length > 0 && (
        <View style={styles.commandesContainer}>
          <Text style={styles.commandesTitle}>Produits commandés:</Text>
          {facturation.commandes.map((commande, cmdIndex) => (
            <View key={cmdIndex} style={styles.commandeItem}>
              <View style={styles.commandeHeader}>
                <FontAwesomeIcon icon={faBox} size={12} color="#666" />
                <Text style={styles.commandeProduct} numberOfLines={1}>
                  {commande.produitNom || 'Produit inconnu'}
                </Text>
              </View>
              <View style={styles.commandeDetails}>
                <Text style={styles.commandeDetail}>
                  {commande.nombre} x {formatCurrency(commande.produitPrixUnitaire)}
                </Text>
                <Text style={styles.commandeTotal}>
                  {formatCurrency(commande.prixTotal)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}
      
      <View style={styles.cardFooter}>
        <View style={styles.cardInfo}>
          <FontAwesomeIcon icon={faCalendarAlt} size={12} color="#666" />
          <Text style={styles.cardInfoText}>
            {formatDate(facturation.dateFacturation || facturation.bilanDate)}
          </Text>
        </View>
        <Text style={styles.cardAmount}>
          {formatCurrency(facturation.ttc)}
        </Text>
      </View>
      
      <View style={styles.cardInfo}>
        <FontAwesomeIcon icon={faBox} size={12} color="#666" />
        <Text style={styles.cardInfoText}>
          Client: {facturation.utilisateurNom || 'Inconnu'} • 
          Bilan: {formatDate(facturation.bilanDate)}
        </Text>
      </View>
    </View>
  );

  // Composant pour une carte de bilan
  const BilanCard = ({ bilanItem, index }) => (
    <TouchableOpacity
      style={styles.detailCard}
      onPress={() => navigation.navigate('Detail', { bilan: bilanItem })}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleContainer}>
          <FontAwesomeIcon icon={faChartBar} size={16} color="#8B4513" />
          <Text style={styles.cardTitle}>
            Bilan du {formatDate(bilanItem.debutBilan)}
          </Text>
        </View>
        <View style={styles.stockBadge}>
          <Text style={styles.stockText}>
            {calculerTotalStockage(bilanItem)} pcs
          </Text>
        </View>
      </View>
      
      <View style={styles.cardFooter}>
        <View style={styles.cardInfo}>
          <FontAwesomeIcon icon={faMoneyBillWave} size={12} color="#E74C3C" />
          <Text style={styles.cardInfoText}>
            Dépenses: {formatCurrency(calculerTotalDepenses(bilanItem))}
          </Text>
        </View>
        <View style={styles.cardInfo}>
          <FontAwesomeIcon icon={faFileInvoice} size={12} color="#27AE60" />
          <Text style={styles.cardInfoText}>
            Factures: {formatCurrency(calculerTotalFacturationsPayees(bilanItem))}
          </Text>
        </View>
      </View>
      
      <View style={[styles.cardFooter, { marginBottom: 0 }]}>
        <View style={styles.cardInfo}>
          <FontAwesomeIcon icon={faCalendarAlt} size={12} color="#666" />
          <Text style={styles.cardInfoText}>
            {bilanItem.finBilan ? `Clôturé le ${formatDate(bilanItem.finBilan)}` : 'En cours'}
          </Text>
        </View>
        <Text style={[styles.cardAmount, { 
          color: (calculerTotalFacturationsPayees(bilanItem) - calculerTotalDepenses(bilanItem)) >= 0 ? 
            '#27AE60' : '#E74C3C' 
        }]}>
          {formatCurrency(calculerTotalFacturationsPayees(bilanItem) - calculerTotalDepenses(bilanItem))}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // Rendu du contenu selon l'onglet actif
  const renderContent = () => {
    if (filteredData.length === 0) {
      return (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>
            {searchQuery ? 'Aucun résultat trouvé' : `Aucune donnée disponible pour ${getPageTitle().toLowerCase()}`}
          </Text>
        </View>
      );
    }

    switch (activeTab) {
      case 'depenses':
        return (
          <View style={styles.listContent}>
            {filteredData.map((depense, index) => (
              <DepenseCard key={depense.id || index} depense={depense} index={index} />
            ))}
          </View>
        );

      case 'Facturations':
        return (
          <View style={styles.listContent}>
            {filteredData.map((facturation, index) => (
              <FacturationCard key={facturation.id || index} facturation={facturation} index={index} />
            ))}
          </View>
        );

      case 'recus':
        return (
          <View style={styles.listContent}>
            {filteredData.map((facturation, index) => (
              <FacturationCard key={facturation.id || index} facturation={facturation} index={index} />
            ))}
          </View>
        );

      case 'bilans':
      default:
        return (
          <View style={styles.listContent}>
            {filteredData.map((bilanItem, index) => (
              <BilanCard key={bilanItem.id || index} bilanItem={bilanItem} index={index} />
            ))}
          </View>
        );
    }
  };

  // DEBUG: Ajoutons un console.log pour voir ce qui se passe
  useEffect(() => {
    console.log('Données filtrées:', filteredData.length);
    console.log('Onglet actif:', activeTab);
  }, [filteredData, activeTab]);

  if (isLoading && !refreshing) {
    return (
      <SafeAreaView style={styles.container}>
        <Header />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#8B4513" />
          <Text style={styles.loadingText}>Chargement...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      
      <ScrollView
        style={styles.content}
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
        <Animated.View
          style={[
            styles.detailContent,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <TabBar />
          <SearchBar />
          <StatsBar />
          {renderContent()}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Liste;