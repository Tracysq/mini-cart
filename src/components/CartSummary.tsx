interface CartSummaryProps {
  totalTypes: number;
  totalQuantity: number;
  totalPrice: number;
  onClear: () => void;
}

function CartSummary({ totalTypes, totalQuantity, totalPrice, onClear }: CartSummaryProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px',
        backgroundColor: '#1e293b',
        color: '#fff',
        borderRadius: '6px',
        marginTop: '20px'
      }}
    >
      <div>
      <span>品类：<strong>{totalTypes}</strong></span>
      <span style={{ marginLeft: '16px' }}>总数：<strong>{totalQuantity}</strong>件</span>
      <span style={{ marginLeft: '24px', fontSize: '18px', color: '#34d399' }}>
        合计：<strong>{totalPrice.toFixed(2)}</strong>
      </span>
      </div>

      <button 
        onClick={onClear}
        style={{
          backgroundColor: '#dc2626',
          color: '#fff',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        清空购物车
      </button>
    </div>
  )
}

export default CartSummary