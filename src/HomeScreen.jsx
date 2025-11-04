import { useState } from 'react';
import {
  Text,
  StyleSheet,
  View,
  Pressable,
} from 'react-native';
import AllItems from './AllItem';
import LowStock from './LowStock';
import Create from './Create';

const dataArr = [
  { id: 1, name: "Rice", stock: 25, unit: "kg" },
  { id: 2, name: "Sugar", stock: 15, unit: "kg" },
  { id: 3, name: "Milk", stock: 40, unit: "liters" },
  { id: 4, name: "Eggs", stock: 120, unit: "pieces" },
  { id: 5, name: "Bread", stock: 30, unit: "loaves" },
  { id: 6, name: "Salt", stock: 10, unit: "kg" },
  { id: 7, name: "Butter", stock: 8, unit: "packs" },
  { id: 8, name: "Apples", stock: 50, unit: "kg" },
  { id: 9, name: "Potatoes", stock: 60, unit: "kg" },
  { id: 10, name: "Tomatoes", stock: 45, unit: "kg" }
];

function HomeScreen() {
  const [view, setView] = useState(0);
  const [datas, setDatas] = useState(dataArr)

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DashBoard</Text>

      <View style={styles.buttonContainer}>
        {/* //All Item button */}
        <Pressable
          style={[styles.btn, view == 0 && { backgroundColor: 'green' }]}
          onPress={() => setView(0)}
        >
          <Text style={[styles.btnText, view == 0 && { color: 'white' }]}>
            All Items
          </Text>
        </Pressable>
        {/* //Low Stock button */}
        <Pressable
          style={[styles.btn, view == 1 && { backgroundColor: 'green' }]}
          onPress={() => setView(1)}
        >
          <Text style={[styles.btnText, view == 1 && { color: 'white' }]}>
            Low Stock
          </Text>
        </Pressable>
        {/* //Create button */}
        <Pressable
          style={[styles.btn, view == 2 && { backgroundColor: 'green' }]}
          onPress={() => setView(2)}
        >
          <Text style={[styles.btnText, view == 2 && { color: 'white' }]}>
            Create
          </Text>
        </Pressable>
      </View>

      <View style={{ flex: 1, marginTop: 10 }}>
        {view == 0 && <AllItems datas={datas}/>}
        {view == 1 && <LowStock  datas={datas.filter((item)=>(item.stock<20))}/>}
        {view == 2 && <Create datas={datas} setDatas={setDatas}/>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex:1,
    height:'100%',
    // width:'100%',
    backgroundColor: '#f0f0f0',
    paddingTop:'8%',
    paddingHorizontal:'4%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 30,
    // backgroundColor: 'red',
    marginTop: 10,
  },
  btn: {
    borderWidth: 3,
    borderRadius: 20,
    borderColor: 'green',
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: 'white',
  },
  btnText: {
    fontSize: 16,
    color: 'green',
  },
});

export default HomeScreen;
