import './Footer.css';

import { motion, useScroll } from "motion/react";


function Footer() {

    return (
        <motion.footer className="footer"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9 }}>
            <div className="container">
                <p className="text-center">
                    {new Date().toLocaleDateString('en-US', {
                        month: '2-digit',
                        day: '2-digit',
                        year: 'numeric'
                    }).replace(/\//g, '-')}
                </p>

            </div>
        </motion.footer>
    )
}

export default Footer;