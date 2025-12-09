import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import Header from './components/Header'
import appInfo from './data/appInfo'

export default function App() {
  return (
    <ScrollView>
      <Header
        title={appInfo.title}
        subtitle={appInfo.subtitle}
        schoolName={appInfo.schoolName}
        version={appInfo.version}
      />
    </ScrollView>
  )
}