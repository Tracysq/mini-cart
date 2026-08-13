import { useState } from 'react'
import type { CartItem as CartItemType } from'@/types/cart';
import './App.css'
import CartItem from '@/components/CartItem';
import AddProductForm from '@/components/AddProductForm';
import CartSummary from '@/components/CartSummary';

const INITIAL_CART: CartItemType[] = [
  { id: 1, name: 'MacBook Pro 14 英寸', price: 14999, quantity: 1, stock: 5 },
  { id: 2, name: '4K 显示器', price: 2499, quantity: 2, stock: 10 },
  { id: 3, name: '人体工学机械键盘', price: 699, quantity: 1, stock: 3 },
]

function App() {
  const [cartList, setCartList] = useState<CartItemType[]>(INITIAL_CART)

  const handleUpdateQuantity = (id: number, delta: number) => {
    setCartList((prevList) => 
      prevList.map((item) => {
        if(item.id === id) {
          const newQty = item.quantity + delta
          if(newQty >= 1 && newQty <= item.stock) {
            return {...item, quantity: newQty}
          }
        }
        return item
      })
    )
  }

  const handleDeleteItem = (id: number) => {
    setCartList((prevList) => prevList.filter(item => item.id !== id))
  }

  const handleAddProduct = (product: Omit<CartItemType, 'id' | 'quantity'>) => {
    const newItem = {
      ...product, 
      id: Date.now(), 
      quantity: 1
    }
    setCartList((prevList) => [...prevList, newItem]) 
  }

  const handleClearCart = () => {
    if(confirm('确定要清空购物车吗？')) {
      setCartList([])
    }
  }

  const totalTypes = cartList.length
  const totalQuantity = cartList.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cartList.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div style={{ maxWidth: '680px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>简易电商购物车</h2>
      
      <AddProductForm onAddProduct={handleAddProduct} />

      {cartList.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '40px',
            backgroundColor: '#f9fafb',
            borderRadius: '6px',
            color: '#9ca3af',
          }}
        >
          🛒 购物车空空如也，快去上方添加商品吧！
        </div>
      ) : (
        <div>
          {cartList.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onUpdatedQuantity={handleUpdateQuantity}
              onDelete={handleDeleteItem}
            />
          ))}

          <CartSummary
            totalTypes={totalTypes}
            totalQuantity={totalQuantity}
            totalPrice={totalPrice}
            onClear={handleClearCart}
          />
        </div>
      )}
    </div>
  )
}

export default App
