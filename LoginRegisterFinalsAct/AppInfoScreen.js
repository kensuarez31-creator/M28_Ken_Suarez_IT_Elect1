import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity
} from 'react-native';

const AppInfoScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>App Information</Text>
      </View>

      {/* Submitted Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Submission Details</Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Author/Submitted by:</Text>
          <Text style={styles.infoValue}>Ken Suarez</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Submitted To:</Text>
          <Text style={styles.infoValue}>Jay Ian Camelotes</Text>
        </View>
      </View>

      {/* Profile Photo Section */}
      <View style={styles.profileSection}>
        <Image
          source={require('./assets/aboutme.jpeg')} 
          style={styles.profileImage}
        />
        <Text style={styles.name}>Ken Suarez</Text>
      </View>

      {/* Bio Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.sectionContent}>
          Hello! I'm Ken Suarez, a BSIT 3rd Year Student at Trinidad Municipal College. 
         
         Im currently 20yrs. old as of November 19, 2025. This is a Finals individual project on IT ELCT. I HOPE I'LL BECOME SUCCESSFUL IN THE FUTURE!...
        </Text>
      </View>

      {/* Personal Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Full Name:</Text>
          <Text style={styles.infoValue}>Ken Suarez</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Email:</Text>
          <Text style={styles.infoValue}>kensuarez31@gmail.com</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Location:</Text>
          <Text style={styles.infoValue}>Trinidad, Bohol, Philippines</Text>
        </View>
      </View>

      {/* App Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About This App</Text>
        <Text style={styles.sectionContent}>
          This is a full-featured social media application built with React Native and Expo. 
          Features include user authentication, profile management, post creation with images, 
          real-time messaging, and SQLite database integration.
        </Text>
      </View>

      {/* Back Button */}
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Back to App</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 25,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  section: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 15,
  },
  sectionContent: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
  },
  profileSection: {
    alignItems: 'center',
    padding: 25,
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#007AFF',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontWeight: '600',
    color: '#333',
    fontSize: 14,
  },
  infoValue: {
    color: '#666',
    fontSize: 14,
    textAlign: 'right',
    flex: 1,
    marginLeft: 10,
  },
  backButton: {
    backgroundColor: '#007AFF',
    margin: 20,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AppInfoScreen;