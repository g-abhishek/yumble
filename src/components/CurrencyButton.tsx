import React from 'react';
import type { PropsWithChildren } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type CurrencyButtonProps = PropsWithChildren<{
  name: string;
  flag: string;
}>;

export default function CurrencyButton(props: CurrencyButtonProps) {
  return (
    <View style={styles.buttonContainer}>
      <Text style={styles.flag}>{props.flag}</Text>
      <Text style={styles.country}>{props.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  flag: {
    fontSize: 24,
    color: '#2d3436',
    // color: '#ffffff',
    marginBottom: 4,
  },
  country: {
    fontSize: 10,
    color: '#2d3436',
  },
});
