import { useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet } from 'react-native';
import { StatusMessage } from '../../components/StatusMessage';
import { usePhotos } from '../../hooks/usePhotos';
import { ROUTES } from '../../navigation/routes';

export function GalleryScreen({ navigation }) {
  const { photos, isLoading, error, refresh } = usePhotos();
  const [isRefreshing, setIsRefreshing] = useState(false);

  async function handleRefresh() {
    setIsRefreshing(true);
    await refresh();
    setIsRefreshing(false);
  }

  if (isLoading) {
    return <ActivityIndicator style={styles.loading} size="large" />;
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

  return (
    <FlatList
      data={photos}
      keyExtractor={photo => photo.name}
      numColumns={3}
      contentContainerStyle={styles.list}
      refreshing={isRefreshing}
      onRefresh={handleRefresh}
      renderItem={({ item }) => (
        <Image
          style={styles.photo}
          source={{ uri: item.uri }}
          resizeMethod="resize"
        />
      )}
      ListEmptyComponent={
        <StatusMessage
          title="No photos yet"
          message="Photos you save will appear here."
          buttonTitle="Open camera"
          onPress={() => navigation.navigate(ROUTES.CAMERA)}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
  },
  list: {
    flexGrow: 1,
  },
  photo: {
    width: '33.33%',
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: 'white',
  },
});