# Mental Wellness App

## Overview
The **Mental Wellness App** is designed to help individuals monitor and improve their emotional well-being. It offers features such as mood tracking, journaling, goal setting, and crisis contact access, all while prioritizing privacy and ease of use. Built with React Native, the app supports both Android and iOS platforms.

## Features

- **Mood Tracking**: 
  - Select emotions with sliding bars to represent their intensity.
  - View mood trends with charts/graphs.
  - Receive personalized suggestions based on mood patterns.

- **Journal**:
  - Write, edit, and delete journal entries.
  - Add tags/labels (e.g., anxious, happy) to organize entries.
  - Export journal entries as PDF and securely share with professionals.

- **Goal Setting**:
  - Set personal goals with deadlines and track progress visually.
  - Receive notifications for upcoming deadlines.

- **Crisis Contacts**:
  - Access emergency contacts based on your location.
  - Add custom contacts and direct-call from the app.

- **Privacy**:
  - All data is securely stored locally with encryption, ensuring privacy.

## Demo & Wireframes

- [Demo Video]
- [Wireframes]

## System Requirements

- **Operating Systems**: 
  - Android 8.0+ 
  - iOS 13.0+
- **Memory**: 
  - 2GB RAM minimum
- **Storage**: 
  - 100MB of free space
- **Software**: 
  - Node.js (v14 or higher)
  - npm or yarn

## Installation

1. Clone the repository:
    ```bash
    git clone https://github.com/your-username/mental-wellness-app.git
    cd mental-wellness-app
    ```

2. Install the necessary dependencies:
    ```bash
    npm install
    ```

3. Run the app on an Android emulator or connected device:
    ```bash
    npm run android
    ```

   Or for iOS:
    ```bash
    npm run ios
    ```

## Testing

We use **Jest** and **React Native Testing Library** for unit and integration tests. 

### Running Tests
1. To execute all unit and integration tests:
    ```bash
    npm test
    ```

2. View coverage reports:
    ```bash
    npm run coverage
    ```

## How to Run the App

- **Android**: Use an Android emulator (or real device) with Android 8.0+.
- **iOS**: Use Xcode to run on an iOS simulator (or real device) with iOS 13.0+.

## Continuous Integration

We recommend automating testing and builds using **GitHub Actions** or **CircleCI**. The app has pre-configured workflows for these platforms.

## Authors

- **Michael Calcamuggio**
- **Ethan Aure**
- **Ariana Lundahl**
- **Noah Potter**
- **Zackary Webb**
