import { useState } from "react"
import type { CartItem as CartItemType } from "@/types/cart"

interface AddProductFormProps {
  onAddProduct: (product: Omit<CartItemType, 'id' | 'quantity'>) => void;
}

function AddProductForm({ onAddProduct }: AddProductFormProps) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    const numPrice = Number(price)
    const numStock = Number(stock)

    if(!name.trim() || isNaN(numPrice) || numPrice <= 0 || isNaN(numStock) || numStock <= 0) {
      alert('请输入有效的商品名称、单价和库存')
      return
    }

    onAddProduct({
      name: name.trim(),
      price: numPrice,
      stock: numStock
    } )

    setName('')
    setPrice('')
    setStock('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: '16px',
        backgroundColor: '#f3f4f6',
        borderRadius: '6px',
        marginBottom: '20px'
      }}
    >
      <h3 style={{ margin: '0 0 12px 0', fontSize: '16px' }}>➕ 上架新商品</h3>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="商品名称"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ flex: 2, padding: '6px 10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <input
          type="text"
          placeholder="单价"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ flex: 2, padding: '6px 10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <input
          type="text"
          placeholder="库存"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          style={{ flex: 2, padding: '6px 10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          style={{
            padding: '6px 16px',
            backgroundColor: '#2563eb',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          添加
        </button>
      </div>
    </form>
  )
}

export default AddProductForm