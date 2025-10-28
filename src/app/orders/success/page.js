"use client"

export default function EmptyBasket() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '60vh',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '24px', color: '#333', marginBottom: '16px' }}>
       سفر خوبی پیش رو داشته باشید 
      </h1>
  
      <button 
        style={{
          padding: '12px 24px',
          backgroundColor: '#28A745',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
        onClick={() => window.location.href = '/'}
      >
        مشاهده تورها
      </button>
    </div>
  );
}