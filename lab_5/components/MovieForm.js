import React, { useState } from 'react'
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function MovieForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('')
  const [duration, setDuration] = useState('')
  const [showtime, setShowtime] = useState('')
  const [description, setDescription] = useState('')

  function handleAdd() {
    if (onAdd({ title, genre, duration, showtime, description })) {
      setTitle('')
      setGenre('')
      setDuration('')
      setShowtime('')
      setDescription('')
    }
  }
  const input = {
    style: styles.input, placeholderTextColor: '#abc1d6',
    returnKeyType: 'done', onSubmitEditing: handleAdd
  }

  return (
    <View style={styles.panel}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.fields}>
        <Text style={styles.heading}>Новий фільм</Text>
        <TextInput {...input} value={title} onChangeText={setTitle}
          accessibilityLabel="Назва фільму" placeholder="Назва фільму" />
        <TextInput {...input} value={genre} onChangeText={setGenre}
          accessibilityLabel="Жанр" placeholder="Жанр" />
        <View style={styles.row}>
          <TextInput {...input} style={[styles.input, styles.half]} value={duration}
            onChangeText={setDuration} keyboardType="numeric" maxLength={4}
            accessibilityLabel="Тривалість у хвилинах" placeholder="Хвилини" />
          <TextInput {...input} style={[styles.input, styles.half]} value={showtime}
            onChangeText={setShowtime} placeholder="ГГ:ХХ" maxLength={5}
            accessibilityLabel="Час сеансу" keyboardType="numbers-and-punctuation" />
        </View>
        <TextInput {...input} value={description} onChangeText={setDescription}
          accessibilityLabel="Опис" placeholder="Опис (необов’язково)" />
      </ScrollView>
      <TouchableOpacity onPress={handleAdd} style={styles.button} accessibilityRole="button">
        <Text style={styles.label}>Додати фільм</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  panel: { maxHeight: '61%', backgroundColor: '#20314b', padding: 12, borderRadius: 16 },
  fields: { gap: 8 },
  heading: { color: '#eef5ff', fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 8 },
  half: { flex: 1 },
  input: { minHeight: 42, fontSize: 16, color: 'white', backgroundColor: '#101c30',
    borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  button: { marginTop: 10, backgroundColor: '#38d9cf', borderRadius: 9,
    minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  label: { color: '#101c30', fontWeight: '700', fontSize: 16 }
})
