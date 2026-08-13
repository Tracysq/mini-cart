import type { CartItem as CartItemType } from '@/types/cart'

interface CartItemProps {
  item: CartItemType;
  onUpdatedQuantity: (id: number, delta: number) => void;
  onDelete: (id: number) => void;
}

function CartItem({ item, onUpdatedQuantity, onDelete }: CartItemProps) {
  const itemSubtotal = item.price * item.quantity

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        marginBottom: '10px',
        border: '1px solid #e5e7eb',
        borderRadius: '6px',
        backgroundColor: '#fff'
      }}
    >
      <div style={{ flex: 2 }}>
        <h4 style={{ margin: '0 0 4px 0', fontSize: '16px' }}>{item.name}</h4>
        <p style={{ margin: 0, color: '#6b7280', fontSize: '14px' }}>
          单价：￥{item.price.toFixed(2)} | 库存：{item.stock}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
        <button
          onClick={() => onUpdatedQuantity(item.id, -1)}
          disabled={item.quantity <= 1}
          style={{
            padding: '2px 8px',
            cursor: item.quantity <= 1 ? 'not-allowed' : 'pointer'
          }}
        >
          -
        </button>

        <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: 'bold' }}>
          {item.quantity}
        </span>

        <button
          onClick={() => onUpdatedQuantity(item.id, 1)}
          disabled={item.quantity >= item.stock}
          style={{
            padding: '2px 8px',
            cursor: item.quantity >= item.stock ? 'not-allowed' : 'pointer'
          }}
        >
          +
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{ fontWeight: 'bold', color: '#059669', minWidth: '80px', textAlign: 'right' }}>
          ￥{itemSubtotal.toFixed(2)}
        </span>
        <button
          onClick={() => onDelete(item.id)}
          style={{
            backgroundColor: '#ef4444',
            color: '#fff',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          删除
        </button>
      </div>
    </div>
  )
}

export default CartItem