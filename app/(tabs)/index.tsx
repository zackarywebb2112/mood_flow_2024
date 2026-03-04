import React, { useEffect, useState } from 'react';
import { Alert, TouchableOpacity } from 'react-native';
import axios from 'axios';
import Constants from "expo-constants";
import { HelloWave } from '@/components/HelloWave';
import { ThemedText } from '@/components/ThemedText';
import { UserImage } from '@/components/UserImage';
import { ThemedView } from '@/components/ThemedView';
import { ThemedSafeAreaView } from '@/components/ThemedSafeAreaView';
import ProfileMenu from '@/components/profilemenu';
import { JournalSection } from '@/components/journalsection';
import { useRouter } from 'expo-router';

const API_KEY = 'ozzCFItLvy9EKGEJh+dDYQ==TuyyhPjfM70LRNIv';

const fetchQuote = async () => {
  try {
    const response = await axios.get('https://api.api-ninjas.com/v1/quotes', {
      params: { category: 'inspirational' },
      headers: { 'X-Api-Key': API_KEY },
    });

    if (response.data && response.data.length > 0) {
      return response.data[0];
    } else {
      throw new Error('No quotes found');
    }
  } catch (error) {
    console.error('Error fetching quote', error);
    throw error;
  }
};

export default function HomeScreen() {
  const [quote, setQuote] = useState<string>("");
  const [profileMenuVisible, setProfileMenuVisible] = useState(false);
  const router = useRouter();

  const generateNewQuote = async () => {
    try {
      const newQuote = await fetchQuote();
      setQuote(`"${newQuote.quote}" - ${newQuote.author}`);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch a quote. Please try again later.');
    }
  };

  const handleLogJournal = () => {
    router.push({
      pathname: '/journal',
      params: { openModal: 'true' },
    });
  };

  useEffect(() => {
    generateNewQuote();
  }, []);

  return (
    <ThemedSafeAreaView>
      <ThemedView type='header'>
        <ThemedText type="title">Welcome!</ThemedText>
        <TouchableOpacity onPress={() => setProfileMenuVisible(true)}>
          <UserImage />
        </TouchableOpacity>
      </ThemedView>

      <ThemedView type='pageContainer'>
        {/* "Quote of the Day" Section */}
        <ThemedView>
          <ThemedText type="subtitle">Quote of the Day</ThemedText>
          <ThemedText>{quote || "No quote available today."}</ThemedText>
        </ThemedView>

        {/* "Today's Journal" Section */}
        <JournalSection onLogJournal={handleLogJournal} />

        {/* Profile Menu Modal */}
        <ProfileMenu visible={profileMenuVisible} onClose={() => setProfileMenuVisible(false)} />
      </ThemedView>
    </ThemedSafeAreaView>
  );
}
