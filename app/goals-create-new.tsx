import axios from 'axios';
import React, { useState } from 'react';
import { StyleSheet, ScrollView, Button, View, Text, TextInput, TouchableOpacity, Keyboard, TouchableWithoutFeedback, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedTextInput } from '@/components/ThemedTextInput';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedTouchableOpacity } from '@/components/ThemedTouchableOpacity';
import BigBottomButton from '@/components/BigBottomButton';

// import DateTimePicker from '@react-native-community/datetimepicker';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';

import Constants from "expo-constants";

const uri = Constants.expoConfig?.hostUri?.split(':').shift()?.concat(':5001')

const CreateGoalScreen = () => {
    // Use states for all the input actions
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

    // Use states for turning the border red when a field was not filled before a button press
    const [goalNameTextColor, setGoalNameTextColor] = useState<string>('#ccc'); // Default color
    const [descTextColor, setDescTextColor] = useState<string>('#ccc'); // Default color
    const [freqDigitTextColor, setFreqDigitTextColor] = useState<string>('#ccc'); // Default color
    const [startDateTextColor, setStartDateTextColor] = useState<string>('black'); // Default color
    const [endDateTextColor, setEndDateTextColor] = useState<string>('black'); // Default color
    const [freqTextColor, setFreqTextColor] = useState<string>('#ccc'); // Default color
    const [categoryTextColor, setCategoryTextColor] = useState<string>('#ccc'); // Default color

    const onStartChange = (event: DateTimePickerEvent, selectedDate?: Date | undefined) => {
        const currentDate = selectedDate || startDate; // Update to use startDate
        // setShowStartDatePicker(false);
        setStartDate(currentDate);
    };

    const onEndChange = (event: DateTimePickerEvent, selectedDate?: Date | undefined) => {
        const currentDate = selectedDate || endDate; // Update to use startDate
        // setShowStartDatePicker(false);
        setEndDate(currentDate);
    };

    const categoryTogglePicker = () => {
        setisCategoryPickerOpen(!isCategoryPickerOpen);
    };

    const frequencyTogglePicker = () => {
        setisFrequencyPickerOpen(!isFrequencyPickerOpen);
    };

    const submitGoal = async () => {
        const formattedStartDate = startDate.toISOString().split('T')[0];
        const formattedEndDate = endDate.toISOString().split('T')[0];

        if (title && description && freqDigit && category && freqInterval && startDate && endDate) {
            try {
                const response = await axios.post(`http://${uri}/goal`, { title, description, category, freqInterval, freqDigit: parseInt(freqDigit), startDate: formattedStartDate, endDate: formattedEndDate });

                if (response.status === 201) {
                    Alert.alert('Goal Saved', 'Your goal has been saved!');
                }
            } catch (error) {
                Alert.alert('Error', 'There was a problem saving your goal.');
            }
        }
        else {
            Alert.alert('Error', 'All fields are required!');
        }

    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <ThemedScrollView >
                <ThemedTextInput
                    placeholderTextColor={goalNameTextColor}
                    value={title}
                    onChangeText={onChangeGoalName}
                    placeholder="Enter goal's name"
                ></ThemedTextInput>

                <ThemedTextInput
                    placeholderTextColor={goalNameTextColor}
                    value={description}
                    onChangeText={onChangeDescription}
                    placeholder="Enter Description"
                    multiline={true}
                />

                <TouchableOpacity onPress={categoryTogglePicker} >
                    <ThemedView 
                    type='picker'>
                        <Text style={[
                            styles.PickerText,
                            { color: category === "Select a category" ? categoryTextColor : 'black'},
                        ]}
                        >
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

                {/* <ThemedText>
                    How will you be tracking this goal?
                </ThemedText> */}

                <TouchableOpacity onPress={frequencyTogglePicker}>
                    <ThemedView
                    type='picker'>
                        <Text style={[
                            styles.PickerText,
                            { color: freqInterval === "Select a frequency" ? categoryTextColor : 'black'}
                        ]}>
                            {freqInterval}
                        </Text>
                    </ThemedView>
                </TouchableOpacity>

                {isFrequencyPickerOpen && (
                    <View >
                        <Picker
                            selectedValue={freqInterval}
                            onValueChange={(itemValue) => {
                                setFrequencySelectedValue(itemValue);
                                setisFrequencyPickerOpen(false);
                                if (itemValue == "Select a frequency") {
                                    setFreqPlaceHolderText("Please select a frequency");
                                } else {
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
                    </View>
                )}

                <ThemedTextInput
                    // style={[styles.TextInput, { borderColor: freqDigitTextColor }]}
                    placeholderTextColor={freqDigitTextColor}
                    value={freqDigit}
                    onChangeText={onChangeFreqDigit}
                    placeholder={"How many times per " + freqInterval + "?"}
                    keyboardType="numeric"
                />
                <View style={styles.dateContainer}>
                    <ThemedText style={{ color: startDateTextColor }}>Start Date: {startDate.toLocaleDateString()}</ThemedText>
                    {(
                        <DateTimePicker
                            value={startDate}
                            mode="date" // Use 'time' for time picker or 'datetime' for both
                            display="default"
                            onChange={onStartChange}
                        />
                    )}
                </View>
                <ThemedView style={styles.dateContainer}>
                    <ThemedText style={{ color: endDateTextColor }}>End Date: {endDate.toLocaleDateString()}</ThemedText>
                    {(
                        <DateTimePicker
                            value={endDate}
                            mode="date" // Use 'time' for time picker or 'datetime' for both
                            display="default"
                            onChange={onEndChange}
                        />
                    )}
                </ThemedView>
                <ThemedView style={{ marginTop: 75 }}>
                    <BigBottomButton
                        title="Create New Goal"
                        color="white"
                        onPress={() => {
                            if (title === '') { // Updates Goal Name field border
                                setGoalNameTextColor('red')
                                //console.log(1);
                            } else {
                                setGoalNameTextColor('#ccc')
                                //console.log(2);
                            } if (description === '') { //Updates description text color
                                setDescTextColor('red')
                            } else {
                                setDescTextColor('#ccc')
                            } if (freqInterval === "Select a frequency") { // Updates Frequency picker border
                                setFreqTextColor('red');
                                //console.log(3);
                            } else {
                                setFreqTextColor('#ccc');
                                //console.log(4);
                            } if (category === "Select a category") { // Updates Category picker border
                                setCategoryTextColor('red');
                                //console.log(5);
                            } else {
                                setCategoryTextColor('#ccc');
                                //console.log(6);
                            } if (freqDigit === '') { // Updates Frequency Digit field border
                                setFreqDigitTextColor('red')
                                //console.log(7);
                            } else {
                                setFreqDigitTextColor('#ccc')
                                //console.log(8);
                            }
                            if (endDate < startDate) { // Updates Dates text color
                                setStartDateTextColor('red')
                                setEndDateTextColor('red')
                                //console.log(9);
                            } else {
                                setStartDateTextColor('black')
                                setEndDateTextColor('black')
                                //console.log(10);
                            }
                            submitGoal();
                        }}
                    />
                </ThemedView>
            </ThemedScrollView>
        </TouchableWithoutFeedback>
    );
};

export default CreateGoalScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1, // Makes ThemedView stretch across the entire screen
        margin: 20,
    },
    padding: {
        padding: 10
    },
    TextInput: {
        fontSize: 16,
        justifyContent: 'center',
        padding: 15,
        margin: 15,
        backgroundColor: '#f0f0f0',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
    },
    PickerText: {
        fontSize: 16,
        // color: "#A9A9A9"
    },
    dateText: {
        marginVertical: 10,
        fontSize: 16,
    },
    dateContainer: {
        paddingHorizontal: 15,
        flexDirection: 'row',
        // alignItems: 'center',
        // justifyContent: 'space-between',
        marginVertical: 10,
    },
});
