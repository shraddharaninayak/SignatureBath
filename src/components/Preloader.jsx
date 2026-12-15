import { AnimatePresence, motion } from 'framer-motion'

export default function Preloader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#000000] text-[#FBFAF8]"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-center px-6"
          >
            <h1 className="font-ui text-xl sm:text-2xl md:text-3xl tracking-[0.3em] uppercase font-medium">
              SIGNATURE
            </h1>
            <p className="mt-2 font-ui text-[9px] tracking-[0.38em] uppercase text-[#A7A199]">
              The Bath Studio
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 mx-auto h-[1px] w-36 origin-center bg-white/40"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
