import { Link } from "expo-router";
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* วงกลมตกแต่งพื้นหลังพาสเทล (Background Decorative Circles) */}
      <View style={styles.bgCircleTop} />
      <View style={styles.bgCircleBottom} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Avatar Section */}
        <View style={styles.avatarWrapper}>
          <View style={styles.avatarOuterBorder}>
            <Image 
              source={require('../images/mymelody.jpg')} 
              style={styles.avatar} 
            />
          </View>
        </View>

        {/* Name Section */}
        <Text style={styles.nickname}>F O A M •</Text>
        <Text style={styles.fullName}>Nuppawan Klinnirun</Text>

        {/* Card 1: Registration No. */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.metaLabel}>REGISTRATION NO.</Text>
            <View style={styles.activeBadge}>
              <Text style={styles.activeText}>ACTIVE</Text>
            </View>
          </View>
          <Text style={styles.idNumber}>6702041610282</Text>
        </View>

        {/* Card 2: Faculty & Department */}
        <View style={styles.card}>
          {/* Faculty Block */}
          <View style={styles.infoBlock}>
            <Text style={styles.metaLabel}>FACULTY</Text>
            <Text style={styles.mainInfoText}>Faculty of Technical Education</Text>
          </View>

          <View style={styles.cardDivider} />

          {/* Department Block */}
          <View style={styles.departmentRow}>
            <View style={styles.infoBlock}>
              <Text style={styles.metaLabel}>DEPARTMENT</Text>
              <Text style={styles.mainInfoText}>Computer Education</Text>
            </View>
            {/* วงกลมตัวย่อวิชาเอก CED */}
            <View style={styles.cedBadge}>
              <Text style={styles.cedText}>CED</Text>
            </View>
          </View>
        </View>

        {/* 🎀 Quick Navigation Cards 🎀 */}
        <View style={styles.navContainer}>
          <Link href="/src/education" asChild>
            <TouchableOpacity style={styles.navCard} activeOpacity={0.7}>
              <View style={styles.navIconWrapper}>
                <Text style={styles.navIcon}>🎓</Text>
              </View>
              <View style={styles.navTextWrapper}>
                <Text style={styles.navTitle}>Education Journey</Text>
                <Text style={styles.navSubtitle}>View schools & current status</Text>
              </View>
              <Text style={styles.arrowIcon}>➔</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/src/contact" asChild>
            <TouchableOpacity style={styles.navCard} activeOpacity={0.7}>
              <View style={[styles.navIconWrapper, { backgroundColor: '#FFF0F2' }]}>
                <Text style={styles.navIcon}>📱</Text>
              </View>
              <View style={styles.navTextWrapper}>
                <Text style={styles.navTitle}>Contact Channels</Text>
                <Text style={styles.navSubtitle}>Get in touch with me</Text>
              </View>
              <Text style={styles.arrowIcon}>➔</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Footer Text */}
        <View style={styles.footerContainer}>
          <View style={styles.footerLine} />
          <Text style={styles.footerText}>KMUTNB • PORTFOLIO</Text>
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
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: '#FFF0F3',
    zIndex: 0,
  },
  bgCircleBottom: {
    position: 'absolute',
    bottom: -150,
    left: -100,
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: '#FFF0F3',
    zIndex: 0,
  },
  scrollContainer: {
    alignItems: 'center',
    paddingVertical: 50,
    zIndex: 1,
  },
  avatarWrapper: {
    marginTop: 20,
    marginBottom: 35,
  },
  avatarOuterBorder: {
    padding: 8,
    borderRadius: 100,
    backgroundColor: '#FFFFFF',
    shadowColor: '#FFCCD5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  nickname: {
    fontSize: 28,
    fontWeight: '300',
    color: '#FF8FA3',
    letterSpacing: 4,
    textAlign: 'center',
  },
  fullName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#4A4A4A',
    marginTop: 10,
    marginBottom: 40,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    width: '90%',
    marginBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#FFF5F6',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  metaLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D3B1B7',
    letterSpacing: 1.2,
  },
  activeBadge: {
    backgroundColor: '#FFEBF0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  activeText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#FF5C8A',
  },
  idNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2B2B2B',
    letterSpacing: 1,
  },
  infoBlock: {
    marginVertical: 4,
  },
  mainInfoText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#3F3F3F',
    marginTop: 6,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F7F2F3',
    marginVertical: 16,
  },
  departmentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cedBadge: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FF8FA3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cedText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  navContainer: {
    width: '90%',
    marginTop: 10,
    marginBottom: 10,
  },
  navCard: {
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
    letterSpacing: 1,
  },
});