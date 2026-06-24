import { View,  StyleSheet, Pressable } from 'react-native';
import { useState } from 'react';

import ImageViewer from '@/components/ImageViewer';
import Button from '@/components/Button';

export default function Index() {
  const [showAppOptions, setShowAppOptions] = useState<boolean>(false);

  const pickImageAsync = async () => {
    
  };

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Pressable onPress={() => {console.log('')}}>
          <ImageViewer imgSource={require('@/assets/cameraimages/IMG_20251102_173816.jpg')} />
        </Pressable>
        <Pressable onPress={() => {console.log('')}}>
          <ImageViewer imgSource={require('@/assets/cameraimages/IMG_20251102_173810.jpg')} />
        </Pressable>
      </View>
      {showAppOptions ? (
        <View />
      ) : (
        <View style={styles.footerContainer}>
          <Button theme="primary" label="Choose a photo" onPress={pickImageAsync}/>
          <Button label="Use this photo" onPress={() => setShowAppOptions(true)}/>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#834343',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    position: 'absolute',
    //flexDirection: 'row',
  },
  footerContainer:{
    flex: 1 / 3,
    alignItems: 'center',
  },
});
