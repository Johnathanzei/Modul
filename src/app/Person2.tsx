import {
  StyleSheet,
  Text,
  View,
  Button,
} from "react-native";

type Employee = {
  id: number;
  name: string;
  dept: string;
};

type Props = {
  employee: Employee[];
  onSelectEmployee: (name: string) => void;
};

export default function Person2({
  employee,
  onSelectEmployee,
}: Props) {

  return (
    <View>

      <Text style={styles.title}>
        Component ลูก (Person2)
      </Text>

      {employee.length > 0 ? (
        employee.map((emp) => (
          <View
            key={emp.id}
            style={styles.card}
          >
            <Text>ชื่อ : {emp.name}</Text>

            <Text>แผนก : {emp.dept}</Text>

            <Button
              title="เลือกพนักงาน"
              onPress={() =>
                onSelectEmployee(emp.name)
              }
            />

          </View>
        ))
      ) : (
        <Text style={styles.notFound}>
          ไม่พบข้อมูล
        </Text>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 320,
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 20,
    padding: 10,
    marginBottom: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  notFound: {
    fontSize: 20,
    color: "red",
    fontWeight: "bold",
  },
});