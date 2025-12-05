// myDatabase.ts
import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

let db: SQLiteDatabase | null = null;

const getDb = async (): Promise<SQLiteDatabase> => {
  if (db) return db;
  db = await SQLite.openDatabase({ name: 'myDatabase.db', location: 'default' });
  return db;
};

//------------------Types------------------
export type Category = { id: number; name: string };
export type Product = { id: number; name: string; price: number; img: string; categoryId: number };
export type User = { id: number; username: string; password: string; role: string; avatar?: string };

export type OrderItem = {
  id?: number;
  orderId?: number;
  productId: number;
  quantity: number;
  price: number;
};

export type Order = {
  id?: number;
  userId: number;
  totalPrice: number;
  createdAt: string;
  status: string;
  items: OrderItem[];
};

//------------------Initial Data------------------
const initialCategories: Category[] = [
  { id: 1, name: "Áo" }, { id: 2, name: "Giày" }, { id: 3, name: "Balo" },
  { id: 4, name: "Mũ" }, { id: 5, name: "Túi" },
];

const initialProducts: Product[] = [
  { id: 1, name: "Áo sơ mi", price: 250000, img: "Áo sơ mi.jpg", categoryId: 1 },
  { id: 2, name: "Giày sneaker", price: 1100000, img: "Giày sneaker.jpg", categoryId: 2 },
  { id: 3, name: "Balo thời trang", price: 490000, img: "Balo thời trang.jpg", categoryId: 3 },
  { id: 4, name: "Mũ lưỡi trai", price: 120000, img: "Mũ lưỡi trai.jpg", categoryId: 4 },
  { id: 5, name: "Túi xách nữ", price: 980000, img: "Túi xách nữ.jpg", categoryId: 5 },
];

//------------------Helpers------------------
export const addStatusColumnIfNotExists = async () => {
  try {
    const db = await getDb();
    await db.executeSql(`ALTER TABLE orders ADD COLUMN status TEXT DEFAULT 'Chưa xử lý'`);
    console.log("✅ Column status added");
  } catch (err) {
    if (String(err).includes("duplicate column name")) {
      console.log("ℹ️ Column status already exists");
    }
  }
};

export const addAvatarColumnIfNotExists = async () => {
  try {
    const db = await getDb();
    await db.executeSql(`ALTER TABLE users ADD COLUMN avatar TEXT`);
    console.log("✅ Column avatar added");
  } catch (err) {
    if (String(err).includes("duplicate column name")) {
      console.log("ℹ️ Column avatar already exists");
    }
  }
};

//------------------Init Database------------------
export const initDatabase = async (onSuccess?: () => void): Promise<void> => {
  try {
    const database = await getDb();

    database.transaction(
      (tx) => {
        // Categories
        tx.executeSql("CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY, name TEXT)");
        initialCategories.forEach(cat => {
          tx.executeSql("INSERT OR IGNORE INTO categories (id, name) VALUES (?, ?)", [cat.id, cat.name]);
        });

        // Products
        tx.executeSql(`
          CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            price REAL,
            img TEXT,
            categoryId INTEGER,
            FOREIGN KEY (categoryId) REFERENCES categories(id)
        )`);
        initialProducts.forEach(p => {
          tx.executeSql("INSERT OR IGNORE INTO products (id, name, price, img, categoryId) VALUES (?, ?, ?, ?, ?)",
            [p.id, p.name, p.price, p.img, p.categoryId]);
        });

        // Users
        tx.executeSql(`
          CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT,
            role TEXT,
            avatar TEXT
        )`);
        tx.executeSql(
          `INSERT INTO users (username, password, role)
           SELECT 'admin', '123456', 'admin'
           WHERE NOT EXISTS (SELECT 1 FROM users WHERE username='admin')`
        );

        // Orders
        tx.executeSql(`
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  totalPrice REAL,
  createdAt TEXT,
  status TEXT DEFAULT 'Chưa xử lý'
        )`);

        // Order items
        tx.executeSql(`
CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    orderId INTEGER,
    productId INTEGER,
    name TEXT,
    image TEXT,
    quantity INTEGER,
    price REAL,
    FOREIGN KEY (orderId) REFERENCES orders(id),
    FOREIGN KEY (productId) REFERENCES products(id)
)
`);

      },
      (err) => console.error("❌ Transaction error:", err),
      async () => {
        console.log("✅ Database initialized");
        await addStatusColumnIfNotExists();
        await addAvatarColumnIfNotExists();
        if (onSuccess) onSuccess();
      }
    );
  } catch (error) {
    console.error("❌ initDatabase outer error:", error);
  }
};

//------------------Categories CRUD------------------
export const fetchCategories = async (): Promise<Category[]> => {
  try {
    const db = await getDb();
    const results = await db.executeSql("SELECT * FROM categories");
    const list: Category[] = [];
    const rows = results[0].rows;

    for (let i = 0; i < rows.length; i++) list.push(rows.item(i));

    return list;
  } catch {
    return [];
  }
};

export const addCategory = async (user: User, category: Omit<Category, "id">) => {
  if (user.role !== "admin") return false;
  try {
    const db = await getDb();
    await db.executeSql("INSERT INTO categories (name) VALUES (?)", [category.name]);
    return true;
  } catch {
    return false;
  }
};

export const updateCategory = async (user: User, category: Category) => {
  if (user.role !== "admin") return false;
  try {
    const db = await getDb();
    await db.executeSql("UPDATE categories SET name = ? WHERE id = ?", [category.name, category.id]);
    return true;
  } catch {
    return false;
  }
};

export const deleteCategory = async (user: User, id: number) => {
  if (user.role !== "admin") return false;
  try {
    const db = await getDb();
    await db.executeSql("DELETE FROM categories WHERE id = ?", [id]);
    return true;
  } catch {
    return false;
  }
};

//------------------Products CRUD------------------
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const db = await getDb();
    const results = await db.executeSql("SELECT * FROM products");
    const items: Product[] = [];
    const rows = results[0].rows;

    for (let i = 0; i < rows.length; i++) items.push(rows.item(i));
    return items;
  } catch {
    return [];
  }
};

export const addProduct = async (user: User, product: Omit<Product, "id">) => {
  if (user.role !== "admin") return false;
  try {
    const db = await getDb();
    await db.executeSql(
      "INSERT INTO products (name, price, img, categoryId) VALUES (?, ?, ?, ?)",
      [product.name, product.price, product.img, product.categoryId]
    );
    return true;
  } catch {
    return false;
  }
};

export const updateProduct = async (user: User, product: Product) => {
  if (user.role !== "admin") return false;
  try {
    const db = await getDb();
    await db.executeSql(
      "UPDATE products SET name = ?, price = ?, categoryId = ?, img = ? WHERE id = ?",
      [product.name, product.price, product.categoryId, product.img, product.id]
    );
    return true;
  } catch {
    return false;
  }
};

export const deleteProduct = async (user: User, id: number) => {
  if (user.role !== "admin") return false;
  try {
    const db = await getDb();
    await db.executeSql("DELETE FROM products WHERE id = ?", [id]);
    return true;
  } catch {
    return false;
  }
};

export const fetchProductsByCategory = async (categoryId: number) => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql("SELECT * FROM products WHERE categoryId = ?", [categoryId]);

    const list: Product[] = [];
    const rows = results.rows;
    for (let i = 0; i < rows.length; i++) list.push(rows.item(i));
    return list;
  } catch {
    return [];
  }
};

//------------------Users------------------
export const addUser = async (username: string, password: string, role: string) => {
  try {
    const db = await getDb();
    await db.executeSql("INSERT INTO users (username, password, role) VALUES (?, ?, ?)", [
      username,
      password,
      role,
    ]);
    return true;
  } catch {
    return false;
  }
};

export const restoreAdmin = async () => {
  try {
    const db = await getDb();
    const [res] = await db.executeSql("SELECT * FROM users WHERE username = ?", ["admin"]);
    if (res.rows.length === 0) {
      await db.executeSql(
        "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
        ["admin", "123456", "admin"]
      );
    } else {
      await db.executeSql(
        "UPDATE users SET password = ?, role = ? WHERE username = ?",
        ["123456", "admin", "admin"]
      );
    }
  } catch (error) {
    console.error("restore admin error", error);
  }
};

export const updateUser = async (user: User) => {
  try {
    const db = await getDb();
    await db.executeSql("UPDATE users SET username = ?, password = ?, role = ? WHERE id = ?", [
      user.username,
      user.password,
      user.role,
      user.id,
    ]);
    return true;
  } catch {
    return false;
  }
};

export const deleteUser = async (id: number) => {
  try {
    const db = await getDb();
    await db.executeSql("DELETE FROM users WHERE id = ?", [id]);
  } catch { }
};

export const fetchUsers = async () => {
  try {
    const db = await getDb();
    const [res] = await db.executeSql("SELECT * FROM users");

    const users: User[] = [];
    const rows = res.rows;
    for (let i = 0; i < rows.length; i++) users.push(rows.item(i));
    return users;
  } catch {
    return [];
  }
};

export const getUserByCredentials = async (username: string, password: string) => {
  try {
    const db = await getDb();
    const [res] = await db.executeSql(
      "SELECT * FROM users WHERE username = ? AND password = ?",
      [username, password]
    );

    return res.rows.length > 0 ? res.rows.item(0) : null;
  } catch {
    return null;
  }
};

export const getUserById = async (id: number): Promise<User | null> => {
  try {
    const db = await getDb();
    const [res] = await db.executeSql("SELECT * FROM users WHERE id = ?", [id]);

    return res.rows.length > 0 ? res.rows.item(0) : null;
  } catch {
    return null;
  }
};

//------------------Orders------------------
// export const getOrdersByUserId = async (userId: number): Promise<Order[]> => {
//   try {
//     const db = await getDb();
//     console.log('DB executeSql userId:', userId);

//     const [orderResults] = await db.executeSql(
//       'SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC',
//       [userId]
//     );

//     console.log('Số orders tìm được:', orderResults.rows.length);

//     const orders: Order[] = [];
//     const rows = orderResults.rows;

//     for (let i = 0; i < rows.length; i++) {
//       const order = rows.item(i);
//       console.log('Order detail:', order); // ⚡ Xem từng order

//       const [itemResults] = await db.executeSql(
//         'SELECT * FROM order_items WHERE orderId = ?',
//         [order.id]
//       );

//       const items: OrderItem[] = [];
//       const itemRows = itemResults.rows;
//       for (let j = 0; j < itemRows.length; j++) {
//         items.push(itemRows.item(j));
//       }

//       console.log('Items của order', order.id, ':', items); // ⚡ Xem items

//       orders.push({
//         id: order.id,
//         userId: order.userId,
//         totalPrice: order.totalPrice,
//         createdAt: order.createdAt,
//         status: order.status,
//         items: items
//       });
//     }

//     console.log('Final orders array:', orders); // ⚡ Xem mảng orders cuối cùng
//     return orders;
//   } catch (error) {
//     console.error('❌ Error fetching orders by userId:', error);
//     return [];
//   }
// };

// // export const createOrder = async (
// //   userId: number,
// //   totalPrice: any,
// //   items: { productId: number; quantity: number; price: number }[]
// // ) => {
// //   try {
// //     const db = await getDb();

// //     // ÉP KIỂU totalPrice thành number — FIX LỖI !!!
// //     const cleanTotalPrice =
// //       typeof totalPrice === "object"
// //         ? Number(totalPrice.amount ?? 0)
// //         : Number(totalPrice);

// //     const createdAt = new Date().toISOString();
// //     const status = "Chưa xử lý";

// //     const [res] = await db.executeSql(
// //       `INSERT INTO orders (userId, totalPrice, createdAt, status)
// //        VALUES (?, ?, ?, ?)`,
// //       [userId, cleanTotalPrice, createdAt, status]
// //     );

// //     const orderId = res.insertId;

// //     // Lưu từng item
// //     for (const item of items) {
// //       await db.executeSql(
// //         `INSERT INTO order_items (orderId, productId, quantity, price)
// //          VALUES (?, ?, ?, ?)`,
// //         [orderId, item.productId, item.quantity, item.price]
// //       );
// //     }

// //     console.log("✅ Order created:", orderId);
// //     return orderId;

// //   } catch (error) {
// //     console.error("❌ Lỗi tạo đơn hàng:", error);
// //     return null;
// //   }
// // };

// export const createOrder = async (
//   userId: number,
//   totalPrice: any,
//   items: { productId: number; quantity: number; price: number; name: string; image: string }[]
// ) => {
//   try {
//     const db = await getDb();
//     const cleanTotalPrice =
//       typeof totalPrice === "object"
//         ? Number(totalPrice.amount ?? 0)
//         : Number(totalPrice);

//     const createdAt = new Date().toISOString();
//     const status = "Chưa xử lý";

//     const [res] = await db.executeSql(
//       `INSERT INTO orders (userId, totalPrice, createdAt, status)
//        VALUES (?, ?, ?, ?)`,
//       [userId, cleanTotalPrice, createdAt, status]
//     );

//     const orderId = res.insertId;

//     // Lưu từng item đầy đủ thông tin
//     for (const item of items) {
//       await db.executeSql(
//         `INSERT INTO order_items (orderId, productId, name, image, quantity, price)
//    VALUES (?, ?, ?, ?, ?, ?)`,
//         [orderId, item.productId, item.name, item.image, item.quantity, item.price]
//       );

//     }

//     console.log("✅ Order created:", orderId);
//     return orderId;
//   } catch (error) {
//     console.error("❌ Lỗi tạo đơn hàng:", error);
//     return null;
//   }
// };


export const getOrdersByUserId = async (userId: number): Promise<Order[]> => {
  try {
    const db = await getDb();
    console.log('DB executeSql userId:', userId);

    const [orderResults] = await db.executeSql(
      'SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC',
      [userId]
    );

    console.log('Số orders tìm được:', orderResults.rows.length);

    const orders: Order[] = [];
    const rows = orderResults.rows;

    for (let i = 0; i < rows.length; i++) {
      const order = rows.item(i);
      console.log('Order detail:', order); // ⚡ Xem từng order

      const [itemResults] = await db.executeSql(
        'SELECT * FROM order_items WHERE orderId = ?',
        [order.id]
      );

      const items: OrderItem[] = [];
      const itemRows = itemResults.rows;
      for (let j = 0; j < itemRows.length; j++) {
        items.push(itemRows.item(j));
      }

      console.log('Items của order', order.id, ':', items); // ⚡ Xem items

      orders.push({
        id: order.id,
        userId: order.userId,
        totalPrice: order.totalPrice,
        createdAt: order.createdAt,
        status: order.status,
        items: items
      });
    }

    console.log('Final orders array:', orders); // ⚡ Xem mảng orders cuối cùng
    return orders;
  } catch (error) {
    console.error('❌ Error fetching orders by userId:', error);
    return [];
  }
};

// export const createOrder = async (
//   userId: number,
//   totalPrice: any,
//   items: { productId: number; quantity: number; price: number }[]
// ) => {
//   try {
//     const db = await getDb();

//     // ÉP KIỂU totalPrice thành number — FIX LỖI !!!
//     const cleanTotalPrice =
//       typeof totalPrice === "object"
//         ? Number(totalPrice.amount ?? 0)
//         : Number(totalPrice);

//     const createdAt = new Date().toISOString();
//     const status = "Chưa xử lý";

//     const [res] = await db.executeSql(
//       `INSERT INTO orders (userId, totalPrice, createdAt, status)
//        VALUES (?, ?, ?, ?)`,
//       [userId, cleanTotalPrice, createdAt, status]
//     );

//     const orderId = res.insertId;

//     // Lưu từng item
//     for (const item of items) {
//       await db.executeSql(
//         `INSERT INTO order_items (orderId, productId, quantity, price)
//          VALUES (?, ?, ?, ?)`,
//         [orderId, item.productId, item.quantity, item.price]
//       );
//     }

//     console.log("✅ Order created:", orderId);
//     return orderId;

//   } catch (error) {
//     console.error("❌ Lỗi tạo đơn hàng:", error);
//     return null;
//   }
// };

export const createOrder = async (
  userId: number,
  totalPrice: any,
  items: { productId: number; quantity: number; price: number; name: string; image: string }[]
) => {
  try {
    const db = await getDb();
    const cleanTotalPrice =
      typeof totalPrice === "object"
        ? Number(totalPrice.amount ?? 0)
        : Number(totalPrice);

    const createdAt = new Date().toISOString();
    const status = "Chưa xử lý";

    const [res] = await db.executeSql(
      `INSERT INTO orders (userId, totalPrice, createdAt, status)
       VALUES (?, ?, ?, ?)`,
      [userId, cleanTotalPrice, createdAt, status]
    );

    const orderId = res.insertId;

    // Lưu từng item đầy đủ thông tin
    for (const item of items) {
      await db.executeSql(
        `INSERT INTO order_items (orderId, productId, name, image, quantity, price)
   VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, item.productId, item.name, item.image, item.quantity, item.price]
      );

    }

    console.log("✅ Order created:", orderId);
    return orderId;
  } catch (error) {
    console.error("❌ Lỗi tạo đơn hàng:", error);
    return null;
  }
};


export const fetchAllOrders = async (): Promise<Order[]> => {
  const db = await getDb();
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM orders ORDER BY createdAt DESC',
        [],
        (_, result) => {
          const orders: Order[] = [];
          for (let i = 0; i < result.rows.length; i++) {
            const row = result.rows.item(i);
            orders.push({
              id: row.id,
              userId: row.userId,
              items: JSON.parse(row.items || '[]'),
              totalPrice: row.totalPrice,
              status: row.status,
              createdAt: row.createdAt,
            });
          }
          resolve(orders);
        },
        (_, error) => {
          console.log('❌ fetchAllOrders error', error);
          reject(error);
          return false;
        }
      );
    });
  });
};

// Xóa đơn hàng
export const deleteOrder = async (orderId: number): Promise<boolean> => {
  const db = await getDb();
  return new Promise((resolve) => {
    db.transaction(tx => {
      tx.executeSql(
        'DELETE FROM orders WHERE id = ?',
        [orderId],
        () => resolve(true),
        (_, error) => { console.log('❌ deleteOrder error', error); resolve(false); return false; }
      );
    });
  });
};

// Cập nhật trạng thái đơn hàng
export const updateOrderStatus = async (orderId: number, status: string): Promise<boolean> => {
  const db = await getDb();
  return new Promise((resolve) => {
    db.transaction(tx => {
      tx.executeSql(
        'UPDATE orders SET status = ? WHERE id = ?',
        [status, orderId],
        () => resolve(true),
        (_, error) => { console.log('❌ updateOrderStatus error', error); resolve(false); return false; }
      );
    });
  });
};