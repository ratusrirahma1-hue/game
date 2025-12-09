/**
 * ============================================
 * WATERMARK DEVELOPER
 * ============================================
 * Nama        : Ratu Sri Rahma
 * Email       : ratusrirahma1@gmail.com
 * ============================================
 * 
 * FILE: app/(tabs)/info.tsx
 * DESKRIPSI: Halaman informasi developer dan aplikasi
 */

import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function InfoScreen() {
  const insets = useSafeAreaInsets();

  const handleEmailPress = () => {
    Linking.openURL('mailto:audhighasu@gmail.com');
  };

  const handleGithubPress = () => {
    Linking.openURL('https://github.com/edisuherlan');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Tentang Game</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>

        {/* ================= GAME INFO ================ */}
        <View style={styles.section}>
          <View style={styles.iconContainer}>
            <MaterialIcons name="videogame-asset" size={80} color="#4ecdc4" />
          </View>
          <Text style={styles.gameTitle}>Pemecah Bata</Text>
          <Text style={styles.gameSubtitle}>Game Breakout Sederhana</Text>

          <View style={styles.divider} />
        </View>

        {/* =================== DEVELOPER INFO (DESAIN BARU) =================== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👨‍💻 Developer</Text>

          <View style={styles.infoCardNew}>
            {/* NAMA */}
            <View style={styles.infoRowNew}>
              <MaterialIcons name="person" size={24} color="#4ecdc4" />
              <View style={styles.infoContentNew}>
                <Text style={styles.infoLabelNew}>Nama</Text>
                <Text style={styles.infoValueNew}>Ratu Sri Rahma</Text>
              </View>
            </View>

            {/* EMAIL */}
            <View style={styles.infoRowNew}>
              <MaterialIcons name="email" size={24} color="#4ecdc4" />
              <View style={styles.infoContentNew}>
                <Text style={styles.infoLabelNew}>Email</Text>
                <TouchableOpacity onPress={handleEmailPress}>
                  <Text style={[styles.infoValueNew, styles.linkTextNew]}>
                    ratusrirahma1@gmail.com
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* GITHUB */}
            <View style={styles.infoRowNew}>
              <MaterialIcons name="code" size={24} color="#4ecdc4" />
              <View style={styles.infoContentNew}>
                <Text style={styles.infoLabelNew}>GitHub</Text>
                <TouchableOpacity onPress={handleGithubPress}>
                  <Text style={[styles.infoValueNew, styles.linkTextNew]}>
                    github.com/ratusrirahma1
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* ================= APP INFO ================= */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📱 Tentang Aplikasi</Text>

          <View style={styles.infoCard}>
            <Text style={styles.appDescription}>
              Pemecah Bata adalah game breakout sederhana yang dibuat dengan React Native dan Expo.
              Game ini memiliki leaderboard, tingkat kesulitan, dan penyimpanan data lokal.
            </Text>

            <View style={styles.featureList}>
              <View style={styles.featureItem}>
                <MaterialIcons name="check-circle" size={20} color="#4ecdc4" />
                <Text style={styles.featureText}>Leaderboard lokal</Text>
              </View>

              <View style={styles.featureItem}>
                <MaterialIcons name="check-circle" size={20} color="#4ecdc4" />
                <Text style={styles.featureText}>Pengaturan kesulitan</Text>
              </View>

              <View style={styles.featureItem}>
                <MaterialIcons name="check-circle" size={20} color="#4ecdc4" />
                <Text style={styles.featureText}>Riwayat permainan</Text>
              </View>

              <View style={styles.featureItem}>
                <MaterialIcons name="check-circle" size={20} color="#4ecdc4" />
                <Text style={styles.featureText}>Ganti nama pemain</Text>
              </View>
            </View>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 Ratu Sri Rahma</Text>
          <Text style={styles.footerText}>Made with ❤️ using React Native & Expo</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({

  /* ============ container & header ============ */
  container: {
    flex: 1,
    backgroundColor: '#5f5f5eff',
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },

  scrollView: { flex: 1 },

  scrollContent: { padding: 20 },

  section: { marginBottom: 30 },

  iconContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  gameTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 5,
  },

  gameSubtitle: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 20,
  },

  divider: {
    height: 2,
    backgroundColor: '#333',
    marginVertical: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },

  /* ================== DEVELOPER CARD BARU ================== */
  infoCardNew: {
    backgroundColor: '#454943ff',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },

  infoRowNew: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },

  infoContentNew: {
    marginLeft: 15,
    flex: 1,
  },

  infoLabelNew: {
    fontSize: 13,
    color: '#a1a1b5',
    marginBottom: 2,
  },

  infoValueNew: {
    fontSize: 17,
    fontWeight: '600',
    color: '#fff',
  },

  linkTextNew: {
    color: '#ffffffff',
    textDecorationLine: 'underline',
  },

  /* ================== APP INFO CARD (lama) ================== */
  infoCard: {
    backgroundColor: '#454943ff',
    borderRadius: 12,
    padding: 20,
  },

  appDescription: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 22,
    marginBottom: 20,
  },

  featureList: { marginTop: 10 },

  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  featureText: {
    fontSize: 14,
    color: '#ccc',
    marginLeft: 10,
  },

  footer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },

  footerText: {
    fontSize: 12,
    color: '#ffffffff',
    marginBottom: 5,
  },
});
