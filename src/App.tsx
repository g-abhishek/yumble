/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import DiceOne from '../assests/one.png';
import DiceTwo from '../assests/two.png';
import DiceThree from '../assests/three.png';
import DiceFour from '../assests/four.png';
import DiceFive from '../assests/five.png';
import DiceSix from '../assests/six.png';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const Dice = ({ imageUrl }: any) => {
  return (
    <>
      <View>
        <Image source={imageUrl} style={styles.diceImage} />
      </View>
    </>
  );
};

function App() {
  const [diceImage, setDiceImage] = useState(DiceOne);

  const rollDiceOnTap = () => {
    ReactNativeHapticFeedback.trigger('impactHeavy', {
      enableVibrateFallback: true, // if haptic type isn't supported
      ignoreAndroidSystemSettings: false, // bypass "Touch vibration" setting
    });

    const randomNumber = Math.floor(Math.random() * 6);

    switch (randomNumber) {
      case 1:
        setDiceImage(DiceOne);
        break;
      case 2:
        setDiceImage(DiceTwo);
        break;
      case 3:
        setDiceImage(DiceThree);
        break;
      case 4:
        setDiceImage(DiceFour);
        break;
      case 5:
        setDiceImage(DiceFive);
        break;
      case 6:
        setDiceImage(DiceSix);
        break;
      default:
        setDiceImage(DiceOne);
        break;
    }
  };
  return (
    <>
      <View style={styles.container}>
        <Dice imageUrl={diceImage} />
        <Pressable onPress={rollDiceOnTap}>
          <Text style={styles.rollDineBtnText}>Roll The Dice</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF2FC',
  },
  diceContainer: {
    margin: 12,
  },
  diceImage: {
    height: 200,
    width: 200,
  },
  rollDineBtnText: {
    marginVertical: 20,
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderWidth: 2,
    borderRadius: 8,
    borderColor: '#E5E0FF',
    fontSize: 16,
    color: '#8EA7E9',
    fontWeight: 700,
    textTransform: 'uppercase',
  },
  sectionContaner: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
});

export default App;
