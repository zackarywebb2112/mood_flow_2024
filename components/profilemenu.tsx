import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Modal, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';

interface ProfileMenuProps {
  visible: boolean;
  onClose: () => void;
  //onLogout: () => void;
}

const ProfileMenu: React.FC<ProfileMenuProps> = ({ visible, onClose/*, onLogout*/ }) => {
  const { colors } = useTheme();
  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleClose = (callback?: () => void) => {
    Animated.timing(slideAnim, {
      toValue: 300,
      duration: 300,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      slideAnim.setValue(300);
      onClose();
      if (callback) callback();
    });
  };

  const handleLogout = () => {
    handleClose(() => {
      //onLogout();
        router.replace('../');
    });
  };
  

  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={visible}
      onRequestClose={() => handleClose()}
      onDismiss={() => slideAnim.setValue(300)}
    >
      <SafeAreaView style={styles.overlay}>
        <Animated.View style={[styles.container, { backgroundColor: colors.background, shadowColor: colors.border, transform: [{ translateX: slideAnim }] }]}>
          <TouchableOpacity style={styles.closeIcon} onPress={() => handleClose()}>
            <Ionicons name="close-outline" size={30} color={colors.text} />
          </TouchableOpacity>
          <ThemedView style={[styles.content, { backgroundColor: 'transparent' }]}>
            <ThemedText type="title" style={{ color: colors.text, backgroundColor: 'transparent' }}>Profile</ThemedText>
            <ThemedText style={{ color: colors.text, backgroundColor: 'transparent', marginTop: 10 }}>Account</ThemedText>
            <ThemedText style={{ color: colors.text, backgroundColor: 'transparent', marginTop: 10 }}>Settings</ThemedText>
            
            {/* Logout Button */}
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <ThemedText style={{ color: colors.text, backgroundColor: 'transparent' }}>Logout</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </Animated.View>
      </SafeAreaView>
    </Modal>
  );
};

export default ProfileMenu;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', 
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  container: {
    width: '70%',
    height: '100%',
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    padding: 20,
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  closeIcon: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 1,
  },
  content: {
    marginTop: 60,
    backgroundColor: 'transparent',
  },
  logoutButton: {
    marginTop: 10,
    paddingVertical: 5,
  },
});
