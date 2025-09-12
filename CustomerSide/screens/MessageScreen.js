// src/screens/MessageScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useFonts as useLeagueSpartan, LeagueSpartan_700Bold } from "@expo-google-fonts/league-spartan";
import { useFonts as useMontserrat, Montserrat_400Regular, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";

import ChatbotScreen from './ChatbotScreen'; 
import ChatScreen from './ChatScreen'; // Import the new ChatScreen component

// Firebase imports
import { db, auth } from '../firebaseConfig'; // Your Firebase config file
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';

export default function MessageScreen() {
    const navigation = useNavigation();
    const [selectedTab, setSelectedTab] = useState('Seller'); // Default to 'Seller' tab
    const [showChatScreen, setShowChatScreen] = useState(false);
    const [conversations, setConversations] = useState([]);
    const [selectedSeller, setSelectedSeller] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const [leagueSpartanLoaded] = useLeagueSpartan({ LeagueSpartan_700Bold });
    const [montserratLoaded] = useMontserrat({ Montserrat_400Regular, Montserrat_600SemiBold });

    // 1. Fetch conversations for the current user
    useEffect(() => {
      // **IMPORTANT: Replace with your actual customer user ID from Firebase Auth**
      const customerId = auth.currentUser ? auth.currentUser.uid : 'kgeagFa4CdfaozCqEmyfh8kp9If2'; 

      const q = query(
        collection(db, 'chats'),
        where('userId', '==', customerId),
        orderBy('lastMessageTimestamp', 'desc') // Order by most recent message
      );

      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const chats = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setConversations(chats);
        setIsLoading(false);
      }, (error) => {
        console.error("Error fetching chats: ", error);
        setIsLoading(false);
      });

      return () => unsubscribe();
    }, []);

    // Helper to format timestamp
    const formatTime = (timestamp) => {
      if (!timestamp) return '';
      const date = timestamp.toDate(); // Convert Firestore Timestamp to JS Date object
      const now = new Date();
      const diffHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

      if (diffHours < 24) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else if (diffHours < 48) {
        return 'Yesterday';
      } else {
        return date.toLocaleDateString();
      }
    };
    
    // Pass the seller information to the ChatScreen
    const handleChatPress = (sellerId) => {
      setSelectedSeller({ id: sellerId }); // Pass the seller's ID
      setShowChatScreen(true);
    };

    if (!leagueSpartanLoaded || !montserratLoaded) {
      return null;
    }

    if (showChatScreen) {
      return <ChatScreen seller={selectedSeller} onGoBack={() => setShowChatScreen(false)} />;
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Icon name="chevron-left" size={30} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.title}>Messages</Text>
                <View style={{ width: 30 }} />
            </View>
            <View style={styles.mainContent}>
                <View style={styles.tabContainer}>
                    <TouchableOpacity onPress={() => setSelectedTab('Chatbot')} style={styles.tab}>
                        <Text style={[styles.tabText, selectedTab === 'Chatbot' && styles.activeTabText]}>
                            Chatbot
                        </Text>
                        {selectedTab === 'Chatbot' && <View style={styles.tabIndicator} />}
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setSelectedTab('Seller')} style={styles.tab}>
                        <Text style={[styles.tabText, selectedTab === 'Seller' && styles.activeTabText]}>
                            Seller
                        </Text>
                        {selectedTab === 'Seller' && <View style={styles.tabIndicator} />}
                    </TouchableOpacity>
                </View>
                {selectedTab === 'Chatbot' ? (
                    <ChatbotScreen />
                ) : (
                    <View style={styles.chatListContainer}>
                      {isLoading ? (
                        <Text style={styles.loadingText}>Loading conversations...</Text>
                      ) : conversations.length > 0 ? (
                        <FlatList
                          data={conversations}
                          keyExtractor={(item) => item.id}
                          renderItem={({ item }) => (
                              <TouchableOpacity onPress={() => handleChatPress(item.sellerId)} style={styles.messageCard}>
                                <View style={styles.messageRow}>
                                  <Image source={{ uri: 'https://randomuser.me/api/portraits/men/2.jpg' }} style={styles.messageAvatar} />
                                  <View style={styles.messageTextContainer}>
                                    <Text style={styles.messageUsername}>Seller</Text> {/* Placeholder: Use the actual seller name */}
                                    <Text style={styles.messageText} numberOfLines={1}>{item.lastMessage}</Text>
                                  </View>
                                  <Text style={styles.messageTime}>{formatTime(item.lastMessageTimestamp)}</Text>
                                </View>
                              </TouchableOpacity>
                          )}
                          contentContainerStyle={{ padding: 20 }}
                        />
                      ) : (
                        <View style={styles.noChatContainer}>
                            <Text style={styles.noChatText}>No seller conversations yet.</Text>
                        </View>
                      )}
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    // ... (Your existing styles) ...
    messageTime: {
      fontSize: 12,
      color: '#888',
      alignSelf: 'flex-start'
    },
    loadingText: {
      textAlign: 'center',
      marginTop: 20,
      color: 'gray'
    }
});