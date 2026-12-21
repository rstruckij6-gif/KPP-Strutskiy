import React, { useState, useRef } from 'react'
import { Alert, Keyboard, KeyboardAvoidingView, Platform,
  StatusBar, StyleSheet, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import Header from './components/Header'
import MovieForm from './components/MovieForm'
import MovieList from './components/MovieList'
import { validate, createMovie, toggle, remove } from './movies'

export default function App() {
  const [movies, setMovies] = useState([])
  const nextId = useRef(0)

  function addMovie(form) {
    const error = validate(form)
    if (error) {
      Alert.alert('Помилка', error)
      return false
    }
    const movie = createMovie(form, String(++nextId.current))
    setMovies(current => [movie, ...current])
    Keyboard.dismiss()
    Alert.alert('Успіх', 'Фільм успішно додано.')
    return true
  }

  function toggleMovie(id) {
    setMovies(current => toggle(current, id))
  }

  function deleteMovie(id) {
    setMovies(current => remove(current, id))
    Alert.alert('Видалення', 'Фільм видалено.')
  }

  const done = movies.filter(movie => movie.watched).length
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="light-content" />
        <KeyboardAvoidingView style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.content}>
            <Header total={movies.length} done={done} />
            <MovieForm onAdd={addMovie} />
            <MovieList movies={movies} onToggle={toggleMovie} onDelete={deleteMovie} />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: '#101c30' },
  content: { flex: 1, width: '100%', maxWidth: 660, alignSelf: 'center',
    paddingHorizontal: 16, paddingVertical: 8, gap: 12 }
})
