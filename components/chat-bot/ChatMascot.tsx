import Image from 'next/image'
import styles from './ChatMascot.module.css'

export function ChatMascot({ animated = false, className = '' }: { animated?: boolean; className?: string }) {
  return (
    <span className={`${styles.mascot} ${animated ? styles.animated : ''} ${className}`} aria-hidden="true">
      <Image src="/images/chat/abiptom-mascote.webp" alt="" width={512} height={512} sizes="80px" draggable={false} />
      <span className={`${styles.eyelid} ${styles.leftEye}`} />
      <span className={`${styles.eyelid} ${styles.rightEye}`} />
    </span>
  )
}
