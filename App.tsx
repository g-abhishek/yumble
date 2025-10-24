import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';

import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { object, number } from 'yup';
import { Formik } from 'formik';
import { SafeAreaView } from 'react-native-safe-area-context';

const passworSchema = object({
  passwordLength: number()
    .min(4, 'should be of min 4 characters')
    .max(16, 'should be of max 16 characters')
    .required('Length is required'),
});

export default function App() {
  const [password, setPassword] = useState('');
  const [isPasswordGenerated, setIsPasswordGenerated] = useState(false);

  const [useLowerCase, setUseLowerCase] = useState(true);
  const [useUpperCase, setUseUpperCase] = useState(false);
  const [useNumbers, setUseNumbers] = useState(false);
  const [useSymbols, setUseSymbols] = useState(false);

  const generatePasswordString = (passwordLength: number) => {
    let charactersList = '';

    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%&*';

    if (useLowerCase) charactersList += lowerCaseChars;
    if (useUpperCase) charactersList += upperCaseChars;
    if (useNumbers) charactersList += numbers;
    if (useSymbols) charactersList += symbols;

    const generatedPassword = createPassword(charactersList, passwordLength);

    setPassword(generatedPassword);
    setIsPasswordGenerated(true);
  };

  const createPassword = (characters: string, passwordLength: number) => {
    let result = '';
    for (let i = 0; i < passwordLength; i++) {
      const characterIndex = Math.round(Math.random() * characters.length);
      result += characters.charAt(characterIndex);
    }

    return result;
  };

  const resetPassword = () => {
    setPassword('');
    setIsPasswordGenerated(false);

    setUseLowerCase(true);
    setUseUpperCase(false);
    setUseNumbers(false);
    setUseSymbols(false);
  };

  return (
    <ScrollView style={styles.app} keyboardShouldPersistTaps="handled">
      <SafeAreaView style={styles.appContainer}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Password Genarator</Text>
          <Formik
            initialValues={{ passwordLength: '' }}
            validationSchema={passworSchema}
            onSubmit={values => {
              console.log(values);
              generatePasswordString(Number(values?.passwordLength));
            }}
          >
            {({
              values,
              errors,
              touched,
              isValid,
              handleChange,
              handleSubmit,
              handleReset,
            }) => (
              <>
                <View style={styles.inputWrapper}>
                  <View style={styles.inputColumn}>
                    <Text style={styles.heading}>Password Length</Text>
                    {touched.passwordLength && errors.passwordLength && (
                      <Text style={styles.errorText}>
                        {errors.passwordLength}
                      </Text>
                    )}
                  </View>
                  <TextInput
                    placeholder="Ex. 8"
                    value={values.passwordLength}
                    onChangeText={handleChange('passwordLength')}
                    keyboardType="numeric"
                    style={styles.inputStyle}
                    placeholderTextColor={'#fff'}
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Lowercase</Text>
                  <BouncyCheckbox
                    disableBuiltInState
                    isChecked={useLowerCase}
                    onPress={() => setUseLowerCase(!useLowerCase)}
                    fillColor="#29AB87"
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Uppercase</Text>
                  <BouncyCheckbox
                    disableBuiltInState
                    isChecked={useUpperCase}
                    onPress={() => setUseUpperCase(!useUpperCase)}
                    fillColor="#FED85D"
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Numbers</Text>
                  <BouncyCheckbox
                    disableBuiltInState
                    isChecked={useNumbers}
                    onPress={() => setUseNumbers(!useNumbers)}
                    fillColor="#C9A0DC"
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Symbols</Text>
                  <BouncyCheckbox
                    disableBuiltInState
                    isChecked={useSymbols}
                    onPress={() => setUseSymbols(!useSymbols)}
                    fillColor="#FC80A5"
                  />
                </View>

                <View style={styles.formActions}>
                  <TouchableOpacity
                    disabled={!isValid}
                    style={styles.primaryButton}
                    onPress={handleSubmit}
                  >
                    <Text style={styles.primaryButtonText}>
                      Generate Password
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => {
                      handleReset();
                      resetPassword();
                    }}
                  >
                    <Text style={styles.secondaryButtonText}>Reset</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </Formik>
        </View>

        {isPasswordGenerated ? (
          <View style={[styles.card, styles.cardElevated]}>
            <Text style={styles.subTitle}>Result:</Text>
            <Text selectable={true} style={styles.generatedPassword}>
              {password}
            </Text>
          </View>
        ) : null}
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  app: {
    backgroundColor: '#0a0a0a',
  },
  appContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    backgroundColor: '#0a0a0a',
  },
  formContainer: {},
  title: {
    fontSize: 24,
    fontWeight: 700,
    color: '#fff',
  },
  inputWrapper: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  inputColumn: {},
  inputStyle: {
    color: '#fff',
  },
  heading: {
    color: '#fff',
  },
  formActions: {
    flex: 1,
    flexDirection: 'row',
    width: '100%',
  },
  primaryButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#04a3ff',
    width: '50%',
  },
  primaryButtonText: {
    color: '#fff',
  },
  secondaryButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#004752',
    width: '50%',
  },
  secondaryButtonText: {
    color: '#fff',
  },
  errorText: {
    color: '#fc0000',
    fontSize: 8,
  },
  card: {
    backgroundColor: '#b4b4b4',
    borderRadius: 8,
    marginTop: 20,
    padding: 12,

    display: 'flex',
    alignItems: 'center',
  },
  cardElevated: {},
  subTitle: {
    fontSize: 14,
  },
  description: {},
  generatedPassword: {
    fontSize: 24,
    fontWeight: '600',
  },
});
