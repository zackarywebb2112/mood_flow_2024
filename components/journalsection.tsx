import React, { useEffect, useState } from 'react';
import { Alert, TouchableOpacity } from 'react-native';
import axios from 'axios';
import Constants from "expo-constants";
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

const uri = Constants.expoConfig?.hostUri?.split(':').shift()?.concat(':5001');

interface JournalEntry {
  id: number;
  title: string;
  content: string;
  timestamp: string;
}

interface JournalSectionProps {
  onLogJournal: () => void; // Callback to handle logging journal
}

export function JournalSection({ onLogJournal }: JournalSectionProps) {
  const [todaysJournal, setTodaysJournal] = useState<JournalEntry | null>(null);

  const loadTodaysJournal = async () => {
    try {
      const response = await axios.get(`http://${uri}/journal`);
      const allJournals: JournalEntry[] = response.data;

      const today = new Date();
      const adjustedDate = today.toISOString().split('T')[0];

      const todaysEntries = allJournals.filter((entry) => {
        const entryDate = new Date(entry.timestamp).toISOString().split('T')[0];
        return entryDate === adjustedDate;
      });

      if (todaysEntries.length > 0) {
        const mostRecentEntry = todaysEntries[todaysEntries.length - 1];
        setTodaysJournal(mostRecentEntry);
      } else {
        setTodaysJournal(null);
      }
    } catch (error) {
      console.error("Error loading today's journal:", error);
      Alert.alert('Error', 'Failed to load today\'s journal. Please try again later.');
    }
  };

  useEffect(() => {
    loadTodaysJournal();

    const interval = setInterval(() => {
      loadTodaysJournal();
    }, 3000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <ThemedView style={{ marginTop: 20 }}>
      <ThemedText type="subtitle">Today's Journal</ThemedText>
      {todaysJournal ? (
        <ThemedView style={{ padding: 10, borderWidth: 1, borderRadius: 5, marginVertical: 10 }}>
          <ThemedText type="defaultSemiBold">{todaysJournal.title || "Untitled"}</ThemedText>
          <ThemedText numberOfLines={3} ellipsizeMode="tail">
            {todaysJournal.content || "No content available."}
          </ThemedText>
        </ThemedView>
      ) : (
        <ThemedText style={{ marginVertical: 10 }}>Enter today's first journal entry!</ThemedText>
      )}

      <TouchableOpacity
        onPress={onLogJournal} 
        style={{
          padding: 10,
          backgroundColor: '#007BFF',
          borderRadius: 5,
          alignItems: 'center',
          marginVertical: 10,
        }}
      >
        <ThemedText style={{ color: '#FFFFFF' }}>Log Today's Journal</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}
