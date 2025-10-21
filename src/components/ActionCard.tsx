import {
  Linking,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import React from 'react';

export default function ActionCard() {
  function openWebsite(websiteLink: string) {
    Linking.openURL(websiteLink);
  }

  return (
    <View>
      <Text style={styles.headingText}>ActionCard</Text>
      <View style={[styles.card, styles.cardElevated]}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Whats new in Javascript 21</Text>
        </View>
        <Image
          source={{
            uri: 'https://cdn.pixabay.com/photo/2021/04/06/11/22/hawa-mahal-6156123_1280.jpg',
          }}
          style={styles.cardImage}
        />
        <View style={styles.bodyContainer}>
          <Text numberOfLines={3}>
            Lorem ipsum is placeholder text commonly used in the graphic, print,
            and publishing industries for previewing layouts and visual
            mockups.Lorem ipsum is placeholder text commonly used in the
            graphic, print, and publishing industries for previewing layouts and
            visual mockups.Lorem ipsum is placeholder text commonly used in the
            graphic, print, and publishing industries for previewing layouts and
            visual mockups.
          </Text>
        </View>
        <View style={styles.footerContainer}>
          <TouchableOpacity onPress={() => openWebsite('https://google.com')}>
            <Text style={styles.readMore}>Read More</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headingText: {},
  card: {
    width: 350,
    height: 360,
    borderRadius: 8,
    marginVertical: 8,
    marginHorizontal: 20,
  },
  cardElevated: {
    backgroundColor: '#b8b8b8',
    elevation: 3,
  },
  headerContainer: {},
  headerText: {
    margin: 8,
  },
  cardImage: {
    height: 180,
  },
  bodyContainer: {
    margin: 8,
  },
  footerContainer: {
    marginHorizontal: 8,
  },
  readMore: {
    color: '#2917ed',
  },
});
