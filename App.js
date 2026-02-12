import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createNativeStackNavigator();
const Tab = createNativeBottomTabNavigator();

const Header = ({ title, navigation, canGoBack = true }) => (
  <SafeAreaView style={styles.headerSafe}>
    <View style={styles.header}>
      {canGoBack && navigation?.canGoBack() ? (
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.backBtn} />
      )}
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.backBtn} />
    </View>
  </SafeAreaView>
);

const ListItem = ({ title, subtitle, onPress, rightText }) => (
  <TouchableOpacity style={styles.listItem} onPress={onPress} disabled={!onPress}>
    <View style={styles.listItemLeft}>
      <Text style={styles.listItemTitle}>{title}</Text>
      {subtitle ? <Text style={styles.listItemSubtitle}>{subtitle}</Text> : null}
    </View>
    {rightText !== undefined ? (
      <Text style={styles.listItemRight}>{rightText}</Text>
    ) : (
      <Text style={styles.listItemRight}>›</Text>
    )}
  </TouchableOpacity>
);

const FAKE_PRODUCTS = Array.from({ length: 21 }, (_, i) => ({
  id: `prod-${i + 1}`,
  name: `Product ${i + 1}`,
  price: `${(29 + i * 15).toFixed(2)} ₺`,
  badge: i % 4 === 0 ? 'New' : i % 4 === 1 ? 'Sale' : null,
  description: `Detailed description for product ${i + 1}. Great quality, worth every penny.`,
  rating: (3.5 + (i % 3) * 0.5).toFixed(1),
  stock: i % 5 === 0 ? 'Out of Stock' : 'In Stock',
}));

const FAKE_ORDERS = Array.from({ length: 8 }, (_, i) => ({
  id: `ORD-10${i + 1}`,
  date: `${10 + i} Jan 2025`,
  status: ['Delivered', 'Shipped', 'Processing', 'Cancelled'][i % 4],
  total: `${(89 + i * 37).toFixed(2)} ₺`,
  items: [
    { name: 'Product A', qty: 1, price: `${(49 + i * 10).toFixed(2)} ₺` },
    { name: 'Product B', qty: 2, price: `${(29 + i * 5).toFixed(2)} ₺` },
  ],
}));

const ACCOUNT_MENU = [
  { id: 'orders', label: 'My Orders', subtitle: '8 orders', screen: 'TestOrderList' },
];

const TestShopRootPage = ({ navigation }) => (
  <View style={styles.screen}>
    <Header title="Shop" navigation={navigation} canGoBack={false} />
    <FlatList
      data={FAKE_PRODUCTS}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <ListItem
          title={item.name}
          subtitle={`${item.price}  ·  ★ ${item.rating}`}
          rightText={item.badge ?? '›'}
          onPress={() => navigation.navigate('TestProductDetail', { product: item })}
        />
      )}
      contentContainerStyle={styles.listContent}
    />
  </View>
);

const TestAccountRootPage = ({ navigation }) => (
  <View style={styles.screen}>
    <Header title="Account" navigation={navigation} canGoBack={false} />
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.accountAvatar}>
        <Text style={styles.accountAvatarText}>👤</Text>
        <Text style={styles.accountName}>Test User</Text>
        <Text style={styles.accountEmail}>test@example.com</Text>
      </View>
      {ACCOUNT_MENU.map(item => (
        <ListItem
          key={item.id}
          title={item.label}
          subtitle={item.subtitle}
          onPress={() => navigation.navigate(item.screen)}
        />
      ))}
    </ScrollView>
  </View>
);

const TestBottomTabNavigator = () => (
  <Tab.Navigator
    backBehavior="history"
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#e53935',
      tabBarInactiveTintColor: '#333',
    }}
    id="NativeBottomTabViewTest"
  >
    <Tab.Screen
      name="TestShopTab"
      component={TestShopRootPage}
      options={{
        tabBarLabel: 'Shop',
        tabBarIcon: { type: 'image', source: require('./assets/icons/list-music.png') },
      }}
    />
    <Tab.Screen
      name="TestAccountTab"
      component={TestAccountRootPage}
      options={{
        tabBarLabel: 'Account',
        tabBarIcon: { type: 'image', source: require('./assets/icons/user-round-plus.png') },
      }}
    />
  </Tab.Navigator>
);

const TestProductListPage = ({ navigation }) => (
  <View style={styles.screen}>
    <Header title="Products" navigation={navigation} />
    <FlatList
      data={FAKE_PRODUCTS}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <ListItem
          title={item.name}
          subtitle={`${item.price}  ·  ★ ${item.rating}`}
          onPress={() => navigation.navigate('TestProductDetail', { product: item })}
        />
      )}
      contentContainerStyle={styles.listContent}
    />
  </View>
);

const TestProductDetailPage = ({ route, navigation }) => {
  const { product } = route.params;
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock === 'Out of Stock';

  return (
    <View style={styles.screen}>
      <Header title={product.name} navigation={navigation} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.productImagePlaceholder}>
          <Text style={styles.productImageText}>📦</Text>
        </View>
        <View style={styles.detailCard}>
          <Text style={styles.detailTitle}>{product.name}</Text>
          <Text style={styles.detailPrice}>{product.price}</Text>
          <Text style={styles.detailMeta}>★ {product.rating}   ·   {product.stock}</Text>
        </View>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.detailDescription}>{product.description}</Text>
        <TouchableOpacity
          style={[styles.primaryBtn, added && styles.primaryBtnSuccess]}
          onPress={() => setAdded(true)}
          disabled={outOfStock}
        >
          <Text style={styles.primaryBtnText}>
            {outOfStock ? 'Out of Stock' : added ? '✓ Added to Cart' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const TestOrderListPage = ({ navigation }) => (
  <View style={styles.screen}>
    <Header title="My Orders" navigation={navigation} />
    <FlatList
      data={FAKE_ORDERS}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <ListItem
          title={item.id}
          subtitle={`${item.date}  ·  ${item.total}`}
          rightText={item.status}
          onPress={() => navigation.navigate('TestOrderDetail', { order: item })}
        />
      )}
      contentContainerStyle={styles.listContent}
    />
  </View>
);

const TestOrderDetailPage = ({ route, navigation }) => {
  const { order } = route.params;
  const statusColor = { Delivered: '#388e3c', Shipped: '#1976d2', Processing: '#f57c00', Cancelled: '#e53935' }[order.status] ?? '#555';

  return (
    <View style={styles.screen}>
      <Header title={`Order ${order.id}`} navigation={navigation} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.detailCard}>
          <Text style={styles.detailTitle}>{order.id}</Text>
          <Text style={styles.detailMeta}>Date: {order.date}</Text>
          <Text style={[styles.orderStatus, { color: statusColor }]}>{order.status}</Text>
          <Text style={styles.detailPrice}>Total: {order.total}</Text>
        </View>
        <Text style={styles.sectionTitle}>Items</Text>
        {order.items.map((item, i) => (
          <ListItem key={i} title={item.name} subtitle={`Qty: ${item.qty}`} rightText={item.price} onPress={null} />
        ))}
        {order.status === 'Delivered' && (
          <TouchableOpacity style={styles.secondaryBtn}>
            <Text style={styles.secondaryBtnText}>Return / Refund</Text>
          </TouchableOpacity>
        )}
        {order.status === 'Processing' && (
          <TouchableOpacity style={styles.dangerBtn}>
            <Text style={styles.dangerBtnText}>Cancel Order</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
};

const TestAppScreens = {
  TestHomePage: { component: TestBottomTabNavigator },
  TestProductList: { component: TestProductListPage },
  TestProductDetail: { component: TestProductDetailPage },
  TestOrderList: { component: TestOrderListPage },
  TestOrderDetail: { component: TestOrderDetailPage },
};

const TestAppNavigator = () => {
  const screens = Object.keys(TestAppScreens);
  return (
    <Stack.Navigator initialRouteName="TestHomePage" screenOptions={{ headerShown: false }}>
      {screens.map(screen => (
        <Stack.Screen
          key={screen}
          name={screen}
          component={TestAppScreens[screen].component}
        />
      ))}
    </Stack.Navigator>
  );
};

function TestRouter() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'none' }}>
        <Stack.Screen name="TestApp" component={TestAppNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default TestRouter;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f5f5f5' },
  scrollContent: { paddingBottom: 40 },
  listContent: { paddingBottom: 40 },

  headerSafe: { backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: { fontSize: 17, fontWeight: '600', color: '#111' },
  backBtn: { width: 70 },
  backText: { fontSize: 16, color: '#1976d2' },

  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#999',
    marginTop: 20,
    marginBottom: 4,
    paddingHorizontal: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  listItemLeft: { flex: 1 },
  listItemTitle: { fontSize: 15, color: '#111', fontWeight: '500' },
  listItemSubtitle: { fontSize: 13, color: '#888', marginTop: 2 },
  listItemRight: { fontSize: 14, color: '#aaa', marginLeft: 8 },

  primaryBtn: {
    backgroundColor: '#e53935',
    marginHorizontal: 16,
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryBtnSuccess: { backgroundColor: '#388e3c' },
  primaryBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: '#1976d2',
    marginHorizontal: 16,
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryBtnText: { color: '#1976d2', fontSize: 15, fontWeight: '600' },
  dangerBtn: {
    borderWidth: 1,
    borderColor: '#e53935',
    marginHorizontal: 16,
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  dangerBtnText: { color: '#e53935', fontSize: 15, fontWeight: '600' },

  productImagePlaceholder: {
    height: 180,
    backgroundColor: '#e8eaf6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImageText: { fontSize: 64 },
  detailCard: { backgroundColor: '#fff', padding: 16, marginBottom: 4 },
  detailTitle: { fontSize: 20, fontWeight: '700', color: '#111', marginBottom: 6 },
  detailPrice: { fontSize: 18, fontWeight: '700', color: '#e53935', marginBottom: 4 },
  detailMeta: { fontSize: 13, color: '#888' },
  detailDescription: { fontSize: 14, color: '#444', lineHeight: 22, paddingHorizontal: 16, paddingTop: 8 },

  accountAvatar: { alignItems: 'center', backgroundColor: '#fff', paddingVertical: 24, marginBottom: 12 },
  accountAvatarText: { fontSize: 56, marginBottom: 8 },
  accountName: { fontSize: 18, fontWeight: '700', color: '#111' },
  accountEmail: { fontSize: 14, color: '#888', marginTop: 2 },

  orderStatus: { fontSize: 15, fontWeight: '700', marginVertical: 4 },
});
