import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
export function AppHeader({ title, subtitle }) { return <View style={styles.header}><View><Text style={styles.title}>{title}</Text>{subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}</View><TouchableOpacity><Ionicons name="menu" size={25} color="#333" /></TouchableOpacity></View>; }
const styles = StyleSheet.create({ header:{padding:16,flexDirection:'row',justifyContent:'space-between',alignItems:'center',backgroundColor:'#e8f0e9',borderBottomWidth:1,borderBottomColor:'#ccc'},title:{fontSize:21,fontWeight:'bold',color:'#244b36'},subtitle:{fontSize:12,color:'#555',marginTop:3} });
