import { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);
  const [signal, setSignal] = useState(false);
  const [array, setArray] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState("");

  type Item = {
    name: string;
    createdAt: string;
  };

  const [inputList, setInputList] = useState<Item[]>([]);

  function getFormattedDate() {
    const now = new Date();

    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  }

  function appendInput() {
    if (!inputValue.trim()) return;

    const newItem: Item = {
      name: inputValue,
      createdAt: getFormattedDate(),
    };

    setInputList([...inputList, newItem]);
    setInputValue("");
  }

  function changeSignal() {
    setSignal(!signal);
  }

  function append() {
    setArray([...array, count]);
    setCount(count + 1);
  }

  function increase() {
    console.log("Clicado!: " + count);
    setCount(count + 1);
  }

  useEffect(() => {
    //append();
    //console.log("Ola mundo");
    //console.log("Efeito executado com count:", count);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "skyblue",
      }}
    >
      <TextInput
        value={inputValue}
        onChangeText={setInputValue}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
          borderRadius: 5,
        }}
      />
      <View style={{ width: "25%", marginBottom: 10 }}>
        {inputList.map((item, index) => (
          <View
            key={index}
            style={{
              borderWidth: 1,
              padding: 10,
              marginBottom: 5,
              borderRadius: 5,
              backgroundColor: "white",
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>
              {item.name}
            </Text>
            <Text style={{ fontSize: 12 }}>
              {item.createdAt}
            </Text>
          </View>
        ))}
      </View>
      <TouchableOpacity
        onPress={appendInput}
        style={{ padding: 20, backgroundColor: "black", borderRadius: 10 }}
      >
        <Text style={{ color: "white" }}>Clique em mim</Text>
      </TouchableOpacity>
    </View>
  );
}
