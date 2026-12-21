import React from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import MovieItem from './MovieItem'

export default function MovieList({ movies, onToggle, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Моя афіша</Text>
      {movies.length === 0 ? (
        <Text style={styles.hint}>Фільмів поки немає. Додайте перший!</Text>
      ) : (
        <>
          <Text style={styles.hint}>Торкніться назви, щоб змінити статус перегляду.</Text>
          <FlatList style={styles.list} data={movies} keyExtractor={item => item.id}
            keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
            renderItem={({ item }) => (
              <MovieItem movie={item} onToggle={onToggle} onDelete={onDelete} />
            )} />
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: '#20314b', borderRadius: 16, padding: 12,
    overflow: 'hidden' },
  heading: { fontSize: 19, color: 'white', fontWeight: '700' },
  hint: { fontSize: 14, color: '#c6d9ed', marginVertical: 7 },
  list: { flex: 1 }
})
