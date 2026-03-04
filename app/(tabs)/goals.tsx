import axios from 'axios';
import React, { useState, useEffect} from 'react';
import { Alert, StyleSheet, Dimensions, View, SafeAreaView, Text, 
  TouchableOpacity, Keyboard, TouchableWithoutFeedback, Modal, Button, FlatList } from 'react-native';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedSafeAreaView } from '@/components/ThemedSafeAreaView';
import { ThemedTextInput } from '@/components/ThemedTextInput';
import { useTheme } from '@react-navigation/native';
import { Picker } from '@react-native-picker/picker';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import Ionicons from '@expo/vector-icons/Ionicons';
import CircularProgress from 'react-native-circular-progress-indicator';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import Constants from "expo-constants";
import { format, differenceInDays } from 'date-fns';

interface GoalView {
  id: number;
  title: string;
  description: string;
  category: number;
  frequencyInterval: number
  frequencyDigit: number;
  startDate: Date;
  endDate: Date;
  progress:  number;
  completedInFrequency: number;
  timesHitFrequency: number;
  lastUpdate: Date;
}

const uri = Constants.expoConfig?.hostUri?.split(':').shift()?.concat(':5001') 

const GoalHome: React.FC = () => {
  const { colors } = useTheme();
  const [views, setViews] = useState<GoalView[]>([]);
  const [isModalVisible, setModalVisible] = useState(false);

  // Use states for all the input actions
  const [goalId, setGoalId] = useState(null); // State to track if you're editing a goal
  const [title, onChangeGoalName] = React.useState('');
  const [description, onChangeDescription] = React.useState('');
  const [freqDigit, onChangeFreqDigit] = React.useState('');
  const [category, setCategorySelectedValue] = useState('Select a category');
  const [isCategoryPickerOpen, setisCategoryPickerOpen] = useState(false);
  const [freqInterval, setFrequencySelectedValue] = useState('Select a frequency');
  const [isFrequencyPickerOpen, setisFrequencyPickerOpen] = useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [freqPlaceHolderText, setFreqPlaceHolderText] = useState('-select a frequency-');
  const [isDeleteButtonVisible, setIsDeleteButtonVisible] = useState(false)

  // Use states for turning the border red when a field was not filled before a button press
  const [goalNameTextColor, setGoalNameTextColor] = useState<string>('#ccc'); // Default color
  const [descTextColor, setDescTextColor] = useState<string>('#ccc'); // Default color
  const [freqDigitTextColor, setFreqDigitTextColor] = useState<string>('#ccc'); // Default color
  const [startDateTextColor, setStartDateTextColor] = useState<string>(colors.text); // Default color
  const [endDateTextColor, setEndDateTextColor] = useState<string>(colors.text); // Default color
  const [freqTextColor, setFreqTextColor] = useState<string>('#ccc'); // Default color
  const [categoryTextColor, setCategoryTextColor] = useState<string>('#ccc'); // Default color

  const onStartChange = (event: DateTimePickerEvent, selectedDate?: Date | undefined) => {
    const currentDate = selectedDate || startDate; // Update to use startDate
    setStartDate(currentDate);
  };
  const onEndChange = (event: DateTimePickerEvent, selectedDate?: Date | undefined) => {
      const currentDate = selectedDate || endDate; // Update to use startDate
      setEndDate(currentDate);
  };
  const categoryTogglePicker = () => {
      setisCategoryPickerOpen(!isCategoryPickerOpen);
  };
  const frequencyTogglePicker = () => {
      setisFrequencyPickerOpen(!isFrequencyPickerOpen);
  };

  // Fetch journal entries when component mounts
  const [goalEntries, setGoalEntries] = useState<GoalView[]>([]);
  useEffect(() => {
    const fetchGoalEntries = async () => {
      try {
        const response = await axios.get(`http://${uri}/goal`);
        setGoalEntries(response.data); // Store the journal entries in state
      } catch (error) {
        Alert.alert('Error', 'There was a problem fetching current goals.');
      }
    };
    fetchGoalEntries();
  }, []);

  const submitGoal = async () => {
    const formattedStartDate = startDate.toISOString().split('T')[0];
    const formattedEndDate = endDate.toISOString().split('T')[0];
  
    if (title && description && freqDigit && category  && freqInterval  && startDate && endDate) {
      try {
        const goalData = {
          title, 
          description,  
          category, 
          frequencyInterval: freqInterval, 
          frequencyDigit: parseInt(freqDigit),  
          startDate: formattedStartDate, 
          endDate: formattedEndDate, 
          progress: 0, 
          completedInFrequency: 0, 
          timesHitFrequency: 0, 
          lastUpdate: new Date().toISOString().split('T')[0] // Update lastUpdate to current date
        };
        // console.log(goalData)

  
        // If goalId exists, it's an edit, otherwise it's a new goal creation
        if (goalId) {
          // PATCH request for updating an existing goal
          const response = await axios.patch(`http://${uri}/goal/${goalId}`, goalData);
          if (response.status === 200) {
            Alert.alert('Goal Updated', 'Your goal has been updated!');
          }
        } else {
          // POST request for creating a new goal
          const response = await axios.post(`http://${uri}/goal`, goalData);
          if (response.status === 201) {
            Alert.alert('Goal Saved', 'Your goal has been saved!');
          }
        }
  
        setModalVisible(false);
        // Refresh the journal entries
        const updatedEntries = await axios.get(`http://${uri}/goal`);
        setGoalEntries(updatedEntries.data);
      } catch (error) {
        Alert.alert('Error', 'There was a problem with your request.');
      }
    } else {
      Alert.alert('Error', 'All fields are required!');
    }
  };
  // When the user presses the '+' button on the goal, this will increment the progress for that goal.
  const incrementProgress = async (goalId: number) => {
    try {
      const response = await axios.patch(`http://${uri}/goal/pr
        
        ogress/${goalId}`, { progress: +1 });
      if (response.status === 200) {
        // Update the progress locally
        setGoalEntries((prevEntries) =>
          prevEntries.map((goal) =>
            goal.id === goalId
              ? { ...goal, progress: Math.min(goal.progress + 1, 100) }
              : goal
          )
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to increment progress.');
    }
  };
  
  // When the user presses the '-' button on the goal, this will decrement the progress for that goal.
  const decrementProgress = async (goalId: number) => {
    try {
      const response = await axios.patch(`http://${uri}/goal/progress/${goalId}`, { progress: -1 });
      if (response.status === 200) {
        // Update the progress locally
        setGoalEntries((prevEntries) =>
          prevEntries.map((goal) =>
            goal.id === goalId
              ? { ...goal, progress: Math.max(goal.progress - 1, 0) }
              : goal
          )
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to decrement progress.');
    }
  };
  

  const renderGoalItem = ({ item }: { item: GoalView }) => (

    <ThemedView key={item.id.toString()} style={[styles.goalView, {backgroundColor: colors.card}]}>
      <ThemedView style={[styles.leftSection, {backgroundColor: colors.card}]}>
        {/* <Text style={styles.progressLabel}>Progress</Text> */}
        <CircularProgress
          // title='item.progress / item.frequencyDigit}'
          value={(Number(item.progress) / Number(item.frequencyDigit)) * 100}
          radius={25}
          textColor={'#000'}
          fontSize={16}
          valueSuffix={'%'}
          inActiveStrokeColor={'#d3d3d3'}
          inActiveStrokeOpacity={0.5}
        >
        </CircularProgress>
        
      </ThemedView>
      <View style={styles.middleSection}>
        <ThemedText type="subtitle">{item.title}</ThemedText>
        <ThemedText numberOfLines={1} ellipsizeMode='tail' style={styles.description}>
          {item.description}
        </ThemedText>
        <ThemedText>
          {(() => {
            const startDate = new Date(item.startDate); // Convert startDate to Date object
            const endDate = new Date(item.endDate);     // Convert endDate to Date object
            let today = new Date();
            const daysLeft = differenceInDays(endDate, today);

            // (startDate != today) ? null : today = startDate;
            // const difference = differenceInDays(endDate, startDate); // Calculate the difference in days

            return daysLeft >= 0 ? `${daysLeft} days left` : `Event has passed`;

            // // Display "X days left" or "Event has passed"
            // if (daysLeft >= 0) {
            //   return `${daysLeft} days left`;
            // } else {
            //   return "Event has passed";
            // }
          })()}
        </ThemedText>
      </View>
      <View style={styles.rightSection}>
        <View style={styles.rightSubSection}>
          <TouchableOpacity onPress={() => incrementProgress(item.id)}>
            <Ionicons name="add" size={24} color='green' />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => decrementProgress(item.id)}>
            <Ionicons name="remove-outline" size={24} color='red' />
          </TouchableOpacity>
        </View>
         <TouchableOpacity onPress={() => fillModalForEdit(item)}> {/* Alert.alert(`Edit ${item.title}`) */}
          <Text style={styles.detailsButton}>Edit</Text>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
  
  const fillModalForEdit = (item: GoalView) => {
    setModalVisible(true);
    setGoalId(item.id);
    onChangeGoalName(item.title);
    onChangeDescription(item.description);
    onChangeFreqDigit(item.frequencyDigit.toString());
    setCategorySelectedValue(item.category);
    setFrequencySelectedValue(item.frequencyInterval);
    setStartDate(item.startDate);
    setStartDate(new Date(item.startDate));
    setEndDate(new Date(item.endDate));
    setIsDeleteButtonVisible(true)
  }

  const handleSaveGoal = () => {
      if (title === '') { // Updates Goal Name field border
          setGoalNameTextColor('red')
      } else {
          setGoalNameTextColor('#ccc')
      } if (description === '') { //Updates description text color
          setDescTextColor('red')
      } else {
          setDescTextColor('#ccc')
      } if (freqInterval === "Select a frequency") { // Updates Frequency picker border
          setFreqTextColor('red');
      } else { 
          setFreqTextColor('#ccc'); 
      } if (category === "Select a category") { // Updates Category picker border
          setCategoryTextColor('red'); 
      } else { 
          setCategoryTextColor('#ccc');
      } if (freqDigit === '') { // Updates Frequency Digit field border
          setFreqDigitTextColor('red')
      } else {
          setFreqDigitTextColor('#ccc')
      }
      if (endDate < startDate) { // Updates Dates text color
          setStartDateTextColor('red')
          setEndDateTextColor('red')
      } else {
          setStartDateTextColor('black')
          setEndDateTextColor('black')
      }
      submitGoal();
  }

  const handledelete = async (goalId: number) => {
    try {
      const response = await axios.delete(`http://${uri}/goal/${goalId}`);
      if (response.status === 200) {
        Alert.alert('Goal Deleted', 'The goal has been successfully deleted.');
        // Remove the deleted goal from the local state
        setGoalEntries((prevEntries) =>
          prevEntries.filter((goal) => goal.id !== goalId)
        );
        setModalVisible(false); // Close the modal if it was open
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to delete the goal. Please try again.');
    }
  };

  const resetFields = () => {
    setGoalId(null);  // Reset to null for new goal creation
    onChangeGoalName('');
    onChangeDescription('');
    onChangeFreqDigit('');
    setCategorySelectedValue('Select a category');
    setFrequencySelectedValue('Select a frequency');
    setStartDate(new Date());
    setEndDate(new Date());
    setGoalNameTextColor('#ccc');
    setDescTextColor('#ccc');
    setFreqDigitTextColor('#ccc');
    setStartDateTextColor(colors.text);
    setEndDateTextColor(colors.text);
    setFreqTextColor('#ccc');
    setCategoryTextColor('#ccc');
  };

  return (
    <>
      <ThemedSafeAreaView >
        <ThemedView type='header'>
          <ThemedText type="title">Goals</ThemedText>
          <TouchableOpacity onPress={() => { 
            resetFields(); 
            setModalVisible(true); 
            setIsDeleteButtonVisible(false); 
            setStartDateTextColor(colors.text); 
            setEndDateTextColor(colors.text)}}>
            <Ionicons name="add" size={24} color={colors.primary} />
          </TouchableOpacity>
        </ThemedView>


        <ThemedView type='pageContainer'>
          <FlatList
            data={goalEntries}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderGoalItem}
          />
        </ThemedView>
      </ThemedSafeAreaView>

      {/* Modal for Creating Goals */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <SafeAreaView style={styles.modalContainer}>
            <ThemedView style={styles.modalContent}>
              {/* Modal Title */}
              <ThemedView  style={styles.titleContainer}>
                <ThemedText type="title">New Goal</ThemedText>
                { isDeleteButtonVisible && (
                <View style={styles.deleteButton}>
                  <Button
                      title="Delete"
                      onPress={() => handledelete(goalEntries.find((goal) => goal.title === title)!.id)}
                      color="#E3183A"
                  />
                </View>
                )}
              </ThemedView>

              <ThemedScrollView >
                <ThemedTextInput
                    placeholderTextColor={goalNameTextColor}
                    value={title}
                    onChangeText={onChangeGoalName}
                    placeholder="Enter goal's name"
                ></ThemedTextInput>

                <ThemedTextInput
                    type='textArea'
                    placeholder="Enter Description"
                    placeholderTextColor={goalNameTextColor}
                    value={description}
                    onChangeText={onChangeDescription}
                    numberOfLines={10}
                />

                <TouchableOpacity onPress={categoryTogglePicker} >
                    <ThemedView 
                    type='picker'>
                        <Text style={[
                            styles.PickerText,
                            { color: category === "Select a category" ? categoryTextColor : colors.text},
                        ]}>
                          {category}
                        </Text>
                    </ThemedView>
                </TouchableOpacity>

                {isCategoryPickerOpen && (
                    <View>
                        <Picker
                            selectedValue={category}
                            onValueChange={(itemValue) => {
                                setCategorySelectedValue(itemValue);
                                setisCategoryPickerOpen(false);
                            }}>
                            <Picker.Item label="Select a category" value="Select a category" />
                            <Picker.Item label="Personal" value="Personal" />
                            <Picker.Item label="Mental" value="Mental" />
                            <Picker.Item label="Physical" value="Physical" />
                            <Picker.Item label="Spiritual" value="Spiritual" />
                            <Picker.Item label="Family" value="Family" />
                        </Picker>
                    </View>
                )}

                <TouchableOpacity onPress={frequencyTogglePicker}>
                    <ThemedView
                    type='picker'>
                        <Text style={[
                            styles.PickerText,
                            { color: freqInterval === "Select a frequency" ? categoryTextColor : colors.text}
                        ]}>
                            {freqInterval}
                        </Text>
                    </ThemedView>
                </TouchableOpacity>

                {isFrequencyPickerOpen && (
                    <ThemedView 
                    // type='picker'
                    >
                        <Picker
                            selectedValue={freqInterval}
                            onValueChange={(itemValue) => {
                                setFrequencySelectedValue(itemValue);
                                setisFrequencyPickerOpen(false);
                                console.log(itemValue)
                                if (itemValue == "Select a frequency"){
                                    setFreqPlaceHolderText("Please select a frequency");
                                }else {
                                    setFreqPlaceHolderText(" How many times " + itemValue.toLowerCase() + "?");
                                }
                            }}>
                            <Picker.Item label="Select a frequency" value="Select a frequency" />
                            <Picker.Item label="Daily" value="Daily" />
                            <Picker.Item label="Every Week" value="Every Week" />
                            <Picker.Item label="Every 2 weeks" value="Every 2 Weeks" />
                            <Picker.Item label="Every Month" value="Every Month" />
                            <Picker.Item label="Every Year" value="Every Year" />
                        </Picker>
                    </ThemedView>
                )}

                <ThemedTextInput
                    // style={[styles.TextInput, { borderColor: freqDigitTextColor }]}
                    placeholderTextColor={ freqDigitTextColor }
                    value={freqDigit}
                    onChangeText={onChangeFreqDigit}
                    placeholder={"How many times " + freqInterval.toLowerCase() + "?"}
                    keyboardType="numeric"
                />
                <View style={styles.dateContainer}>
                    <ThemedText style={{ color: startDateTextColor }}>Start Date: </ThemedText> {/* {startDate.toLocaleDateString()} */}
                    { ( 
                        <DateTimePicker
                            value={startDate}
                            mode="date" // Use 'time' for time picker or 'datetime' for both
                            display="default"
                            onChange={onStartChange}
                        />
                    )}
                </View>
                <ThemedView style={styles.dateContainer}>
                    <ThemedText style={{ color: endDateTextColor }}>End Date: </ThemedText> {/* {endDate.toLocaleDateString()} */}
                    { ( 
                        <DateTimePicker
                            value={endDate}
                            mode="date" // Use 'time' for time picker or 'datetime' for both
                            display="default"
                            onChange={onEndChange}
                        />
                    )}
                </ThemedView>
              </ThemedScrollView>
              {/* Action Buttons */}
              
              <View style={styles.buttonContainer}>
                <Button title="Save Goal" onPress={handleSaveGoal} color={colors.primary} />
                <Button title="Cancel" onPress={() => setModalVisible(false)} color={colors.primary} />
              </View>              
            </ThemedView>
          </SafeAreaView>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};

export default GoalHome;

// Styles
const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20
  },
  // closeButton: {
  //   marginTop: 20,
  //   padding: 10,
  //   backgroundColor: 'red',
  //   alignItems: 'center',
  //   borderRadius: 5,
  // },
  // closeButtonText: {
  //   color: 'white',
  //   fontWeight: 'bold',
  // },
  container: {
    flex: 1,
  },
  dateContainer: {
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  deleteButton: {
    justifyContent: 'center',
  },
  description: {
    // color: '#666',
    fontSize: 14,
  },
  detailsButton: {
    color: '#0084FF',
    fontWeight: 'bold',
  },
  goalView: {
    flexDirection: 'row',
    padding: 10,
    // marginVertical: 3,
    borderRadius: 10,
    alignItems: 'center',

  },
  input: {
    height: 50,
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 20,
    borderRadius: 5,
    // borderColor: colors.border, // Themed border
  },
  leftSection: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 60
  },
  middleSection: {
    flex: 1,
    paddingHorizontal: 5,
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)', // Semi-transparent overlay
  },
  modalContent: {
    padding: 20,
    borderRadius: 10,
    width: '90%',
    height: '90%',
    // backgroundColor: 'white' //colors.card, // Match theme's background
  },
  progressLabel: {
    marginBottom: 5,
    fontSize: 14,
  },
  PickerText: {
    fontSize: 16,
    // color: "#A9A9A9"
  },
  rightSection: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightSubSection:{
    flexDirection: 'column',
    justifyContent: 'space-between',
    // alignItems: 'baseline',
    // marginBottom: 20,
    paddingRight: 10
  },
  scrollViewContent: {
    paddingBottom: 70,
  },
  textArea: {
    height: 150,
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 20,
    borderRadius: 5,
    textAlignVertical: 'top',
    // borderColor: colors.border,
  },
  titleContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  }
});
