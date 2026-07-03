import { Text, View,  StyleSheet, Pressable } from 'react-native';
import ImageViewer from '@/components/ImageViewer';

const PlaceholderImage = require('@/assets/cameraimages/IMG_20251102_173816.jpg');

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={[{flexDirection: 'column'}]}>
        <View style={[{flexDirection: 'row'}]}>
          <Pressable onPress={() => alert ('Project 1')}>
            <ImageViewer imgSource={PlaceholderImage} />
          </Pressable>
          <Pressable onPress={() => alert ('Project 2')}>
            <ImageViewer imgSource={PlaceholderImage} />
          </Pressable>
          <Pressable onPress={() => alert ('Project 3')}>
            <ImageViewer imgSource={PlaceholderImage} />
          </Pressable>
        </View>
        <View style={[{flexDirection: 'row'}]}>
          <Pressable onPress={() => alert ('Project 4')}>
            <ImageViewer imgSource={PlaceholderImage} />
          </Pressable>
          <Pressable onPress={() => alert ('Project 5')}>
            <ImageViewer imgSource={PlaceholderImage} />
          </Pressable>
          <Pressable onPress={() => alert ('Project 6')}>
            <ImageViewer imgSource={PlaceholderImage} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
