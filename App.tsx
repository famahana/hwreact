import { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontAwesome as Icon } from "@expo/vector-icons";

type Role = "admin" | "user";
type Book = { id: number; title: string; author: string };
type User = { username: string; password: string; role: Role };
type Session = { username: string; role: Role };

const ADMIN: User = { username: "admin", password: "123", role: "admin" };

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Home">
        <Drawer.Screen name="Home" component={HomeScreen} />
        <Drawer.Screen name="About" component={AboutScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

const HomeScreen = () => {
  const [currentUser, setCurrentUser] = useState<Session | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [newBook, setNewBook] = useState({ title: "", author: "" });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newUser, setNewUser] = useState({ username: "", password: "" });

  const isAdmin = currentUser?.role === "admin";

  useEffect(() => {
    const loadData = async () => {
      const storedBooks = await AsyncStorage.getItem("books");
      if (storedBooks) {
        const parsed: Partial<Book>[] = JSON.parse(storedBooks);
        setBooks(
          parsed.map((b, i) => ({
            id: b.id ?? Date.now() + i,
            title: b.title ?? "",
            author: b.author ?? "",
          }))
        );
      }
      const storedUsers = await AsyncStorage.getItem("users");
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      }
      const storedSession = await AsyncStorage.getItem("currentUser");
      if (storedSession) {
        setCurrentUser(JSON.parse(storedSession));
      }
    };
    loadData();
  }, []);

  const saveBooks = async (list: Book[]) => {
    setBooks(list);
    await AsyncStorage.setItem("books", JSON.stringify(list));
  };

  const handleLogin = async () => {
    const found = [ADMIN, ...users].find(
      (u) => u.username === username && u.password === password
    );
    if (!found) {
      Alert.alert("Invalid credentials");
      return;
    }
    const session: Session = { username: found.username, role: found.role };
    setCurrentUser(session);
    setUsername("");
    setPassword("");
    await AsyncStorage.setItem("currentUser", JSON.stringify(session));
  };

  const handleLogout = async () => {
    setCurrentUser(null);
    resetBookForm();
    await AsyncStorage.removeItem("currentUser");
  };

  const resetBookForm = () => {
    setEditingId(null);
    setNewBook({ title: "", author: "" });
  };

  const handleSaveBook = async () => {
    if (!newBook.title || !newBook.author) return;
    if (editingId === null) {
      await saveBooks([...books, { id: Date.now(), ...newBook }]);
    } else {
      await saveBooks(
        books.map((b) => (b.id === editingId ? { ...b, ...newBook } : b))
      );
    }
    resetBookForm();
  };

  const handleEditBook = (book: Book) => {
    setEditingId(book.id);
    setNewBook({ title: book.title, author: book.author });
  };

  const handleDeleteBook = async (id: number) => {
    await saveBooks(books.filter((b) => b.id !== id));
    if (editingId === id) resetBookForm();
  };

  const handleRegisterUser = async () => {
    const name = newUser.username.trim();
    if (!name || !newUser.password) {
      Alert.alert("Fill in username and password");
      return;
    }
    if (name === ADMIN.username || users.some((u) => u.username === name)) {
      Alert.alert("User already exists");
      return;
    }
    const updated: User[] = [
      ...users,
      { username: name, password: newUser.password, role: "user" },
    ];
    setUsers(updated);
    await AsyncStorage.setItem("users", JSON.stringify(updated));
    setNewUser({ username: "", password: "" });
  };

  if (!currentUser) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: "center", padding: 20 }}>
        <Text>Login</Text>
        <TextInput
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          style={{ borderBottomWidth: 1, marginBottom: 10 }}
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={{ borderBottomWidth: 1, marginBottom: 20 }}
        />
        <Button title="Login" onPress={handleLogin} />
      </SafeAreaView>
    );
  }

  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Books"
        options={{
          tabBarIcon: () => <Icon name="book" size={20} />,
        }}
      >
        {() => (
          <SafeAreaView style={{ flex: 1, padding: 20 }}>
            <Text>Book List</Text>
            <FlatList
              ListEmptyComponent={<Text>List is empty</Text>}
              data={books}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <Text style={{ flex: 1 }}>
                    {item.title} by {item.author}
                  </Text>
                  {isAdmin && (
                    <View style={{ flexDirection: "row", gap: 6 }}>
                      <Button title="Edit" onPress={() => handleEditBook(item)} />
                      <Button
                        title="Delete"
                        onPress={() => handleDeleteBook(item.id)}
                      />
                    </View>
                  )}
                </View>
              )}
            />
            {isAdmin && (
              <>
                <TextInput
                  placeholder="Book Title"
                  value={newBook.title}
                  onChangeText={(text) => setNewBook({ ...newBook, title: text })}
                  style={{ borderBottomWidth: 1, marginBottom: 10 }}
                />
                <TextInput
                  placeholder="Author"
                  value={newBook.author}
                  onChangeText={(text) => setNewBook({ ...newBook, author: text })}
                  style={{ borderBottomWidth: 1, marginBottom: 20 }}
                />
                <Button
                  title={editingId === null ? "Add Book" : "Save Changes"}
                  onPress={handleSaveBook}
                />
                {editingId !== null && (
                  <Button title="Cancel" onPress={resetBookForm} />
                )}
              </>
            )}
            <Button title="Logout" onPress={handleLogout} />
          </SafeAreaView>
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Settings"
        options={{
          tabBarIcon: () => <Icon name="cogs" size={20} />,
        }}
      >
        {() => (
          <SafeAreaView style={{ flex: 1, padding: 20 }}>
            <Text>Settings</Text>
            <Text style={{ marginBottom: 20 }}>
              Logged in as {currentUser.username} ({currentUser.role})
            </Text>
            {isAdmin ? (
              <>
                <Text>Register new user</Text>
                <TextInput
                  placeholder="Username"
                  value={newUser.username}
                  onChangeText={(text) =>
                    setNewUser({ ...newUser, username: text })
                  }
                  autoCapitalize="none"
                  style={{ borderBottomWidth: 1, marginBottom: 10 }}
                />
                <TextInput
                  placeholder="Password"
                  secureTextEntry
                  value={newUser.password}
                  onChangeText={(text) =>
                    setNewUser({ ...newUser, password: text })
                  }
                  style={{ borderBottomWidth: 1, marginBottom: 20 }}
                />
                <Button title="Register" onPress={handleRegisterUser} />
                <Text style={{ marginTop: 20 }}>Registered users:</Text>
                <FlatList
                  data={users}
                  keyExtractor={(item) => item.username}
                  ListEmptyComponent={<Text>No users yet</Text>}
                  renderItem={({ item }) => <Text>{item.username}</Text>}
                />
              </>
            ) : (
              <Text>You can only view books.</Text>
            )}
          </SafeAreaView>
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

const AboutScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text>About the app</Text>
      <Text>This is a book management app with login functionality.</Text>
    </SafeAreaView>
  );
};

export default App;
