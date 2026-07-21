import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
} from "react-native";
import Person2 from "./Person2";

export default function Staff2() {

  const [employee] = useState([
    { id: 1, name: "Somchai", dept: "IT" },
    { id: 2, name: "Madee", dept: "Finance" },
    { id: 3, name: "Pladaw", dept: "Store" },
  ]);

  const [search, setSearch] = useState("");
  const [selectedName, setSelectedName] = useState("");

  const receiveData = (name: string) => {
    setSelectedName(name);
  };

  const filterEmployee = employee.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Component แม่ (Staff2)
      </Text>

      <TextInput
        style={styles.input}
        placeholder="ค้นหาชื่อพนักงาน"
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.select}>
        ชื่อพนักงานที่เลือก : {selectedName}
      </Text>

      <Person2
        employee={filterEmployee}
        onSelectEmployee={receiveData}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
  },

  select: {
    fontSize: 18,
    marginBottom: 20,
    fontWeight: "bold",
  },
});