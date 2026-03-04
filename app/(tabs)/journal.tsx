import React, { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Modal,
  SafeAreaView,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
  Keyboard,
  FlatList,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import axios from 'axios';
import Constants from "expo-constants";
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ThemedTextInput } from '@/components/ThemedTextInput';
import { ThemedSafeAreaView } from '@/components/ThemedSafeAreaView';
import { format } from 'date-fns';

const formatDate = (dateString: string) => format(new Date(dateString), 'MMMM d, yyyy');

const uri = Constants.expoConfig?.hostUri?.split(':').shift()?.concat(':5001');

interface JournalEntry {
  id: number;
  title: string;
  content: string;
  timestamp: string;
}

export default function JournalPage() {
  const { colors } = useTheme();
  const router = useRouter(); 
  const { openModal } = useLocalSearchParams(); 
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);

  useEffect(() => {
    const fetchJournalEntries = async () => {
      try {
        const response = await axios.get(`http://${uri}/journal`);
        setJournalEntries(response.data);
      } catch (error) {
        Alert.alert('Error', 'There was a problem fetching journal entries.');
      }
    };
    fetchJournalEntries();
  }, []);

  useEffect(() => {
    if (openModal === 'true') {
      setModalVisible(true); 
    }
  }, [openModal]);

  const handleSave = async () => {
    if (title && content) {
      try {
        const response = await axios.post(`http://${uri}/journal`, { title, content });
  
        if (response.status === 201) {
          Alert.alert('Journal Saved', 'Your journal entry has been saved!');
          setTitle('');
          setContent('');
  
          const updatedEntries = await axios.get(`http://${uri}/journal`);
          setJournalEntries(updatedEntries.data);
  
          closeModal();
        }
      } catch (error) {
        Alert.alert('Error', 'There was a problem saving your journal entry.');
      }
    } else {
      Alert.alert('Error', 'Both fields are required!');
    }
  };
  

  const closeModal = () => {
    setModalVisible(false);
    router.push('/journal'); 
  };

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <ThemedView type='journalEntry'>
      <View style={styles.journalTitle}>
        <ThemedText type='defaultSemiBold'>{item.title}</ThemedText>
        <ThemedText type='defaultSemiBold'>{formatDate(item.timestamp)}</ThemedText>
      </View>
      <ThemedText>{item.content}</ThemedText>
    </ThemedView>
  );

  return (
    <>
      <ThemedSafeAreaView>
        <ThemedView type='header'>
          <ThemedText type="title">My Journal</ThemedText>
          <TouchableWithoutFeedback onPress={() => setModalVisible(true)}>
            <Ionicons name="add" size={24} color={colors.primary} />
          </TouchableWithoutFeedback>
        </ThemedView>

        <ThemedView type='pageContainer'>
          <FlatList
            data={journalEntries}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
          />
        </ThemedView>
      </ThemedSafeAreaView>

      <Modal
        animationType='fade'
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <SafeAreaView style={styles.modalContainer}>
            <ThemedView style={styles.modalContent}>
              <ThemedView style={styles.titleContainer}>
                <ThemedText type="title">New Journal</ThemedText>
              </ThemedView>

              <ThemedTextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Title"
                placeholderTextColor={colors.text}
                value={title}
                onChangeText={setTitle}
              />

              <ThemedTextInput
                type='textArea'
                placeholder="Write your journal entry here..."
                placeholderTextColor={colors.text}
                value={content}
                onChangeText={setContent}
                numberOfLines={20}
              />

              <View style={styles.buttonContainer}>
                <Button title="Save Journal" onPress={handleSave} color={colors.primary} />
                <Button title="Cancel" onPress={closeModal} color={colors.primary} />
              </View>
            </ThemedView>
          </SafeAreaView>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
    marginBottom: 20,
  },
  journalTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    padding: 20,
    borderRadius: 10,
    width: '90%',
  },
  input: {
    height: 50,
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
