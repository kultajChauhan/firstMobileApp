import { useState } from 'react';
import {
  StyleSheet,
  FlatList,
  Text,
  View,
  TextInput,
  Pressable,
} from 'react-native';

const Create = ({ datas, setDatas }) => {
  const [itemName, setItemName] = useState('');
  const [stockAmt, setStockAmt] = useState('');
  const [isEdit, setIsedit] = useState(false);
  const [editItemId, setEditItemId] = useState(null);

  function handleAddItem() {
    const newData = { id: Date.now(), name: itemName, stock: Number(stockAmt) };
    setDatas([...datas, newData]);
    setItemName('');
    setStockAmt('');
  }

  function handleEditBtn(item) {
    setStockAmt(item.stock.toString());
    setItemName(item.name);
    setIsedit(true);
    setEditItemId(item.id);
  }

  function handleDeleteBtn(id) {
    setDatas(datas.filter(item=>(item.id!=id)))
  }

  function handleUpdateItem() {
    setDatas(datas.map(item => item.id == editItemId?{...item,name:itemName,stock:stockAmt}:item));
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter an Item Name "
        placeholderTextColor="#0d2d97ff"
        style={styles.input}
        value={itemName}
        onChangeText={item => setItemName(item)}
      />
      <TextInput
        placeholder="Enter Stock "
        placeholderTextColor="#1111d2ff"
        style={styles.input}
        value={stockAmt}
        onChangeText={item => setStockAmt(item)}
      />

      <Pressable
        style={styles.addBtn}
        onPress={isEdit ? handleUpdateItem : handleAddItem}
      >
        <Text style={styles.btnText}>{isEdit ? 'Edit Item' : 'Add Item'}</Text>
      </Pressable>

      <View style={{flex:1}}>
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Items</Text>
          <Text style={styles.heading}>Quantity</Text>
        </View>

        <FlatList
          data={datas}
          keyExtractor={item =>item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemContainer,
                item.stock < 20
                  ? { backgroundColor: 'red' }
                  : { backgroundColor: 'green' },
              ]}
            >
              <Text style={styles.itemText}>{item.name}</Text>

              <View style={styles.btnEditDelete}>
                <Text style={styles.itemText}>{item.stock}</Text>

                <Pressable onPress={() => handleEditBtn(item)}>
                  <Text style={styles.itemText}>Edit</Text>
                </Pressable>

                <Pressable onPress={()=>handleDeleteBtn(item.id)}>
                  <Text style={styles.itemText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Create;

const styles = StyleSheet.create({
  container: {
    flex:1,
    padding: '4%',
    flexDirection: 'column',
    gap: 10,
    paddingBottom:30
  },
  input: {
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  addBtn: {
    backgroundColor: 'orange',
    borderWidth: 1,
    borderRadius: 15,
    padding: 10,
  },
  btnText: {
    textAlign: 'center',
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    borderWidth: 2,
    borderRadius: 15,
    marginTop: 5,
    padding: 10,
  },
  heading: {
    fontSize: 25,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderRadius: 15,
    marginTop: 5,
    padding: 10,
  },
  itemText: {
    fontSize: 20,
  },
  btnEditDelete: {
    flexDirection: 'row',
    gap: 15,
    fontSize: 20,
  },
});
