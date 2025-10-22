import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';

export default function ContactList() {
  const contacts = [
    {
      uid: 1,
      name: 'Abhishek Gupta',
      status: 'Perfect in all the fields',
      imageUrl:
        'https://cdn.pixabay.com/photo/2021/04/06/11/22/hawa-mahal-6156123_1280.jpg',
    },
    {
      uid: 2,
      name: 'Sagar Gupta',
      status: 'Perfect in all the fields',
      imageUrl:
        'https://cdn.pixabay.com/photo/2021/04/06/11/22/hawa-mahal-6156123_1280.jpg',
    },
    {
      uid: 3,
      name: 'Amar Gupta',
      status: 'Perfect in all the fields',
      imageUrl:
        'https://cdn.pixabay.com/photo/2021/04/06/11/22/hawa-mahal-6156123_1280.jpg',
    },
    {
      uid: 4,
      name: 'Ravi Gupta',
      status: 'Perfect in all the fields',
      imageUrl:
        'https://cdn.pixabay.com/photo/2021/04/06/11/22/hawa-mahal-6156123_1280.jpg',
    },
  ];
  return (
    <View>
      <Text style={styles.headingText}>ContactList</Text>
      <View style={styles.container}>
        {contacts?.map(({ uid, name, status, imageUrl }) => {
          return (
            <View key={uid} style={styles.userCard}>
              <Image source={{ uri: imageUrl }} style={styles.userImage} />
              <View>
                <Text style={styles.userName}>{name}</Text>
                <Text style={styles.userStatus}>{status}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headingText: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  container: {
    paddingHorizontal: 16,
  },
  userCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,

    backgroundColor: '#b8b8b8',
    padding: 6,
    borderRadius: 6,
  },
  userImage: {
    height: 60,
    width: 60,
    borderRadius: 60 / 2,
  },
  userName: {
    fontSize: 14,
    fontWeight: 600,
  },
  userStatus: {
    fontSize: 12,
  },
});
