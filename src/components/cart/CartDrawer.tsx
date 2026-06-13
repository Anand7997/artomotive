'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'

const benefitBadges = [
  { tag: 'BOX', text: 'Free Ship $150+' },
  { tag: 'FAST', text: '3-5 Day Ship' },
  { tag: 'LOCK', text: 'Secure Pay' },
]

export default function CartDrawer() {
  const { isOpen, closeCart, items, removeItem, updateQuantity, total } = useCart()
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const handleClose = () => {
    setCheckoutError(null)
    setIsCheckingOut(false)
    closeCart()
  }

  const handleCheckout = async () => {
    setCheckoutError(null)

    const lines = items
      .filter(item => item.shopifyVariantId)
      .map(item => ({
        merchandiseId: item.shopifyVariantId as string,
        quantity: item.quantity,
        attributes: [
          { key: 'Product', value: item.product.name },
          { key: 'Material', value: item.material.name },
          { key: 'Size', value: item.size.label },
        ],
      }))

    if (!lines.length || lines.length !== items.length) {
      setCheckoutError('Checkout is reserved for the Shopify export phase.')
      return
    }

    setIsCheckingOut(true)

    try {
      const response = await fetch('/api/shopify/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lines }),
      })
      const data = (await response.json()) as { checkoutUrl?: string; error?: string }

      if (!response.ok || !data.checkoutUrl) {
        throw new Error(data.error || 'Unable to create checkout.')
      }

      window.location.assign(data.checkoutUrl)
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : 'Unable to create checkout.')
      setIsCheckingOut(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50"
            style={{ background: 'rgba(var(--ink-rgb),0.28)', backdropFilter: 'blur(6px)' }}
            onClick={handleClose}
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 right-0 bottom-0 z-50 flex flex-col w-full max-w-md"
            style={{
              background: 'var(--surface-0)',
              borderLeft: '1px solid var(--line)',
              boxShadow: '-24px 0 56px rgba(var(--ink-rgb),0.18)',
            }}
          >
            <div className="flex items-center justify-between px-7 py-5" style={{ borderBottom: '1px solid var(--line-soft)' }}>
              <div>
                <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.76)', marginBottom: '2px' }}>
                  Your Order
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 300, color: 'var(--ink)' }}>Cart</h3>
              </div>
              <button
                onClick={handleClose}
                className="transition-colors hover:text-accent"
                style={{ color: 'rgba(var(--muted-rgb),0.64)', fontSize: '22px', lineHeight: 1 }}
              >
                x
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="text-center py-20">
                  <div style={{ fontSize: '16px', color: 'rgba(var(--muted-rgb),0.66)', letterSpacing: 0, marginBottom: '16px' }}>
                    Your cart is empty
                  </div>
                  <button
                    onClick={handleClose}
                    className="transition-colors hover:text-accent"
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--accent)',
                      border: '1px solid rgba(var(--accent-rgb),0.3)',
                      padding: '10px 20px',
                      background: 'color-mix(in srgb, var(--surface-2) 46%, transparent)',
                    }}
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex gap-4 pb-5" style={{ borderBottom: '1px solid var(--line-soft)' }}>
                    <div className="relative flex-shrink-0 overflow-hidden" style={{ width: '72px', height: '52px', background: 'var(--surface-2)', border: '1px solid var(--line-soft)' }}>
                      <Image
                        src={item.product.image}
                        alt={item.product.imageAlt || item.product.name}
                        fill
                        className="object-contain"
                        sizes="72px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div style={{ fontSize: '15px', color: 'var(--ink)', fontWeight: 300 }} className="truncate">
                        {item.product.name}
                      </div>
                      <div style={{ fontSize: '13px', color: 'rgba(var(--muted-rgb),0.7)', marginTop: '3px' }}>
                        {item.material.name} / {item.size.label}
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center" style={{ border: '1px solid var(--line)', background: 'var(--surface-2)' }}>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex items-center justify-center transition-colors hover:text-accent"
                            style={{ width: '28px', height: '28px', color: 'rgba(var(--muted-rgb),0.7)', fontSize: '14px' }}
                          >
                            -
                          </button>
                          <span style={{ fontSize: '14px', color: 'var(--ink)', width: '24px', textAlign: 'center' }}>{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex items-center justify-center transition-colors hover:text-accent"
                            style={{ width: '28px', height: '28px', color: 'rgba(var(--muted-rgb),0.7)', fontSize: '14px' }}
                          >
                            +
                          </button>
                        </div>
                        <span style={{ fontSize: '15px', color: 'var(--ink)' }}>${(item.price * item.quantity).toFixed(0)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="self-start transition-colors hover:text-accent"
                      style={{ color: 'rgba(var(--muted-rgb),0.5)', fontSize: '12px' }}
                    >
                      x
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="px-7 py-6 space-y-4" style={{ borderTop: '1px solid var(--line-soft)', background: 'color-mix(in srgb, var(--surface-2) 46%, transparent)' }}>
                <div className="grid grid-cols-3 gap-2 pb-4" style={{ borderBottom: '1px solid var(--line-soft)' }}>
                  {benefitBadges.map(badge => (
                    <div key={badge.text} className="text-center">
                      <div style={{ fontSize: '10px', color: 'var(--accent)', letterSpacing: '0.08em', marginBottom: '5px' }}>{badge.tag}</div>
                      <div style={{ fontSize: '10px', color: 'rgba(var(--muted-rgb),0.7)', letterSpacing: '0.02em' }}>{badge.text}</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between" style={{ fontSize: '16px' }}>
                  <span style={{ color: 'rgba(var(--muted-rgb),0.7)' }}>Subtotal</span>
                  <span style={{ color: 'var(--ink)', fontWeight: 300 }}>${total.toFixed(0)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-4 transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60"
                  style={{ background: 'rgba(var(--accent-rgb),0.12)', border: '1px solid rgba(var(--accent-rgb),0.48)', color: 'var(--accent)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase' }}
                >
                  {isCheckingOut ? 'Creating Checkout...' : 'Proceed to Checkout'}
                </button>
                {checkoutError && (
                  <p className="text-center" style={{ fontSize: '13px', lineHeight: 1.55, color: 'rgba(var(--accent-rgb),0.78)' }}>
                    {checkoutError}
                  </p>
                )}
                <button
                  onClick={handleClose}
                  className="w-full py-2 transition-colors duration-300 hover:text-text-muted"
                  style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(var(--muted-rgb),0.66)' }}
                >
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
