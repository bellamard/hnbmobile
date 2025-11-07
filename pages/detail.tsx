import React, { useState, useMemo } from 'react';
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
  TextInput,
  SafeAreaView,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faMoneyBillWave,
  faFileInvoice,
  faReceipt,
  faSearch,
  faCheckCircle,
  faClock,
  faTimesCircle,
  faArrowLeft,
  faBox,
  faCalendar,
  faUser,
  faTag,
  faBan,
  faShoppingCart,
} from '@fortawesome/free-solid-svg-icons';
import { Bilan } from '../componnents/getBilan';
import styles from './style';

const Detail = ({ route }) => {
  const navigation = useNavigation();
  const { bilan } = route.params;
  const [showAction, setShowAction] = useState('facturations');
  const [searchText, setSearchText] = useState('');
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const formatDate = dateString => {
    if (!dateString) return 'Date inconnue';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatCurrency = amount => {
    if (!amount) return '0 FC';
    return new Intl.NumberFormat('fr-FR').format(amount) + ' FC';
  };

  // Gestion améliorée des statuts basée sur les interfaces
  const getStatusInfo = (item, type) => {
    switch (type) {
      case 'depense':
        // Pour les dépenses - selon l'interface Depense
        if (item.annulee === true) {
          return {
            icon: faBan,
            color: '#95A5A6',
            text: 'Annulée',
            bgColor: '#95A5A620',
          };
        }
        if (item.valide === true) {
          return {
            icon: faCheckCircle,
            color: '#27AE60',
            text: 'Validée',
            bgColor: '#27AE6020',
          };
        }
        if (item.valide === false) {
          return {
            icon: faTimesCircle,
            color: '#E74C3C',
            text: 'Rejetée',
            bgColor: '#E74C3C20',
          };
        }
        return {
          icon: faClock,
          color: '#F39C12',
          text: 'En attente',
          bgColor: '#F39C1220',
        };

      case 'facture':
        // Pour les facturations - selon l'interface Facturation
        switch (item.etat) {
          case 'payee':
            return {
              icon: faCheckCircle,
              color: '#27AE60',
              text: 'Payée',
              bgColor: '#27AE6020',
            };
          case 'impayee':
            return {
              icon: faTimesCircle,
              color: '#E74C3C',
              text: 'Impayée',
              bgColor: '#E74C3C20',
            };
          case 'en_attente':
          case 'en attente':
            return {
              icon: faClock,
              color: '#F39C12',
              text: 'En attente',
              bgColor: '#F39C1220',
            };
          case 'annulee':
            return {
              icon: faBan,
              color: '#95A5A6',
              text: 'Annulée',
              bgColor: '#95A5A620',
            };
          default:
            return {
              icon: faClock,
              color: '#95A5A6',
              text: item.etat || 'Inconnu',
              bgColor: '#95A5A620',
            };
        }

      default:
        return {
          icon: faClock,
          color: '#95A5A6',
          text: 'Inconnu',
          bgColor: '#95A5A620',
        };
    }
  };

  // Composant pour afficher les commandes d'une facturation
  const CommandesList = ({ commandes }) => {
    if (!commandes || commandes.length === 0) {
      return (
        <View style={styles.cardInfo}>
          <Text style={[styles.cardInfoText, { fontStyle: 'italic' }]}>
            Aucune commande
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.commandesContainer}>
        <Text style={styles.commandesTitle}>Commandes :</Text>
        {commandes.map((commande, index) => (
          <View key={index} style={styles.commandeItem}>
            <View style={styles.commandeHeader}>
              <FontAwesomeIcon icon={faShoppingCart} size={12} color="#666" />
              <Text style={styles.commandeProduct}>
                {commande.produitNom || 'Produit inconnu'}
              </Text>
            </View>
            <View style={styles.commandeDetails}>
              <Text style={styles.commandeDetail}>
                {commande.nombre} x{' '}
                {formatCurrency(commande.produitPrixUnitaire)}
              </Text>
              <Text style={styles.commandeTotal}>
                {formatCurrency(commande.prixTotal)}
              </Text>
            </View>
          </View>
        ))}
      </View>
    );
  };

  // Composants de cartes avec les nouvelles interfaces
  const CardDepense = ({ item }) => {
    const statusInfo = getStatusInfo(item, 'depense');

    return (
      <View style={styles.detailCard}>
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleContainer}>
            <FontAwesomeIcon icon={faTag} size={16} color="#8B4513" />
            <Text style={styles.cardTitle}>
              {item.intitule || 'Dépense sans titre'}
            </Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusInfo.bgColor },
            ]}
          >
            <FontAwesomeIcon
              icon={statusInfo.icon}
              size={12}
              color={statusInfo.color}
            />
            <Text style={[styles.statusText, { color: statusInfo.color }]}>
              {statusInfo.text}
            </Text>
          </View>
        </View>

        <Text style={styles.cardDescription}>
          {item.motif || 'Aucun motif spécifié'}
        </Text>

        <View style={styles.cardFooter}>
          <View style={styles.cardInfo}>
            <FontAwesomeIcon icon={faUser} size={12} color="#666" />
            <Text style={styles.cardInfoText}>
              {item.utilisateurNom || item.auteur || 'Auteur inconnu'}
            </Text>
          </View>
          <View style={styles.cardInfo}>
            <FontAwesomeIcon icon={faCalendar} size={12} color="#666" />
            <Text style={styles.cardInfoText}>
              {formatDate(item.dateCreation)}
            </Text>
          </View>
        </View>

        <Text style={styles.cardAmount}>{formatCurrency(item.montant)}</Text>
      </View>
    );
  };

  const CardProduit = ({ item }) => (
    <View style={styles.detailCard}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleContainer}>
          <FontAwesomeIcon icon={faBox} size={16} color="#8B4513" />
          <Text style={styles.cardTitle}>{item.nom || 'Produit sans nom'}</Text>
        </View>
        <View style={styles.stockBadge}>
          <Text style={styles.stockText}>{item.quantiteStock || 0} unités</Text>
        </View>
      </View>

      <Text style={styles.cardDescription}>
        {item.description || 'Aucune description'}
      </Text>

      <View style={styles.cardFooter}>
        <View style={styles.cardInfo}>
          <FontAwesomeIcon icon={faTag} size={12} color="#666" />
          <Text style={styles.cardInfoText}>
            Type: {item.type || 'Non spécifié'}
          </Text>
        </View>
        <View style={styles.cardInfo}>
          <FontAwesomeIcon icon={faTag} size={12} color="#666" />
          <Text style={styles.cardInfoText}>Prix unitaire</Text>
        </View>
      </View>

      <Text style={styles.cardAmount}>{formatCurrency(item.prixUnitaire)}</Text>
    </View>
  );

  const CardFacture = ({ item }) => {
    const statusInfo = getStatusInfo(item, 'facture');

    return (
      <View style={styles.detailCard}>
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleContainer}>
            <FontAwesomeIcon icon={faFileInvoice} size={16} color="#8B4513" />
            <Text style={styles.cardTitle}>
              Facture #{item.codeReference || 'N/A'}
            </Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusInfo.bgColor },
            ]}
          >
            <FontAwesomeIcon
              icon={statusInfo.icon}
              size={12}
              color={statusInfo.color}
            />
            <Text style={[styles.statusText, { color: statusInfo.color }]}>
              {statusInfo.text}
            </Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.cardInfo}>
            <FontAwesomeIcon icon={faUser} size={12} color="#666" />
            <Text style={styles.cardInfoText}>
              {item.utilisateurNom || 'Utilisateur inconnu'}
            </Text>
          </View>
          <View style={styles.cardInfo}>
            <FontAwesomeIcon icon={faCalendar} size={12} color="#666" />
            <Text style={styles.cardInfoText}>
              {formatDate(item.dateFacturation)}
            </Text>
          </View>
        </View>

        {/* Affichage des commandes */}
        <CommandesList commandes={item.commandes} />

        <Text style={styles.cardAmount}>Total: {formatCurrency(item.ttc)}</Text>
      </View>
    );
  };

  // Filtrage des données avec les nouvelles propriétés
  const filteredData = useMemo(() => {
    if (!bilan) return [];

    let data = [];
    switch (showAction) {
      case 'depenses':
        data = bilan.depenses || [];
        break;
      case 'facturations':
        data = bilan.facturations || [];
        break;
      case 'produits':
        data = bilan.produits || [];
        break;
      default:
        data = [];
    }

    if (!searchText) return data;

    const searchLower = searchText.toLowerCase();

    return data.filter(item => {
      if (!item) return false;

      switch (showAction) {
        case 'depenses':
          return (
            (item.intitule?.toLowerCase() || '').includes(searchLower) ||
            (item.motif?.toLowerCase() || '').includes(searchLower) ||
            (
              item.utilisateurNom?.toLowerCase() ||
              item.auteur?.toLowerCase() ||
              ''
            ).includes(searchLower) ||
            (item.montant?.toString() || '').includes(searchLower) ||
            (item.dateCreation?.toLowerCase() || '').includes(searchLower)
          );
        case 'facturations':
          return (
            (item.codeReference?.toString() || '')
              .toLowerCase()
              .includes(searchLower) ||
            (item.etat?.toLowerCase() || '').includes(searchLower) ||
            (item.utilisateurNom?.toLowerCase() || '').includes(searchLower) ||
            (item.dateFacturation?.toLowerCase() || '').includes(searchLower) ||
            (item.ttc?.toString() || '').includes(searchLower) ||
            // Recherche dans les commandes
            item.commandes?.some(commande =>
              commande.produitNom?.toLowerCase().includes(searchLower),
            ) ||
            false
          );
        case 'produits':
          return (
            (item.nom?.toLowerCase() || '').includes(searchLower) ||
            (item.description?.toLowerCase() || '').includes(searchLower) ||
            (item.type?.toLowerCase() || '').includes(searchLower) ||
            (item.prixUnitaire?.toString() || '').includes(searchLower)
          );
        default:
          return false;
      }
    });
  }, [searchText, showAction, bilan]);

  const renderItem = ({ item, index }) => {
    if (!item) return null;

    switch (showAction) {
      case 'depenses':
        return <CardDepense item={item} />;
      case 'facturations':
        return <CardFacture item={item} />;
      case 'produits':
        return <CardProduit item={item} />;
      default:
        return null;
    }
  };

  const getViewContent = () => {
    const data = filteredData;
    const isEmpty = !data || data.length === 0;

    // Calcul du total sécurisé
    const total = data.reduce((sum, item) => {
      if (!item) return sum;
      switch (showAction) {
        case 'depenses':
          return sum + (item.montant || 0);
        case 'facturations':
          return sum + (item.ttc || 0);
        case 'produits':
          return sum; // Pas de total pour les produits
        default:
          return sum;
      }
    }, 0);

    const getSectionTitle = () => {
      switch (showAction) {
        case 'depenses':
          return 'Dépenses';
        case 'facturations':
          return 'Facturations';
        case 'produits':
          return 'Produits en stock';
        default:
          return 'Données';
      }
    };

    return (
      <View style={styles.contentSection}>
        <View style={styles.searchContainer}>
          <FontAwesomeIcon
            icon={faSearch}
            size={16}
            color="#999"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            onChangeText={setSearchText}
            value={searchText}
            placeholder={`Rechercher dans les ${getSectionTitle().toLowerCase()}...`}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.statsBar}>
          <Text style={styles.resultsCount}>
            {isEmpty ? 'Aucun' : data.length} {getSectionTitle().toLowerCase()}
            {data.length !== 1 ? 's' : ''} trouvé{data.length !== 1 ? 's' : ''}
          </Text>
          {!isEmpty &&
            (showAction === 'depenses' || showAction === 'facturations') && (
              <Text style={styles.totalAmount}>
                Total: {formatCurrency(total)}
              </Text>
            )}
        </View>

        {isEmpty ? (
          <View style={styles.emptyState}>
            <FontAwesomeIcon
              icon={
                showAction === 'depenses'
                  ? faMoneyBillWave
                  : showAction === 'facturations'
                  ? faFileInvoice
                  : faBox
              }
              size={48}
              color="#CCC"
            />
            <Text style={styles.emptyStateText}>
              {searchText
                ? 'Aucun résultat trouvé'
                : `Aucun ${getSectionTitle().toLowerCase()} disponible`}
            </Text>
          </View>
        ) : (
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item, index) =>
              `${showAction}-${item?.id || index}-${Math.random()}`
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    );
  };

  const TabButton = ({ title, icon, isActive, onPress }) => (
    <TouchableOpacity
      style={[styles.tabButton, isActive && styles.tabButtonActive]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <FontAwesomeIcon
        icon={icon}
        size={20}
        color={isActive ? '#8B4513' : '#666'}
      />
      <Text
        style={[styles.tabButtonText, isActive && styles.tabButtonTextActive]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <FontAwesomeIcon icon={faArrowLeft} size={20} color="#8B4513" />
        </TouchableOpacity>
        <Image source={require('../images/logo.png')} style={styles.logo} />
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Détail du Bilan</Text>
          <Text style={styles.headerSubtitle}>
            {formatDate(bilan?.debutBilan)}
          </Text>
        </View>
      </View>

      <Animated.View
        style={[
          styles.detailContent,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* Navigation Tabs */}
        <View style={styles.tabContainer}>
          <TabButton
            title="Dépenses"
            icon={faMoneyBillWave}
            isActive={showAction === 'depenses'}
            onPress={() => setShowAction('depenses')}
          />
          <TabButton
            title="Facturations"
            icon={faFileInvoice}
            isActive={showAction === 'facturations'}
            onPress={() => setShowAction('facturations')}
          />
          <TabButton
            title="Produits"
            icon={faBox}
            isActive={showAction === 'produits'}
            onPress={() => setShowAction('produits')}
          />
        </View>

        {/* Contenu dynamique */}
        {getViewContent()}
      </Animated.View>
    </SafeAreaView>
  );
};

export default Detail;
