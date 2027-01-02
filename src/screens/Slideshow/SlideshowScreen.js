import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusMessage } from '../../components/StatusMessage';
import { useIsScreenActive } from '../../hooks/useIsScreenActive';
import { usePhotos } from '../../hooks/usePhotos';
import { useSlideshow } from '../../hooks/useSlideshow';
import { ROUTES } from '../../navigation/routes';

export function SlideshowScreen({ navigation }) {
  const { photos, isLoading, error, refresh } = usePhotos();
  const isActive = useIsScreenActive();
  const [isPaused, setIsPaused] = useState(false);
  const position = useSlideshow(photos.length, isActive && !isPaused);
  const { width } = useWindowDimensions();
  const listRef = useRef(null);

  useEffect(() => {
    if (photos.length > 0) {
      listRef.current?.scrollToIndex({
        index: position,
        animated: position !== 0,
      });
    }
  }, [position, photos.length]);

  if (isLoading) {
    return <ActivityIndicator style={styles.container} size="large" />;
  }

  if (error) {
    return (
      <StatusMessage
        title="Could not load your photos"
        message={error.message}
        buttonTitle="Try again"
        onPress={refresh}
      />
    );
  }

  if (photos.length === 0) {
    return (
      <StatusMessage
        title="No photos yet"
        message="Save some photos to start the slideshow."
        buttonTitle="Open camera"
        onPress={() => navigation.navigate(ROUTES.CAMERA)}
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={photos}
        keyExtractor={photo => photo.name}
        horizontal
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        initialNumToRender={1}
        windowSize={3}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        renderItem={({ item }) => (
          <Image
            style={{ width }}
            source={{ uri: item.uri }}
            resizeMode="contain"
            resizeMethod="resize"
          />
        )}
      />
      <View style={styles.controls}>
        <Button
          title={isPaused ? 'Resume' : 'Pause'}
          onPress={() => setIsPaused(!isPaused)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  controls: {
    padding: 16,
  },
});