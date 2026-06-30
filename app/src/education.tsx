import { Link } from "expo-router";
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function EducationScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* วงกลมตกแต่งพื้นหลังให้เข้าเซ็ตกับหน้าแรก */}
      <View style={styles.bgCircleTop} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Header Title */}
        <Text style={styles.headerTitle}>My Education</Text>
        <Text style={styles.headerSubtitle}>2026 </Text>
        
        {/* Timeline Container */}
        <View style={styles.timelineContainer}>
          {/* เส้นแนวตั้งของ Timeline */}
          <View style={styles.verticalLine} />

          {/* 1. การศึกษาปัจจุบัน (Current University) */}
          <View style={styles.timelineItem}>
            <View style={styles.dotActiveWrapper}>
              <View style={styles.pinkDotActive} />
            </View>
            <View style={styles.contentCardActive}>
              <View style={styles.cardHeader}>
                <Text style={styles.metaLabel}>PRESENT</Text>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>STUDYING</Text>
                </View>
              </View>
              <Text style={styles.schoolName}>King Mongkut's University of Technology North Bangkok</Text>
              <Text style={styles.facultyText}>Faculty of Technical Education</Text>
              <Text style={styles.majorText}>Computer Education</Text>
            </View>
          </View>

          {/* 2. มัธยมศึกษา (High School) */}
          <View style={styles.timelineItem}>
            <View style={styles.dotWrapper}>
              <View style={styles.pinkDot} />
            </View>
            <View style={styles.contentCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.metaLabelPast}>GRADUATED</Text>
              </View>
              <Text style={styles.schoolNamePast}>Aroonpradit School</Text>
              <Text style={styles.majorTextPast}>High School</Text>
            </View>
          </View>
        </View>

        {/* 🎀 Navigation Links 🎀 */}
        <View style={styles.navContainer}>
          <Link href="/src" asChild>
            <TouchableOpacity style={styles.navCard} activeOpacity={0.7}>
              <View style={styles.navIconWrapper}>
                <Text style={styles.navIcon}>👤</Text>
              </View>
              <View style={styles.navTextWrapper}>
                <Text style={styles.navTitle}>Back to Profile</Text>
                <Text style={styles.navSubtitle}>View student ID card info</Text>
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
                <Text style={styles.navTitle}>Contact</Text>
                <Text style={styles.navSubtitle}>Get in touch with me</Text>
              </View>
              <Text style={styles.arrowIcon}>➔</Text>
            </TouchableOpacity>
          </Link>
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
    top: -100,
    left: -100,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: '#FFF0F3',
    zIndex: 0,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingVertical: 50,
    zIndex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '300',
    color: '#FF8FA3',
    letterSpacing: 2,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A4A4A',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 40,
  },
  timelineContainer: {
    position: 'relative',
    paddingLeft: 10,
    marginBottom: 20,
    width: '95%',
  },
  verticalLine: {
    position: 'absolute',
    left: 21,
    top: 20,
    bottom: 30,
    width: 2,
    backgroundColor: '#FFF0F3',
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  dotActiveWrapper: {
    width: 24,
    alignItems: 'center',
    marginTop: 18,
  },
  pinkDotActive: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FF5C8A',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#FF5C8A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },
  dotWrapper: {
    width: 24,
    alignItems: 'center',
    marginTop: 20,
  },
  pinkDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFCCD5',
  },
  contentCardActive: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginLeft: 12,
    borderWidth: 1.5,
    borderColor: '#FFEBF0',
    shadowColor: '#FFCCD5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 3,
  },
  contentCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginLeft: 12,
    borderWidth: 1,
    borderColor: '#FFF5F6',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  metaLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FF5C8A',
    letterSpacing: 1,
  },
  metaLabelPast: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D3B1B7',
    letterSpacing: 1,
  },
  statusBadge: {
    backgroundColor: '#FFEBF0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#FF5C8A',
  },
  schoolName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2B2B2B',
    lineHeight: 22,
  },
  schoolNamePast: {
    fontSize: 16,
    fontWeight: '600',
    color: '#5A5A5A',
  },
  facultyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A4A4A',
    marginTop: 8,
  },
  majorText: {
    fontSize: 13,
    color: '#7A7A7A',
    marginTop: 4,
  },
  majorTextPast: {
    fontSize: 13,
    color: '#A39294',
    marginTop: 6,
  },
  navContainer: {
    width: '95%',
    marginTop: 20,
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
});