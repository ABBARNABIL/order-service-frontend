import React, { useEffect, useRef } from 'react'

export default function DeleteOrderDialog({ order, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (order && !dialog.open) {
      dialog.returnValue = ''
      dialog.showModal()
    }
  }, [order])

  return (
    <dialog
      className="order-dialog"
      ref={dialogRef}
      aria-labelledby="delete-order-title"
      aria-describedby="delete-order-details"
      onClose={(event) => onClose(event.currentTarget.returnValue === 'delete')}
    >
      <form className="dialog-form" method="dialog">
        <header className="dialog-heading">
          <h2 id="delete-order-title">Delete order #{order?.id}?</h2>
        </header>
        <p className="dialog-copy" id="delete-order-details">This cannot be undone.</p>
        <footer className="dialog-actions">
          <button className="button-secondary" type="submit" value="cancel">Cancel</button>
          <button className="button-danger" type="submit" value="delete">Delete order</button>
        </footer>
      </form>
    </dialog>
  )
}
