import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function AdminFooter() {
  return (
    <View style={styles.footerBox}>
      <Text style={styles.footerItem}>PNV Admin TechStore</Text>
      <Text style={styles.footerDivider}>|</Text>
      <Text style={styles.footerItem}>© 2025</Text>
      <Text style={styles.footerDivider}>|</Text>
      <Text style={styles.footerItem}>Contact: +334224703 👨‍💻</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  footerBox: {
    marginTop: 130,
    paddingVertical: 15,
    backgroundColor: "#1c8f8fff",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  footerItem: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
  },
  footerDivider: {
    fontSize: 16,
    color: "#fff",
    marginHorizontal: 4,
  }
});



