import React from 'react'
import styles from './Header.module.css'

function Header() {
  return (
    <div  className={styles.header}>
      <h3 className={styles.underline}>this is Header</h3>
      <button className={styles.btn}>
        Submit
      </button>
    </div>
  )
}

export default Header
