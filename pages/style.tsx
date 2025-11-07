import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');
const isSmallDevice = width < 375;

// === SYSTÈME DE DESIGN COHÉRENT ===
export const colors = {
  // Couleurs principales
  primary: '#8B4513',
  primaryLight: 'rgba(139, 69, 19, 0.1)',
  primaryLighter: 'rgba(139, 69, 19, 0.05)',
  primaryBorder: 'rgba(139, 69, 19, 0.3)',

  // Couleurs de base
  background: '#fef7f0',
  white: '#ffffff',
  black: '#000000',

  // Couleurs de texte
  text: '#333333',
  textLight: '#666666',
  textLighter: '#999999',

  // Couleurs sémantiques
  success: '#27AE60',
  successLight: 'rgba(39, 174, 96, 0.1)',
  warning: '#E74C3C',
  warningLight: 'rgba(231, 76, 60, 0.1)',
  info: '#3498DB',
  infoLight: 'rgba(52, 152, 219, 0.1)',
  error: '#ff4757',
  errorLight: 'rgba(255, 71, 87, 0.1)',

  // Couleurs secondaires
  secondary: '#A0522D',
  accent: '#D2691E',
};

export const typography = {
  // Titres
  h1: {
    fontSize: isSmallDevice ? 32 : 36,
    fontWeight: 'bold' as const,
    lineHeight: isSmallDevice ? 38 : 42,
  },
  h2: {
    fontSize: isSmallDevice ? 24 : 28,
    fontWeight: 'bold' as const,
    lineHeight: isSmallDevice ? 30 : 34,
  },
  h3: {
    fontSize: isSmallDevice ? 20 : 24,
    fontWeight: '600' as const,
    lineHeight: isSmallDevice ? 26 : 30,
  },
  h4: {
    fontSize: isSmallDevice ? 18 : 20,
    fontWeight: '600' as const,
    lineHeight: isSmallDevice ? 24 : 26,
  },

  // Corps de texte
  bodyLarge: {
    fontSize: isSmallDevice ? 16 : 18,
    fontWeight: '400' as const,
    lineHeight: isSmallDevice ? 22 : 24,
  },
  body: {
    fontSize: isSmallDevice ? 14 : 16,
    fontWeight: '400' as const,
    lineHeight: isSmallDevice ? 20 : 22,
  },
  bodySmall: {
    fontSize: isSmallDevice ? 13 : 14,
    fontWeight: '400' as const,
    lineHeight: isSmallDevice ? 18 : 20,
  },

  // Captions
  caption: {
    fontSize: isSmallDevice ? 12 : 13,
    fontWeight: '400' as const,
    lineHeight: isSmallDevice ? 16 : 18,
  },
  captionSmall: {
    fontSize: isSmallDevice ? 11 : 12,
    fontWeight: '400' as const,
    lineHeight: isSmallDevice ? 14 : 16,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const borderRadius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 20,
  round: 50,
};

export const shadows = {
  small: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  large: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
};

// === STYLES GLOBAUX ===
const styles = StyleSheet.create({
  // === STRUCTURE DE BASE ===
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },

  // === COMPOSANTS RÉUTILISABLES ===
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryBorder,
    ...shadows.medium,
  },
  headerTitleContainer: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  headerTitle: {
    ...typography.h4,
    color: colors.primary,
  },
  headerSubtitle: {
    ...typography.caption,
    color: colors.textLight,
    marginTop: 2,
  },
  backButton: {
    padding: spacing.sm,
    marginRight: spacing.sm,
  },

  // Cartes
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadows.medium,
  },
  dataCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadows.medium,
  },

  // Boutons
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.white,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  tabButtonActive: {
    backgroundColor: colors.primaryLight,
  },
  tabButtonText: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.textLight,
    marginLeft: spacing.xs,
  },
  tabButtonTextActive: {
    color: colors.primary,
  },

  // Inputs
  input: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...typography.body,
    color: colors.text,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadows.small,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text,
  },

  // Badges
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  statusText: {
    ...typography.captionSmall,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  stockBadge: {
    backgroundColor: colors.infoLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  stockText: {
    ...typography.captionSmall,
    fontWeight: '600',
    color: colors.info,
  },

  // Icônes
  iconContainer: {
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStats: {
    marginRight: spacing.sm,
    backgroundColor: colors.white,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  dataIcon: {
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
  },

  // === STYLES SPÉCIFIQUES AUX PAGES ===

  // LAUNCH SCREEN
  launchContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  launchContent: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    width: '100%',
  },
  logoContainer: {
    marginBottom: spacing.xl,
    ...shadows.large,
  },
  logo: {
    width: isSmallDevice ? 100 : 120,
    height: isSmallDevice ? 100 : 120,
  },
  mainTitle: {
    ...typography.h1,
    color: colors.primary,
    marginBottom: spacing.xs,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    ...typography.bodyLarge,
    color: colors.secondary,
    marginBottom: spacing.lg,
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
    letterSpacing: 2,
    fontWeight: '500',
  },
  adminBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.round,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    marginTop: spacing.md,
  },
  adminText: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 1,
  },
  footer: {
    position: 'absolute',
    bottom: spacing.xxl,
    alignItems: 'center',
    width: '100%',
  },
  footerText: {
    ...typography.caption,
    color: colors.textLight,
    marginBottom: spacing.xs,
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
  },
  versionText: {
    ...typography.captionSmall,
    color: colors.textLighter,
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
  },

  // HOME SCREEN
  scrollView: {
    flex: 1,
  },
  homeContent: {
    padding: spacing.md,
  },
  statsContainer: {
    backgroundColor: colors.primaryLight,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadows.medium,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  statsTitle: {
    ...typography.h4,
    color: colors.primary,
  },
  statsDate: {
    ...typography.caption,
    color: colors.textLight,
    marginTop: spacing.xs,
  },
  footerStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textLight,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  statValue: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.primary,
  },

  // Sections communes
  sectionTitle: {
    ...typography.h4,
    color: colors.primary,
    marginBottom: spacing.md,
  },
  sectionContainer: {
    marginBottom: spacing.lg,
  },
  horizontalScroll: {
    marginHorizontal: -spacing.md,
  },
  contentBilan: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
  },

  // Cartes de bilan
  bilanCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    marginRight: spacing.sm,
    minWidth: 120,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadows.medium,
  },
  iconBox: {
    backgroundColor: colors.primaryLight,
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
    marginBottom: spacing.sm,
  },
  contentCard: {
    marginTop: spacing.xs,
  },
  titleCard: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  amountCard: {
    ...typography.bodySmall,
    fontWeight: 'bold',
    color: colors.text,
  },

  // Graphique
  chartSection: {
    marginBottom: spacing.lg,
  },
  chartContainer: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadows.medium,
  },
  chart: {
    borderRadius: borderRadius.lg,
  },

  // Section données
  dataSection: {
    marginBottom: spacing.lg,
  },
  dataGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dataCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  dataCardTitle: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  dataCardValue: {
    ...typography.body,
    fontWeight: 'bold',
  },

  // DETAIL SCREEN
  detailContent: {
    flex: 1,
    padding: spacing.md,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.xs,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadows.small,
  },
  contentSection: {
    flex: 1,
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  resultsCount: {
    ...typography.caption,
    color: colors.textLight,
    fontWeight: '500',
  },
  totalAmount: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: spacing.lg,
  },

  // Cartes de détail
  detailCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadows.medium,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  cardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: spacing.sm,
  },
  cardTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
    marginLeft: spacing.sm,
    flex: 1,
  },
  cardDescription: {
    ...typography.bodySmall,
    color: colors.textLight,
    marginBottom: spacing.sm,
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardInfoText: {
    ...typography.caption,
    color: colors.textLight,
    marginLeft: spacing.xs,
  },
  cardAmount: {
    ...typography.h4,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'right',
  },

  // États
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...typography.body,
    color: colors.primary,
    marginTop: spacing.sm,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  retryButtonText: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.white,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyStateText: {
    ...typography.body,
    color: colors.textLight,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  noDataText: {
    ...typography.body,
    color: colors.textLight,
    fontStyle: 'italic',
    textAlign: 'center',
    padding: spacing.lg,
  },
  // Ajoutez ces styles dans votre fichier style.tsx

  commandesContainer: {
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
    padding: spacing.sm,
    backgroundColor: colors.primaryLighter,
    borderRadius: borderRadius.sm,
  },
  commandesTitle: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  commandeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.primaryBorder,
  },
  commandeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  commandeProduct: {
    ...typography.caption,
    color: colors.text,
    marginLeft: spacing.xs,
    flex: 1,
  },
  commandeDetails: {
    alignItems: 'flex-end',
  },
  commandeDetail: {
    ...typography.captionSmall,
    color: colors.textLight,
  },
  commandeTotal: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.primary,
  },
});

export default styles;
