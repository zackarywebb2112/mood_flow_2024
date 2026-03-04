import { StyleSheet } from 'react-native';
import { Hotline } from '@/components/Hotline';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ThemedScrollView } from '@/components/ThemedScrollView';
import { ThemedSafeAreaView } from '@/components/ThemedSafeAreaView';

export default function HomeScreen() {
  return (
    <ThemedSafeAreaView>
      <ThemedScrollView>
        <ThemedView style={styles.headerContainer}>
          <ThemedText type="title">Emergency Hotlines</ThemedText>
        </ThemedView>
        <ThemedView style={styles.disclaimerContainer}>
          <ThemedText type="defaultSemiBold">If you are facing an emergency, please dial 911 or your local emergency number.</ThemedText>
          <ThemedText>Your mental health and well-being are important. If you're facing a crisis or need immediate support, please reach out to the resources below. Remember, you are not alone, and there is help available.</ThemedText>
        </ThemedView>
        <Hotline
          name='National Suicide Prevention Lifeline'
          description='Available 24/7 for free and confidential support.'
          phoneNumber='18002738255'
          phoneDescription='1-800-273-TALK (8255)'
        />
        <Hotline
          name='SAMHSA Helpline'
          description='For individuals facing substance use or mental health issues. Available 24/7.'
          phoneNumber='18006624357'
          phoneDescription='1-800-662-HELP (4357)'
        />
        <Hotline
          name='Veterans Crisis Line'
          description='For veterans and their loved ones needing support.'
          phoneNumber='18002738255'
          phoneDescription='1-800-273-8255 (Press 1)'
        />
        <Hotline
          name='Domestic Violence Hotline'
          description='Support and resources for individuals experiencing domestic violence.'
          phoneNumber='18007997233'
          phoneDescription='1-800-799-SAFE (7233)'
        />
        <Hotline
          name='National Sexual Assault Hotline'
          description='Confidential support for survivors of sexual assault.'
          phoneNumber='18006564673'
          phoneDescription='1-800-656-HOPE (4673)'
        />
      </ThemedScrollView>
    </ThemedSafeAreaView>
  );
}

const styles = StyleSheet.create({
  disclaimerContainer: {
    marginBottom: 25,
  },
  headerContainer: {
    marginBottom: 10,
  },
});
