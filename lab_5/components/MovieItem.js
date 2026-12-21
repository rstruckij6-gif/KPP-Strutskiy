import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function MovieItem({ movie, onToggle, onDelete }) {
  const { id, title, genre, duration, showtime, description, watched } = movie
  return (
    <View style={[styles.item, watched && styles.done]}>
      <TouchableOpacity style={styles.info} onPress={() => onToggle(id)}
        accessibilityRole="checkbox" accessibilityState={{ checked: watched }}>
        <Text style={[styles.title, watched && styles.strike]}>{title}</Text>
        <Text style={styles.detail}>{genre} · {duration} хв</Text>
        <Text style={styles.detail}>Сеанс о {showtime}</Text>
        {description ? <Text style={styles.detail}>{description}</Text> : null}
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onDelete(id)} style={styles.remove}
        accessibilityRole="button" accessibilityLabel={`Видалити фільм ${title}`}>
        <Text style={styles.action}>Видалити</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#dfedff',
    borderRadius: 12, marginBottom: 9, padding: 10, gap: 8 },
  done: { backgroundColor: '#c1f3d8' },
  info: { flex: 1 },
  title: { fontWeight: '700', fontSize: 17, color: '#101c30' },
  strike: { textDecorationLine: 'line-through', color: '#14583b' },
  detail: { marginTop: 3, fontSize: 14, color: '#32445c' },
  remove: { justifyContent: 'center', minHeight: 44, paddingHorizontal: 9,
    backgroundColor: '#ac263b', borderRadius: 8 },
  action: { color: 'white', fontWeight: '600' }
})
