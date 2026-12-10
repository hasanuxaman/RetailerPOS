
const STORAGE_KEY = "retailerpos_products";

const initialProducts = [
  {
    id: 1,
    productCode: "PRD-001",
    barcode: "100001",
    productName: "Wireless Mouse",
    categoryID: 1,
    categoryName: "Electronics",
    brandID: 1,
    brandName: "Logitech",
    unitID: 1,
    unitName: "Pcs",
    purchasePrice: 650,
    salePrice: 850,
    mrp: 900,
    openingStock: 25,
    currentStock: 25,
    reorderLevel: 5,
    description: "Wireless Mouse",
    isActive: true
  },
  {
    id: 2,
    productCode: "PRD-002",
    barcode: "100002",
    productName: "Keyboard",
    categoryID: 1,
    categoryName: "Electronics",
    brandID: 2,
    brandName: "A4Tech",
    unitID: 1,
    unitName: "Pcs",
    purchasePrice: 900,
    salePrice: 1200,
    mrp: 1300,
    openingStock: 12,
    currentStock: 12,
    reorderLevel: 5,
    description: "Computer Keyboard",
    isActive: true
  },
  {
    id: 3,
    productCode: "PRD-003",
    barcode: "100003",
    productName: "Office Chair",
    categoryID: 2,
    categoryName: "Furniture",
    brandID: 3,
    brandName: "Local",
    unitID: 1,
    unitName: "Pcs",
    purchasePrice: 4200,
    salePrice: 5500,
    mrp: 6000,
    openingStock: 0,
    currentStock: 0,
    reorderLevel: 2,
    description: "Office Chair",
    isActive: false
  }
];

const getStoredProducts = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    return JSON.parse(stored);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
  return initialProducts;
};

const saveToStorage = (products) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
};

export const getAllProducts = () => {
  return getStoredProducts();
};

export const getProductById = (id) => {
  return getStoredProducts().find(
    (product) => product.id === Number(id)
  );
};

export const saveProduct = (product) => {
  const products = getStoredProducts();

  const duplicateCode = products.some(
    (item) =>
      item.productCode.toLowerCase() === product.productCode.toLowerCase() &&
      item.id !== product.id
  );

  if (duplicateCode) {
    throw new Error("Product code already exists.");
  }

  const duplicateBarcode =
    product.barcode &&
    products.some(
      (item) =>
        item.barcode === product.barcode &&
        item.id !== product.id
    );

  if (duplicateBarcode) {
    throw new Error("Barcode already exists.");
  }

  if (product.id) {
    const updatedProducts = products.map((item) =>
      item.id === product.id
        ? { ...item, ...product }
        : item
    );

    saveToStorage(updatedProducts);
    return product;
  }

  const newProduct = {
    ...product,
    id: products.length
      ? Math.max(...products.map((item) => item.id)) + 1
      : 1,
    currentStock: Number(product.openingStock || 0)
  };

  saveToStorage([...products, newProduct]);

  return newProduct;
};

export const deleteProduct = (id) => {
  const products = getStoredProducts();

  const updatedProducts = products.filter(
    (product) => product.id !== Number(id)
  );

  saveToStorage(updatedProducts);
};

export const changeProductStatus = (id) => {
  const products = getStoredProducts();

  const updatedProducts = products.map((product) =>
    product.id === Number(id)
      ? { ...product, isActive: !product.isActive }
      : product
  );

  saveToStorage(updatedProducts);
};
