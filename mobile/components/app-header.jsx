import { StyleSheet, Text, View } from 'react-native';
export function AppHeader({ title, subtitle }) { return <View style={styles.header}><View><Text style={styles.title}>{title}</Text>{subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}</View></View>; }
const styles = StyleSheet.create({ header:{padding:16,backgroundColor:'#F0F4F8',borderBottomWidth:1,borderBottomColor:'#DCE4EC'},title:{fontSize:21,fontWeight:'bold',color:'#1E3A5F'},subtitle:{fontSize:12,color:'#4A5568',marginTop:3} });
