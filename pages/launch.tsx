import React, { useEffect, useRef } from 'react';
import { Text, View, Image, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import styles from './style';

const Launch = () => {
  const navigation = useNavigation();
  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animation séquence
    Animated.parallel([
      // Fade in général
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      // Scale du logo
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.elastic(1.2),
        useNativeDriver: true,
      }),
      // Slide up du contenu
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      // Rotation subtile du logo
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ]).start();

    getHome();
  }, []);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const getHome = () => {
    setTimeout(() => {
      navigation.navigate('Home' as never);
    }, 4000);
  };

  return (
    <SafeAreaView style={styles.launchContainer}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          },
        ]}
      >
        {/* Logo avec animation de rotation */}
        <Animated.View
          style={[
            styles.logoContainer,
            { transform: [{ rotate: rotateInterpolate }] },
          ]}
        >
          <Image
            source={require('../images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>

        {/* Titre principal avec animation séparée */}
        <Animated.Text style={[styles.mainTitle, { opacity: fadeAnim }]}>
          HNB
        </Animated.Text>

        {/* Sous-titre */}
        <Animated.Text style={[styles.subtitle, { opacity: fadeAnim }]}>
          pâtisserie | Cafétéria
        </Animated.Text>

        {/* Badge admin */}
        <Animated.View
          style={[
            styles.adminBadge,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Text style={styles.adminText}>admin</Text>
        </Animated.View>
      </Animated.View>

      {/* Footer avec animation delay */}
      <Animated.View
        style={[
          styles.footer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Text style={styles.footerText}>Powered by b2la it com</Text>
        <Text style={styles.versionText}>Version 1.0.2</Text>
      </Animated.View>
    </SafeAreaView>
  );
};

export default Launch;
