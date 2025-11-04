import { StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';

const AllItems = ({ datas }) => {
  console.log('AllItems rendered:', datas.length)
  console.log(datas);
  return (
    <View style={styles.container}>
      <View style={styles.headingContainer}>
        <Text style={styles.heading}>Items</Text>
        <Text style={styles.heading}>Quantity</Text>
      </View>

      <FlatList
        data={datas}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              styles.itemContainer,
              item.stock < 20
                ? { backgroundColor: 'red' }
                : { backgroundColor: 'green' },
            ]}
          >
            <Text style={styles.heading}>{item.name}</Text>
            <Text style={styles.heading}>{item.stock}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default AllItems;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f0f0f0'
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  heading: {
    fontSize: 20,
    color: 'black',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderRadius: 15,
    marginTop: 5,
    padding: 10,
  },
});
