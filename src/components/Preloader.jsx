import { AnimatePresence, motion } from 'framer-motion'

export default function Preloader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0C0B] text-[#F6F3ED]"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center px-6"
          >
            <p className="text-[10px] tracking-[0.42em] uppercase text-[#B89B72] mb-3">
              The Art of Immersion
            </p>
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-[0.26em] uppercase font-normal">
              Signature Bath Studio
            </h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 mx-auto h-[1px] w-48 origin-center bg-gradient-to-r from-transparent via-[#B89B72] to-transparent"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
