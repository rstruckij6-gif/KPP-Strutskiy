import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function Header({ total, done }) {
  return (
    <View>
      <Text style={styles.title} accessibilityRole="header">CinemaHub Mobile</Text>
      <Text style={styles.stats}>Усього фільмів: {total} · Переглянуто: {done}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  title: { color: '#38d9cf', fontSize: 28, fontWeight: '800', textAlign: 'center' },
  stats: { marginTop: 4, fontSize: 16, color: '#c6d9ed', textAlign: 'center' }
})
