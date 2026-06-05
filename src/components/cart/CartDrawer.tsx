'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import { carSVGs } from '@/lib/car-svgs'

export default function CartDrawer() {
  const { isOpen, closeCart, items, removeItem, updateQuantity, total } = useCart()

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50"
            style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}
            onClick={closeCart}
          />

          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 right-0 bottom-0 z-50 flex flex-col w-full max-w-md"
            style={{ background: '#111111', borderLeft: '1px solid rgba(255,255,255,0.05)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-7 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div>
                <div style={{ fontSize: '8px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.5)', marginBottom: '2px' }}>Your Order</div>
                <h3 style={{ fontSize: '16px', fontWeight: 300, color: '#F4F0EA' }}>Cart</h3>
              </div>
              <button onClick={closeCart} className="transition-colors hover:text-accent"
                style={{ color: 'rgba(255,255,255,0.3)', fontSize: '22px', lineHeight: 1 }}>×</button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-7 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="text-center py-20">
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.06em', marginBottom: '16px' }}>
                    Your cart is empty
                  </div>
                  <button onClick={closeCart} className="transition-colors hover:text-accent"
                    style={{ fontSize: '8px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.5)', border: '1px solid rgba(201,169,110,0.2)', padding: '10px 20px' }}>
                    Explore Collection
                  </button>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex gap-4 pb-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="flex-shrink-0 flex items-center justify-center" style={{ width: '72px', height: '52px', background: '#0a0a0a', padding: '8px' }}>
                      <svg viewBox="0 0 530 210" fill="none" style={{ stroke: '#C9A96E', width: '100%', height: 'auto' }}
                        dangerouslySetInnerHTML={{ __html: carSVGs[item.product.svgKey] || '' }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div style={{ fontSize: '12px', color: '#F4F0EA', fontWeight: 300 }} className="truncate">{item.product.name}</div>
                      <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', marginTop: '2px' }}>{item.material.name} · {item.size.label}</div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex items-center justify-center transition-colors hover:text-accent"
                            style={{ width: '28px', height: '28px', color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>−</button>
                          <span style={{ fontSize: '11px', color: '#F4F0EA', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex items-center justify-center transition-colors hover:text-accent"
                            style={{ width: '28px', height: '28px', color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>+</button>
                        </div>
                        <span style={{ fontSize: '13px', color: '#F4F0EA' }}>${(item.price * item.quantity).toFixed(0)}</span>
                      </div>
                    </div>
                    <button onClick={() => removeItem(item.id)}
                      className="self-start transition-colors hover:text-accent"
                      style={{ color: 'rgba(255,255,255,0.2)', fontSize: '12px' }}>×</button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-7 py-6 space-y-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="grid grid-cols-3 gap-2 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {[
                    { icon: '📦', text: 'Free Ship $150+' },
                    { icon: '🕐', text: '3–5 Day Ship' },
                    { icon: '🔒', text: 'Secure Pay' },
                  ].map(b => (
                    <div key={b.text} className="text-center">
                      <div style={{ fontSize: '16px', marginBottom: '4px' }}>{b.icon}</div>
                      <div style={{ fontSize: '7px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.06em' }}>{b.text}</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between" style={{ fontSize: '12px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.4)' }}>Subtotal</span>
                  <span style={{ color: '#F4F0EA', fontWeight: 300 }}>${total.toFixed(0)}</span>
                </div>
                <button className="w-full py-4 transition-colors duration-300"
                  style={{ background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.4)', color: '#C9A96E', fontSize: '9px', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
                  Proceed to Checkout
                </button>
                <button onClick={closeCart} className="w-full py-2 transition-colors duration-300 hover:text-text-muted"
                  style={{ fontSize: '8.5px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)' }}>
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
