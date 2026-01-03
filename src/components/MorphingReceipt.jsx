import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, CreditCard, Receipt, ArrowRight } from 'lucide-react';
import { SPRING } from '../lib/motion';

const STATES = {
    IDLE: 'idle',
    PROCESSING: 'processing',
    SUCCESS: 'success'
};

export default function MorphingReceiptButton() {
    const [status, setStatus] = useState(STATES.IDLE);

    const handleClick = () => {
        if (status !== STATES.IDLE) return;

        // Start processing
        setStatus(STATES.PROCESSING);

        // Simulate Network Request (2 seconds)
        setTimeout(() => {
            setStatus(STATES.SUCCESS);
        }, 2000);
    };

    const reset = () => setStatus(STATES.IDLE);

    return (
        <div className="relative w-full h-full bg-black flex flex-col items-center justify-center font-sans text-white overflow-hidden">

            {/* Background Decor relative to this container */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 via-black to-black opacity-50 pointer-events-none" />

            {/* --- THE COMPONENT --- */}
            <div className="relative z-10 flex flex-col items-center gap-8">

                <motion.button
                    layout
                    transition={SPRING.snappy}
                    onClick={handleClick}
                    className={`
            relative overflow-hidden flex flex-col items-center justify-center shadow-2xl border border-white/10
            ${status === STATES.SUCCESS ? 'bg-white text-black rounded-3xl cursor-default' : 'bg-void-surface text-white rounded-full cursor-pointer hover:bg-white/10 active:scale-95 transition-colors'}
          `}
                    style={{
                        // DYNAMIC SIZING BASED ON STATE
                        width: status === STATES.IDLE ? 200 :
                            status === STATES.PROCESSING ? 60 :
                                320, // Ticket Width
                        height: status === STATES.IDLE ? 60 :
                            status === STATES.PROCESSING ? 60 :
                                420, // Ticket Height
                    }}
                >
                    <AnimatePresence mode="popLayout">

                        {/* 1. IDLE STATE: "PAY NOW" */}
                        {status === STATES.IDLE && (
                            <motion.div
                                key="idle"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="flex items-center gap-3 font-medium text-lg"
                            >
                                <span>Pay $24.00</span>
                                <ArrowRight size={20} />
                            </motion.div>
                        )}

                        {/* 2. PROCESSING STATE: SPINNER */}
                        {status === STATES.PROCESSING && (
                            <motion.div
                                key="processing"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                            >
                                <Loader2 className="animate-spin text-white" size={24} />
                            </motion.div>
                        )}

                        {/* 3. SUCCESS STATE: THE TICKET */}
                        {status === STATES.SUCCESS && (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2, duration: 0.5 }}
                                className="w-full h-full flex flex-col relative bg-white text-black"
                            >
                                {/* TICKET HEADER */}
                                <div className="flex-1 p-8 flex flex-col items-center justify-center text-center border-b-2 border-dashed border-black/10 relative">

                                    {/* Animated Checkmark Circle */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", delay: 0.3 }}
                                        className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4 text-white shadow-lg"
                                    >
                                        <Check size={32} strokeWidth={4} />
                                    </motion.div>

                                    <h3 className="text-2xl font-bold tracking-tight mb-1">Payment Success</h3>
                                    <p className="text-black/50 text-sm">Trans ID: #882394A</p>

                                    {/* Left/Right Cutouts for "Ticket" look */}
                                    <div className="absolute -left-3 bottom-[-12px] w-6 h-6 rounded-full bg-black" />
                                    <div className="absolute -right-3 bottom-[-12px] w-6 h-6 rounded-full bg-black" />
                                </div>

                                {/* TICKET DETAILS (RECEIPT) */}
                                <div className="bg-gray-50 p-8 flex flex-col gap-4">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-black/50">Amount</span>
                                        <span className="font-bold text-lg">$24.00</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-black/50">Method</span>
                                        <div className="flex items-center gap-2">
                                            <CreditCard size={14} />
                                            <span className="font-medium">•••• 4242</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-black/50">Date</span>
                                        <span className="font-medium">Oct 24, 2025</span>
                                    </div>

                                    {/* Barcode Mockup */}
                                    <div className="mt-4 pt-4 border-t border-black/10">
                                        {/* CSS Pattern for barcode look */}
                                        <div className="h-8 w-full bg-[repeating-linear-gradient(90deg,black,black_2px,transparent_2px,transparent_4px)] opacity-60" />
                                    </div>
                                </div>

                            </motion.div>
                        )}

                    </AnimatePresence>
                </motion.button>

                {/* Reset Control */}
                <AnimatePresence>
                    {status === STATES.SUCCESS && (
                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            onClick={reset}
                            className="text-white/40 hover:text-white text-sm flex items-center gap-2 transition-colors font-medium tracking-wide uppercase text-[10px]"
                        >
                            <Receipt size={14} />
                            Start New Transaction
                        </motion.button>
                    )}
                </AnimatePresence>

            </div>
        </div>
    );
}
