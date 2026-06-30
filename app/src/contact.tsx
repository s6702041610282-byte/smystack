import { Link } from "expo-router";
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ContactScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* วงกลมตกแต่งพื้นหลังพาสเทลจาง ๆ */}
      <View style={styles.bgCircleTop} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Header Title */}
        <Text style={styles.headerTitle}>Get In Touch</Text>
        <Text style={styles.headerSubtitle}>Contact Channels</Text>

        {/* Contact Information Cards */}
        <View style={styles.cardContainer}>
          
          {/* Phone Card */}
          <View style={styles.contactCard}>
            <View style={styles.iconCircle}>
              <Text style={styles.icon}>📞</Text>
            </View>
            <View style={styles.infoWrapper}>
              <Text style={styles.labelText}>PHONE NUMBER</Text>
              <Text style={styles.valueText}>092-268-9541</Text>
            </View>
          </View>

          {/* Line ID Card */}
          <View style={styles.contactCard}>
            <View style={[styles.iconCircle, { backgroundColor: '#EBFBF3' }]}>
              <Text style={styles.icon}>💬</Text>
            </View>
            <View style={styles.infoWrapper}>
              <Text style={styles.labelText}>LINE ID</Text>
              <Text style={styles.valueText}>0962972471</Text>
            </View>
          </View>

        </View>

        {/* 🎀 Quick Navigation Cards 🎀 */}
        <View style={styles.navContainer}>
          <Link href="/src" asChild>
            <TouchableOpacity style={styles.navButtonCard} activeOpacity={0.7}>
              <View style={styles.navIconWrapper}>
                <Text style={styles.navIcon}>👤</Text>
              </View>
              <View style={styles.navTextWrapper}>
                <Text style={styles.navTitle}>Back to Profile</Text>
                <Text style={styles.navSubtitle}>View student ID card</Text>
              </View>
              <Text style={styles.arrowIcon}>➔</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/src/education" asChild>
            <TouchableOpacity style={styles.navButtonCard} activeOpacity={0.7}>
              <View style={[styles.navIconWrapper, { backgroundColor: '#FFF0F2' }]}>
                <Text style={styles.navIcon}>🎓</Text>
              </View>
              <View style={styles.navTextWrapper}>
                <Text style={styles.navTitle}>Education Journey</Text>
                <Text style={styles.navSubtitle}>View schools & history</Text>
              </View>
              <Text style={styles.arrowIcon}>➔</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Footer */}
        <View style={styles.footerContainer}>
          <View style={styles.footerLine} />
          <Text style={styles.footerText}>THANK YOU</Text>
          <View style={styles.footerLine} />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },
  bgCircleTop: {
    position: 'absolute',
    top: -120,
    right: -100,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: '#FFF0F3',
    zIndex: 0,
  },
  scrollContainer: {
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 20,
    zIndex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '300',
    color: '#FF8FA3',
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 20,
  },
  headerSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A4A4A',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 40,
  },
  cardContainer: {
    width: '95%',
    marginBottom: 25,
  },
  contactCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.03,
    shadowRadius: 16,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFF5F6',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#FFF0F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
  },
  infoWrapper: {
    marginLeft: 16,
  },
  labelText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D3B1B7',
    letterSpacing: 1,
    marginBottom: 4,
  },
  valueText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#3F3F3F',
  },
  navContainer: {
    width: '95%',
    marginTop: 10,
  },
  navButtonCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    marginBottom: 14,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFF5F6',
  },
  navIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FFF0F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 18,
  },
  navTextWrapper: {
    flex: 1,
    marginLeft: 14,
  },
  navTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#3F3F3F',
  },
  navSubtitle: {
    fontSize: 12,
    color: '#B5A4A7',
    marginTop: 2,
  },
  arrowIcon: {
    fontSize: 14,
    color: '#FF8FA3',
    fontWeight: 'bold',
    paddingHorizontal: 4,
  },
  footerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '85%',
    marginTop: 30,
  },
  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#F0E6E8',
  },
  footerText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#C2B2B4',
    paddingHorizontal: 10,
    letterSpacing: 2,
  },
});